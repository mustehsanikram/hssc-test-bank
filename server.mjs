import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('.', import.meta.url));
const data = resolve(process.env.MATH_DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || join(root, 'App_Data'));
const attemptFile = join(data, 'attempt.json');
const accessFile = join(data, 'student-access.json');
const exam = JSON.parse(readFileSync(join(root, 'exam.json'), 'utf8'));
const questions = exam.flatMap(chapter => chapter.questions);
const fields = new Map(questions.flatMap(question => question.fields.map(field => [field.id, field])));
const totalMarks = [...fields.values()].reduce((sum, field) => sum + field.marks, 0);
const durationMinutes = 90;
const sessionCookie = 'hssc-maths-session';
const secureCookie = process.env.MATH_SECURE_COOKIES === '1' ? '; Secure' : '';
const assets = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/app.js': ['app.js', 'text/javascript; charset=utf-8'],
  '/styles.css': ['styles.css', 'text/css; charset=utf-8']
};

mkdirSync(data, { recursive: true });
const signingKey = secret('MATH_SESSION_KEY', 'session-key', 32);
const codes = {
  student: secret('MATH_STUDENT_CODE', 'student-code', 12),
  examiner: secret('MATH_EXAMINER_CODE', 'examiner-code', 12)
};
if (codes.student === codes.examiner) throw new Error('Student and examiner access codes must be different.');
const loginFailures = new Map();
let deadlineTimer;

function secret(setting, filename, size) {
  const configured = process.env[setting]?.trim();
  if (configured) return configured;
  const file = join(data, filename + '.txt');
  if (!existsSync(file)) writeFileSync(file, randomBytes(size).toString('hex'), { mode: 0o600, flag: 'wx' });
  if (filename.endsWith('-code')) console.log(`Access code file: ${file}`);
  return readFileSync(file, 'utf8').trim();
}

function sameSecret(given, expected) {
  const hash = value => createHash('sha256').update(value).digest();
  return timingSafeEqual(hash(given), hash(expected));
}

function signature(id, code) {
  return createHmac('sha256', signingKey).update(id).update('\0').update(code).digest('hex');
}

function roleFrom(request) {
  const token = request.headers.cookie?.split(/; */).find(cookie => cookie.startsWith(sessionCookie + '='))?.split('=')[1];
  if (!token) return null;
  const [role, expires, digest] = token.split('.');
  if (!Object.hasOwn(codes, role) || !/^\d+$/.test(expires) || Number(expires) <= Date.now() || !digest) return null;
  return sameSecret(digest, signature(`${role}.${expires}`, codes[role])) ? role : null;
}

function clientIp(request) {
  const edgeIp = request.headers['x-real-ip'];
  const ip = process.env.RAILWAY_ENVIRONMENT_ID ? edgeIp : request.socket.remoteAddress;
  return isIP(ip) ? ip.replace(/^::ffff:(?=\d)/i, '') : null;
}

function readRecord(path) {
  return existsSync(path) ? JSON.parse(readFileSync(path, 'utf8')) : null;
}

function writeRecord(path, record) {
  const temp = path + '.tmp';
  writeFileSync(temp, JSON.stringify(record), { mode: 0o600, flush: true });
  renameSync(temp, path);
}

function observeAccess(request, attempt, location) {
  if (attempt?.submittedAt) return false;
  const previous = readRecord(accessFile);
  const ip = clientIp(request);
  const now = Date.now();
  const at = new Date(now).toISOString();
  if (!location && (!ip || (ip === previous?.last?.ip && now - Date.parse(previous.last.at) < 30_000))) return true;
  const entry = ip ? { ip, at } : undefined;
  writeRecord(accessFile, {
    first: previous?.first ?? entry,
    last: entry ?? previous?.last,
    location: location ? { ...location, at } : previous?.location
  });
  return true;
}

function recordAccess(request, attempt) {
  try { observeAccess(request, attempt); }
  catch (error) { console.error('Could not save student access data.', error.code || error.name); }
}

function changeAttempt(update = attempt => attempt) {
  const saved = readRecord(attemptFile);
  const now = Date.now();
  const expired = saved && !saved.submittedAt && now >= Date.parse(saved.deadline);
  const current = expired ? { ...saved, submittedAt: saved.deadline, reason: 'time_expired' } : saved;
  const attempt = update(current, new Date(now));
  if (attempt !== saved) {
    writeRecord(attemptFile, attempt);
    scheduleDeadline(attempt);
  }
  return attempt;
}

function scheduleDeadline(attempt) {
  clearTimeout(deadlineTimer);
  if (!attempt || attempt.submittedAt) return;
  deadlineTimer = setTimeout(finalizeAtDeadline, Math.max(0, Date.parse(attempt.deadline) - Date.now())).unref();
}

function finalizeAtDeadline() {
  try {
    scheduleDeadline(changeAttempt());
  } catch (error) {
    console.error('Could not finalize the exam deadline.', error);
    deadlineTimer = setTimeout(finalizeAtDeadline, 1000).unref();
  }
}

function attemptState(attempt) {
  if (!attempt) return 'ready';
  return attempt.submittedAt ? 'submitted' : 'active';
}

function studentView(attempt) {
  return {
    state: attemptState(attempt),
    serverNow: new Date(),
    deadline: attempt?.deadline,
    answers: attempt && !attempt.submittedAt ? attempt.answers : undefined,
    chapters: attempt && !attempt.submittedAt ? exam.map(({ title, questions }) => ({
      title,
      questions: questions.map(({ prompt, options, fields }) => ({
        prompt, options, fields: fields.map(({ id, label, marks }) => ({ id, label, marks }))
      }))
    })) : undefined,
    report: attempt?.submittedAt ? report(attempt) : undefined
  };
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[\s°]/gu, '').replaceAll('−', '-')
    .replace(/[٠-٩۰-۹]/gu, character => String(character.codePointAt(0) & 15));
}

function rational(value) {
  const match = /^([+-]?\d+)(?:\.(\d+)|\/([+-]?\d+))?$/.exec(value.replace(/^([+-]?)\./, (_, sign) => sign + '0.'));
  if (!match) return null;
  const [, integer, decimal, denominator] = match;
  if (decimal) return [BigInt(integer + decimal), 10n ** BigInt(decimal.length)];
  const divisor = denominator ? BigInt(denominator) : 1n;
  return divisor ? [BigInt(integer), divisor] : null;
}

function equivalent(given, expected) {
  const normalizedGiven = normalize(given);
  const normalizedExpected = normalize(expected);
  if (normalizedGiven === normalizedExpected) return true;
  const actual = rational(normalizedGiven);
  const target = rational(normalizedExpected);
  return actual && target && actual[0] * target[1] === target[0] * actual[1];
}

function report(attempt) {
  let number = 0;
  const chapters = exam.map(({ title, questions }) => ({
    title,
    questions: questions.map(({ prompt, options, fields }) => {
      const parts = fields.map(({ id, label, expected, accept, marks, en, ur }) => {
        const given = attempt.answers[id] ?? '';
        const status = !given ? 'incomplete' : accept.some(answer => equivalent(given, answer)) ? 'correct' : 'wrong';
        return { label, given, expected, marks, en, ur, status, earned: status === 'correct' ? marks : 0 };
      });
      const status = parts.some(part => part.status === 'incomplete') ? 'incomplete' :
        parts.every(part => part.status === 'correct') ? 'correct' : 'wrong';
      return {
        number: ++number, prompt, options, status, parts,
        marks: parts.reduce((sum, part) => sum + part.marks, 0),
        earned: parts.reduce((sum, part) => sum + part.earned, 0)
      };
    })
  }));
  const scored = chapters.flatMap(chapter => chapter.questions);
  return {
    startedAt: attempt.startedAt, submittedAt: attempt.submittedAt, reason: attempt.reason,
    score: scored.reduce((sum, question) => sum + question.earned, 0), totalMarks,
    correct: scored.filter(question => question.status === 'correct').length,
    wrong: scored.filter(question => question.status === 'wrong').length,
    incomplete: scored.filter(question => question.status === 'incomplete').length,
    chapters
  };
}

async function body(request) {
  if (!request.headers['content-type']?.startsWith('application/json')) return null;
  if (Number(request.headers['content-length']) > 16_384) return null;
  let size = 0;
  const chunks = [];
  for await (const chunk of request) {
    size += chunk.length;
    if (size > 16_384) return null;
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks)); } catch { return null; }
}

function json(response, value, status = 200) {
  response.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8' });
  response.end(JSON.stringify(value));
}

async function login(request, response) {
  const credentials = await body(request);
  const address = clientIp(request) ?? request.socket.remoteAddress;
  const now = Date.now();
  for (const [key, timestamps] of loginFailures) {
    if (now - timestamps.at(-1) >= 60_000) loginFailures.delete(key);
  }
  const recent = (loginFailures.get(address) || []).filter(timestamp => now - timestamp < 60_000);
  if (recent.length >= 10) return json(response, { error: 'Too many sign-in attempts. Please wait a minute.' }, 429);
  const { role, code } = credentials || {};
  if (typeof role !== 'string' || !Object.hasOwn(codes, role) || typeof code !== 'string' || !sameSecret(code, codes[role])) {
    loginFailures.set(address, [...recent, now]);
    return json(response, { error: 'The access code is incorrect.' }, 401);
  }
  loginFailures.delete(address);
  if (role === 'student') recordAccess(request, changeAttempt());
  const id = `${role}.${now + 12 * 60 * 60 * 1000}`;
  response.setHeader('Set-Cookie', `${sessionCookie}=${id}.${signature(id, codes[role])}; Path=/; HttpOnly; SameSite=Strict${secureCookie}`);
  return json(response, { role });
}

const server = createServer(async (request, response) => {
  response.setHeader('X-Content-Type-Options', 'nosniff');
  response.setHeader('Content-Security-Policy', "default-src 'self'; form-action 'self'; frame-ancestors 'none'");
  response.setHeader('Permissions-Policy', 'geolocation=(self)');
  response.setHeader('Cache-Control', 'no-store');
  const path = request.url.split('?')[0];
  const route = `${request.method} ${path}`;
  try {
    if (Object.hasOwn(assets, path) && ['GET', 'HEAD'].includes(request.method)) {
      const [file, type] = assets[path];
      response.writeHead(200, { 'Content-Type': type });
      return response.end(request.method === 'HEAD' ? undefined : readAsset(file));
    }
    if (!['GET', 'HEAD'].includes(request.method) && request.headers['sec-fetch-site'] === 'cross-site') {
      return json(response, { error: 'This request must come from the test site.' }, 403);
    }
    const role = roleFrom(request);
    if (route === 'GET /api/session') {
      return json(response, { role, durationMinutes, totalMarks, questionCount: questions.length, chapters: exam.map(chapter => chapter.title) });
    }
    if (route === 'POST /api/login') return await login(request, response);
    if (route === 'POST /api/logout') {
      response.setHeader('Set-Cookie', `${sessionCookie}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${secureCookie}`);
      return json(response, {});
    }
    if (route === 'GET /api/examiner') {
      if (role !== 'examiner') return json(response, {}, role ? 403 : 401);
      const attempt = changeAttempt();
      return json(response, {
        state: attemptState(attempt), startedAt: attempt?.startedAt, access: readRecord(accessFile),
        report: attempt?.submittedAt ? report(attempt) : null
      });
    }
    if (!['GET /api/attempt', 'POST /api/start', 'PUT /api/answers', 'POST /api/submit', 'POST /api/location'].includes(route)) {
      return json(response, { error: 'Page not found.' }, 404);
    }
    if (role !== 'student') return json(response, {}, role ? 403 : 401);

    if (route === 'POST /api/location') {
      const { latitude, longitude, accuracy } = await body(request) || {};
      if (![latitude, longitude, accuracy].every(Number.isFinite) ||
        Math.abs(latitude) > 90 || Math.abs(longitude) > 180 || accuracy < 0 || accuracy > 20_000_000) {
        return json(response, { error: 'The browser did not provide a usable location.' }, 400);
      }
      const location = {
        latitude: Math.round(latitude * 100) / 100,
        longitude: Math.round(longitude * 100) / 100,
        radiusKm: Math.ceil((accuracy + 800) / 1000)
      };
      if (!observeAccess(request, changeAttempt(), location)) {
        return json(response, { error: 'Location sharing has closed for this attempt.' }, 409);
      }
      return json(response, { shared: true });
    }
    if (route === 'POST /api/start') {
      const attempt = changeAttempt((attempt, now) => attempt ?? {
        startedAt: now.toISOString(),
        deadline: new Date(now.getTime() + durationMinutes * 60_000).toISOString(),
        answers: {}
      });
      recordAccess(request, attempt);
      return json(response, studentView(attempt));
    }
    if (route === 'PUT /api/answers') {
      const { values } = await body(request) || {};
      if (!values || typeof values !== 'object' || Array.isArray(values) || Object.entries(values).some(
        ([id, value]) => !fields.has(id) || typeof value !== 'string' || value.length > 200
      )) return json(response, { error: 'One or more answers are invalid.' }, 400);
      const attempt = changeAttempt(attempt => {
        if (!attempt || attempt.submittedAt) return attempt;
        const answers = { ...attempt.answers };
        for (const [id, value] of Object.entries(values)) {
          if (value.trim()) answers[id] = value.trim();
          else delete answers[id];
        }
        return { ...attempt, answers };
      });
      recordAccess(request, attempt);
      return json(response, studentView(attempt));
    }
    if (route === 'POST /api/submit') {
      return json(response, studentView(changeAttempt((attempt, now) => {
        if (!attempt || attempt.submittedAt) return attempt;
        recordAccess(request, attempt);
        return { ...attempt, submittedAt: now.toISOString(), reason: 'submitted' };
      })));
    }
    const attempt = changeAttempt();
    recordAccess(request, attempt);
    return json(response, studentView(attempt));
  } catch (error) {
    console.error(error);
    if (!response.headersSent) json(response, { error: 'The server could not complete this request.' }, 500);
    else response.end();
  }
});

function readAsset(file) {
  return readFileSync(join(root, 'wwwroot', file));
}

finalizeAtDeadline();
server.listen(Number(process.env.PORT || 5074), process.env.MATH_HOST || '127.0.0.1', () => {
  console.log(`Grade 11 Mathematics Test is ready on port ${server.address().port}.`);
});
