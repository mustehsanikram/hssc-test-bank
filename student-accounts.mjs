import { createHmac as accountHmac, randomInt as accountRandomInt, randomUUID as accountUuid } from 'node:crypto';
import { join as accountPath } from 'node:path';

export function createStudentAccounts({ data, signingKey, readRecord, writeRecord, sameSecret, reservedCodes }) {
  const file = accountPath(data, 'student-accounts.json');
  const countries = [
    ['PK', 'Pakistan', '92'], ['US', 'United States', '1'], ['GB', 'United Kingdom', '44'],
    ['AE', 'United Arab Emirates', '971'], ['AU', 'Australia', '61'], ['BD', 'Bangladesh', '880'],
    ['CA', 'Canada', '1'], ['DE', 'Germany', '49'], ['FR', 'France', '33'], ['IN', 'India', '91'],
    ['IE', 'Ireland', '353'], ['NZ', 'New Zealand', '64'], ['SA', 'Saudi Arabia', '966'],
    ['SG', 'Singapore', '65'], ['ZA', 'South Africa', '27'], ['OTHER', 'Other country', '']
  ];
  const emailKey = process.env.RESEND_API_KEY;
  const from = process.env.MATH_FROM_EMAIL;
  const waToken = process.env.WHATSAPP_ACCESS_TOKEN;
  const waNumber = process.env.WHATSAPP_PHONE_NUMBER_ID;
  const waTemplate = process.env.WHATSAPP_TEMPLATE_NAME;
  const waVersion = process.env.WHATSAPP_GRAPH_VERSION;
  const waLanguage = process.env.WHATSAPP_TEMPLATE_LANGUAGE || 'en_US';
  const enabled = Boolean(emailKey && from);
  const phoneAccess = process.env.MATH_ALLOW_PHONE_ACCESS === '1';
  const whatsapp = Boolean(enabled && waToken && /^\d+$/.test(waNumber) && waTemplate && /^v\d+\.\d+$/.test(waVersion));
  const inProgress = new Set();
  const issuing = new Set();
  const requests = new Map();
  const digest = (kind, value) => accountHmac('sha256', signingKey).update(kind).update('\0').update(value).digest('hex');
  const read = () => readRecord(file) ?? { accounts: {}, pending: {} };
  const save = state => writeRecord(file, state);
  const fail = (status, message) => { throw Object.assign(new Error(message), { accountStatus: status }); };
  const codeHash = code => digest('student-code', code);

  function normalizeEmail(value) {
    if (typeof value !== 'string') return null;
    const email = value.trim().toLowerCase();
    const [local, domain, extra] = email.split('@');
    const labels = domain?.split('.') ?? [];
    if (email.length > 254 || !local || local.length > 64 || extra !== undefined ||
      !/^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+$/.test(local) || local.startsWith('.') || local.endsWith('.') ||
      local.includes('..') || labels.length < 2 || labels.some(label => !/^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(label))) return null;
    return email;
  }

  function normalizePhone(value, prefix) {
    if (typeof value !== 'string' || value.length > 40) return null;
    let phone = value.replace(/[\s().-]/g, '');
    if (!phone.startsWith('+')) {
      if (!prefix || !/^\d+$/.test(phone)) return null;
      if (prefix === '1' && phone.length === 11 && phone.startsWith('1')) phone = phone.slice(1);
      if (prefix !== '1') phone = phone.replace(/^0/, '');
      phone = '+' + prefix + phone;
    }
    if (!/^\+[1-9]\d{7,14}$/.test(phone) || (prefix && !phone.startsWith('+' + prefix))) return null;
    if (prefix === '1' && !/^\+1[2-9]\d{2}[2-9]\d{6}$/.test(phone)) return null;
    return phone;
  }

  async function deliver(url, token, message) {
    let response;
    try {
      response = await fetch(url, {
        method: 'POST', headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
        body: JSON.stringify(message), signal: AbortSignal.timeout(10_000)
      });
    } catch {
      fail(502, 'Delivery could not be confirmed. Please try again.');
    }
    const status = response.status;
    await response.body?.cancel().catch(() => {});
    if (!response.ok) {
      console.error('Student message provider returned HTTP', status);
      fail(502, 'Delivery could not be confirmed. Please try again.');
    }
  }

  const email = (to, subject, text) => deliver('https://api.resend.com/emails', emailKey, { from, to: [to], subject, text });
  const sendWhatsApp = (to, code) => {
    const parameters = [{ type: 'text', text: code }];
    return deliver('https://graph.facebook.com/' + waVersion + '/' + waNumber + '/messages', waToken, {
      messaging_product: 'whatsapp', to: to.slice(1), type: 'template',
      template: { name: waTemplate, language: { code: waLanguage }, components: [
        { type: 'body', parameters }, { type: 'button', sub_type: 'url', index: '0', parameters }
      ] }
    });
  };

  function throttle(address, now) {
    for (const [key, events] of requests) if (now - events.at(-1) >= 60 * 60_000) requests.delete(key);
    const recent = (requests.get(address) ?? []).filter(at => now - at < 60 * 60_000);
    if (recent.length >= 10) fail(429, 'Too many verification requests. Please try again later.');
    requests.set(address, [...recent, now]);
  }

  async function begin(input, address) {
    if (!enabled) fail(503, 'Email verification is unavailable right now.');
    const recipient = normalizeEmail(input?.email);
    const country = countries.find(([iso]) => iso === input?.country);
    const channel = input?.channel;
    if (!recipient || !country) fail(400, 'Enter a valid email address and select a country.');
    if (channel !== 'email' && channel !== 'whatsapp') fail(400, 'Choose email or WhatsApp for access-code delivery.');
    if (channel === 'whatsapp' && !whatsapp) fail(503, 'WhatsApp delivery is unavailable. Select email instead.');
    const phone = channel === 'whatsapp' ? normalizePhone(input.phone, country[2]) : null;
    if (channel === 'whatsapp' && !phone) fail(400, 'Enter a valid WhatsApp number for the selected country.');
    const now = Date.now();
    const emailId = digest('student-email', recipient);
    const state = read();
    for (const [key, value] of Object.entries(state.pending)) {
      if (value.expiresAt <= now && !inProgress.has(key)) delete state.pending[key];
    }
    if (inProgress.has(emailId) || now - (state.pending[emailId]?.createdAt ?? 0) < 60_000) {
      fail(429, 'Wait at least one minute before requesting another verification code.');
    }
    throttle(address, now);
    const verification = String(accountRandomInt(1_000_000)).padStart(6, '0');
    const id = accountUuid();
    state.pending[emailId] = {
      id, recipient, country: country[0], phone, channel, createdAt: now, expiresAt: now + 10 * 60_000,
      verificationHash: digest(id, verification), guesses: 0
    };
    save(state);
    inProgress.add(emailId);
    try {
      await email(recipient, 'Verify your HSSC Test Bank email',
        'Your verification code is ' + verification + '. It expires in 10 minutes.');
    } catch (error) {
      const latest = read();
      delete latest.pending[emailId];
      save(latest);
      throw error;
    } finally {
      inProgress.delete(emailId);
    }
    return { registrationId: id };
  }

  async function verify(input) {
    if (!enabled) fail(503, 'Email verification is unavailable right now.');
    const state = read();
    const pair = typeof input?.registrationId === 'string' && Object.entries(state.pending)
      .find(([, pending]) => pending.id === input.registrationId);
    if (!pair) fail(400, 'This verification request has expired. Request a new code.');
    const [emailId, pending] = pair;
    if (pending.expiresAt <= Date.now() || pending.guesses >= 5) fail(400, 'Request a new verification code.');
    if (inProgress.has(emailId)) fail(409, 'A verification request is already in progress.');
    if (typeof input.code !== 'string' || !/^\d{6}$/.test(input.code) || !sameSecret(digest(pending.id, input.code), pending.verificationHash)) {
      pending.guesses++;
      save(state);
      fail(400, 'The email verification code is incorrect.');
    }
    const used = new Set(Object.values(read().accounts).map(account => account.accessHash));
    let accessCode;
    let accessHash;
    do {
      accessCode = String(accountRandomInt(1_000_000_000_000)).padStart(12, '0');
      accessHash = codeHash(accessCode);
    } while (reservedCodes.includes(accessCode) || used.has(accessHash) || issuing.has(accessHash));
    issuing.add(accessHash);
    inProgress.add(emailId);
    try {
      if (pending.channel === 'whatsapp') await sendWhatsApp(pending.phone, accessCode);
      else await email(pending.recipient, 'Your HSSC Test Bank student access code',
        'Your student access code is ' + accessCode + '. Use it to sign in as Student.');
      const latest = read();
      latest.accounts[emailId] = {
        id: latest.accounts[emailId]?.id ?? accountUuid(), email: pending.recipient, country: pending.country,
        accessHash, verifiedAt: new Date().toISOString()
      };
      delete latest.pending[emailId];
      save(latest);
      return { channel: pending.channel };
    } finally {
      issuing.delete(accessHash);
      inProgress.delete(emailId);
    }
  }

  function authenticatePhone(code, country) {
    if (!phoneAccess) return null;
    const region = countries.find(([iso]) => iso === country);
    const phone = region && normalizePhone(code, region[2]);
    if (!phone || (country === 'PK' && !/^\+923\d{9}$/.test(phone))) return null;
    const key = digest('student-phone-account', phone);
    const state = read();
    if (state.accounts[key]) return state.accounts[key];
    const account = {
      id: accountUuid(), country, phoneLast4: phone.slice(-4),
      accessHash: digest('student-phone-sign-in', phone)
    };
    state.accounts[key] = account;
    save(state);
    return account;
  }

  return {
    begin, verify, authenticatePhone,
    publicOptions: { enabled, whatsapp, phoneAccess, countries },
    list: () => Object.values(read().accounts).map(({ id, email, country, phoneLast4 }) => ({ id, email, country, phoneLast4 })),
    get: id => Object.values(read().accounts).find(account => account.id === id && (!account.phoneLast4 || phoneAccess)),
    authenticate: code => {
      if (!/^\d{12}$/.test(code)) return null;
      const candidate = codeHash(code);
      return Object.values(read().accounts).find(account => sameSecret(account.accessHash, candidate));
    }
  };
}
