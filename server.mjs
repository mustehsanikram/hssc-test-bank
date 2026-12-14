import { createHash, createHmac, randomBytes, randomInt, randomUUID, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readFileSync, renameSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { isIP } from 'node:net';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gunzipSync as readPaperArchive } from 'node:zlib';
import { createStudentAccounts } from './student-accounts.mjs';

const root = fileURLToPath(new URL('.', import.meta.url));
const data = resolve(process.env.MATH_DATA_DIR || process.env.RAILWAY_VOLUME_MOUNT_PATH || join(root, 'App_Data'));
const legacyStudentId = 'legacy';
const exam = JSON.parse(readFileSync(join(root, 'exam.json'), 'utf8'));
const variants = JSON.parse(readFileSync(join(root, 'variants.json'), 'utf8'));
const collegeFile = join(data, 'college-paper-2026-12-14.json');
const collegePaper = process.env.MATH_COLLEGE_PAPER_GZIP
  ? JSON.parse(readPaperArchive(Buffer.from(process.env.MATH_COLLEGE_PAPER_GZIP, 'base64')).toString('utf8'))
  : readRecord(collegeFile);
const { chapters: collegeChapters, ...collegeAssessment } = collegePaper ?? {};
const questions = exam.flatMap(chapter => chapter.questions);
const totalMarks = questions.flatMap(question => question.fields).reduce((sum, field) => sum + field.marks, 0);
const durationMinutes = 90;
const difficulties = ['Easy', 'Moderate', 'Challenging', 'Toughest'];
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
const legacyCodeFile = join(data, 'student-code.txt');
const legacyCode = process.env.MATH_STUDENT_CODE?.trim() || (existsSync(legacyCodeFile) ? readFileSync(legacyCodeFile, 'utf8').trim() : null);
const examinerCode = secret('MATH_EXAMINER_CODE', 'examiner-code', 12);
if (legacyCode === examinerCode) throw new Error('Student and examiner access codes must be different.');
const studentAccounts = createStudentAccounts({ data, signingKey, readRecord, writeRecord, sameSecret,
  reservedCodes: [legacyCode, examinerCode] });
const loginFailures = new Map();
const deadlineTimers = new Map();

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

function sessionFrom(request) {
  const token = request.headers.cookie?.split(/; */).find(cookie => cookie.startsWith(sessionCookie + '='))?.split('=')[1];
  if (!token) return null;
  const parts = token.split('.');
  const [role, expires, idOrSignature, proof] = parts;
  if (!/^\d+$/.test(expires) || Number(expires) <= Date.now()) return null;
  if (role === 'student' && parts.length === 4) {
    const account = studentAccounts.get(idOrSignature);
    return account && sameSecret(proof, signature(parts.slice(0, 3).join('.'), account.accessHash))
      ? { role, studentId: account.id, phoneStudent: Boolean(account.phoneLast4), country: account.country } : null;
  }
  if (parts.length !== 3) return null;
  const secret = role === 'examiner' ? examinerCode : role === 'student' ? legacyCode : null;
  return secret && sameSecret(idOrSignature, signature(parts.slice(0, 2).join('.'), secret))
    ? { role, studentId: role === 'student' ? legacyStudentId : null } : null;
}

function studentStore(id) {
  const dir = id === legacyStudentId ? data : join(data, 'students', id);
  mkdirSync(dir, { recursive: true });
  return { id, attemptFile: join(dir, 'attempt.json'), accessFile: join(dir, 'student-access.json') };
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

function readAttempts(store) {
  const saved = readRecord(store.attemptFile);
  return saved && Object.hasOwn(saved, 'current') ? saved : { current: saved, history: [] };
}

function accessFor(store, attempt) {
  const access = readRecord(store.accessFile);
  const matches = (access?.attemptId ?? null) === (attempt?.id ?? null);
  const firstAttempt = !access?.attemptId && attempt?.number === 1;
  const linked = matches || firstAttempt ? access : null;
  if (!attempt?.location || Date.parse(linked?.location?.at) > Date.parse(attempt.location.at)) return linked;
  return { ...linked, location: attempt.location };
}

function hasEnded(attempt) {
  return Boolean(attempt?.submittedAt || attempt?.closedAt);
}

function readLocation(value) {
  const { latitude, longitude, accuracy } = value ?? {};
  if (![latitude, longitude, accuracy].every(Number.isFinite) ||
    Math.abs(latitude) > 90 || Math.abs(longitude) > 180 || accuracy < 0 || accuracy > 20_000_000) return null;
  return {
    latitude: Math.round(latitude * 100) / 100,
    longitude: Math.round(longitude * 100) / 100,
    radiusKm: Math.ceil((accuracy + 800) / 1000)
  };
}

function observeAccess(store, request, attempt, location) {
  if (hasEnded(attempt)) return false;
  const previous = accessFor(store, attempt);
  const ip = clientIp(request);
  const now = Date.now();
  const at = new Date(now).toISOString();
  if (!location && (!ip || (ip === previous?.last?.ip && now - Date.parse(previous.last.at) < 30_000))) return true;
  const entry = ip ? { ip, at } : undefined;
  writeRecord(store.accessFile, {
    attemptId: attempt?.id ?? null,
    first: previous?.first ?? entry,
    last: entry ?? previous?.last,
    location: location ? { ...location, at } : previous?.location
  });
  return true;
}

function recordAccess(store, request, attempt) {
  try { observeAccess(store, request, attempt); }
  catch (error) { console.error('Could not save student access data.', error.code || error.name); }
}

function changeAttempt(store, update = attempt => attempt, archivePrevious = false) {
  const records = readAttempts(store);
  const saved = records.current;
  const now = Date.now();
  const expired = saved && !hasEnded(saved) && now >= Date.parse(saved.deadline);
  let current = saved;
  if (expired) {
    current = accessFor(store, saved)?.location
      ? { ...saved, submittedAt: saved.deadline, reason: 'time_expired' }
      : { ...saved, closedAt: saved.deadline, reason: 'location_required' };
  }
  const attempt = update(current, new Date(now));
  if (attempt !== saved) {
    const history = archivePrevious && hasEnded(current) && attempt.id !== current.id
      ? [...records.history, { attempt: current, access: accessFor(store, current) }] : records.history;
    writeRecord(store.attemptFile, { current: attempt, history });
    scheduleDeadline(store, attempt);
  }
  return attempt;
}

function readIdentity(input) {
  const cleanName = value => typeof value === 'string' && value.length <= 100 ? value.trim().normalize('NFC') : '';
  const studentName = cleanName(input.studentName);
  const guardianName = cleanName(input.guardianName);
  const validName = name => /\p{L}/u.test(name) && !/[\p{Cc}\p{Zl}\p{Zp}]/u.test(name);
  return validName(studentName) && validName(guardianName) ? { studentName, guardianName } : null;
}

function newAttempt(now, identity, location, previous, assessment) {
  const priorPaper = previous && !previous.assessment ? previous.paper ?? exam : null;
  const paper = assessment ? collegeChapters : exam.map(({ title, questions }, chapterIndex) => {
    const alternatives = variants[chapterIndex].questions;
    const selected = questions.map((question, slot) => randomInt(2) ? alternatives[slot] : question);
    if (priorPaper && selected.every((question, slot) =>
      question.fields[0].id === priorPaper[chapterIndex].questions[slot].fields[0].id)) {
      const slot = randomInt(selected.length);
      selected[slot] = selected[slot] === questions[slot] ? alternatives[slot] : questions[slot];
    }
    return { title, questions: selected };
  });
  return {
    id: randomUUID(), number: previous ? (previous.number ?? 1) + 1 : 1,
    startedAt: now.toISOString(), deadline: new Date(now.getTime() + (assessment?.durationMinutes ?? durationMinutes) * 60_000).toISOString(),
    identity, paper, assessment, location: { ...location, at: now.toISOString() }, answers: {}
  };
}

function scheduleDeadline(store, attempt) {
  clearTimeout(deadlineTimers.get(store.id));
  deadlineTimers.delete(store.id);
  if (!attempt || hasEnded(attempt)) return;
  const remaining = Math.max(0, Date.parse(attempt.deadline) - Date.now());
  deadlineTimers.set(store.id, setTimeout(() => finalizeAtDeadline(store), remaining).unref());
}

function finalizeAtDeadline(store) {
  try { scheduleDeadline(store, changeAttempt(store)); }
  catch (error) {
    console.error('Could not finalize the exam deadline.', error.code || error.name);
    deadlineTimers.set(store.id, setTimeout(() => finalizeAtDeadline(store), 1000).unref());
  }
}

function attemptState(attempt) {
  if (!attempt) return 'ready';
  if (attempt.submittedAt) return 'submitted';
  return attempt.closedAt ? 'closed' : 'active';
}

function publicFields(fields) {
  return fields.map(({ id, label, marks }) => ({ id, label, marks }));
}

function studentView(store, attempt) {
  return {
    state: attemptState(attempt),
    attemptId: attempt?.id ?? null,
    assessment: attempt?.assessment,
    serverNow: new Date(),
    deadline: attempt?.deadline,
    locationShared: attempt && !hasEnded(attempt) ? Boolean(accessFor(store, attempt)?.location) : undefined,
    answers: attempt && !hasEnded(attempt) ? attempt.answers : undefined,
    chapters: attempt && !hasEnded(attempt) ? (attempt.paper ?? exam).map(({ title, questions }) => ({
      title,
      questions: questions.map(({ id, label, marks, alternatives, prompt, options, fields }, slot) => alternatives ? {
        id, label, marks, alternatives: alternatives.map(alternative => ({
          value: alternative.value, prompt: alternative.prompt, fields: publicFields(alternative.fields)
        }))
      } : { prompt, options, difficulty: difficulties[slot], fields: publicFields(fields) })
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
  if (normalizedExpected.includes(',')) {
    const components = value => value.replace(/^\[(.*)\]$/, '$1').split(',');
    const entries = components(normalizedGiven);
    const targets = components(normalizedExpected);
    return entries.length === targets.length && targets.every((target, index) => equivalent(entries[index], target));
  }
  const actual = rational(normalizedGiven);
  const target = rational(normalizedExpected);
  return actual && target && actual[0] * target[1] === target[0] * actual[1];
}

function report(attempt) {
  let number = 0;
  const chapters = (attempt.paper ?? exam).map(({ title, questions }) => ({
    title,
    questions: questions.map((question, slot) => {
      const { id, label, alternatives, options } = question;
      const choice = alternatives?.find(option => option.value === attempt.answers[id]);
      const fields = alternatives ? choice?.fields ?? [] : question.fields;
      const parts = fields.map(({ id, label, expected, accept, marks, en, ur, fixEn, fixUr }) => {
        const given = attempt.answers[id] ?? '';
        const status = !given ? 'incomplete' : accept.some(answer => equivalent(given, answer)) ? 'correct' : 'wrong';
        return { label, given, expected, marks, en, ur, fixEn, fixUr, status, earned: status === 'correct' ? marks : 0 };
      });
      const status = !parts.length || parts.some(part => part.status === 'incomplete') ? 'incomplete' :
        parts.every(part => part.status === 'correct') ? 'correct' : 'wrong';
      return {
        number: ++number, label, prompt: alternatives ? choice?.prompt ?? 'No OR option selected' : question.prompt,
        choice: choice?.value, options, status, parts, difficulty: alternatives ? undefined : difficulties[slot],
        solutions: alternatives?.map(({ value, prompt, en, ur }) => ({ value, prompt, en, ur })),
        marks: question.marks ?? parts.reduce((sum, part) => sum + part.marks, 0),
        earned: parts.reduce((sum, part) => sum + part.earned, 0)
      };
    })
  }));
  const scored = chapters.flatMap(chapter => chapter.questions);
  return {
    number: attempt.number ?? 1, startedAt: attempt.startedAt, submittedAt: attempt.submittedAt, reason: attempt.reason,
    assessment: attempt.assessment,
    score: scored.reduce((sum, question) => sum + question.earned, 0), totalMarks: attempt.assessment?.totalMarks ?? totalMarks,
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
  const { role, code, method, country } = await body(request) || {};
  const phoneSignIn = role === 'student' && method === 'phone';
  const address = clientIp(request) ?? request.socket.remoteAddress;
  const throttleKey = address + (phoneSignIn ? ':mobile' : ':code');
  const now = Date.now();
  for (const [key, timestamps] of loginFailures) {
    if (now - timestamps.at(-1) >= 60_000) loginFailures.delete(key);
  }
  const recent = (loginFailures.get(throttleKey) || []).filter(timestamp => now - timestamp < 60_000);
  if (recent.length >= 10) return json(response, { error: 'Too many sign-in attempts. Please wait a minute.' }, 429);
  const legacy = !phoneSignIn && typeof code === 'string' && legacyCode && sameSecret(code, legacyCode) &&
    Boolean(readAttempts(studentStore(legacyStudentId)).current);
  const account = phoneSignIn ? studentAccounts.authenticatePhone(code, country) :
    role === 'student' && typeof code === 'string' ? studentAccounts.authenticate(code) : null;
  const secret = role === 'examiner' ? examinerCode : role === 'student' ? account?.accessHash ?? (legacy ? legacyCode : null) : null;
  if (!secret || typeof code !== 'string' || (role === 'examiner' && !sameSecret(code, secret))) {
    loginFailures.set(throttleKey, [...recent, now]);
    return json(response, { error: phoneSignIn ? 'Mobile number sign-in failed. Check the number and country.' : 'The access code is incorrect.' }, 401);
  }
  loginFailures.delete(throttleKey);
  if (role === 'student') {
    const store = studentStore(account?.id ?? legacyStudentId);
    recordAccess(store, request, changeAttempt(store));
  }
  const id = `${role}.${now + 12 * 60 * 60 * 1000}${account ? '.' + account.id : ''}`;
  response.setHeader('Set-Cookie', `${sessionCookie}=${id}.${signature(id, secret)}; Path=/; HttpOnly; SameSite=Strict${secureCookie}`);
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
    const auth = sessionFrom(request);
    const role = auth?.role ?? null;
    if (route === 'GET /api/session') {
      return json(response, { role, legacyStudent: auth?.studentId === legacyStudentId,
        mobileSignInCountry: auth?.phoneStudent ? auth.country : undefined,
        registration: studentAccounts.publicOptions, assessments: collegePaper ? [collegeAssessment] : [], durationMinutes, totalMarks, questionCount: questions.length,
        chapters: exam.map(chapter => chapter.title) });
    }
    if (route === 'POST /api/register' || route === 'POST /api/verify-email') {
      const input = await body(request);
      const result = route === 'POST /api/register'
        ? await studentAccounts.begin(input, clientIp(request) ?? request.socket.remoteAddress)
        : await studentAccounts.verify(input);
      return json(response, result);
    }
    if (route === 'POST /api/login') return await login(request, response);
    if (route === 'POST /api/logout') {
      response.setHeader('Set-Cookie', `${sessionCookie}=; Path=/; Max-Age=0; HttpOnly; SameSite=Strict${secureCookie}`);
      return json(response, {});
    }
    if (route === 'GET /api/examiner') {
      if (role !== 'examiner') return json(response, {}, role ? 403 : 401);
      const query = new URL(request.url, 'http://localhost').searchParams;
      const students = studentAccounts.list();
      const legacy = studentStore(legacyStudentId);
      if (readAttempts(legacy).current) students.push({ id: legacyStudentId, email: null });
      const requested = query.get('student');
      const selectedStudent = students.find(student => student.id === requested) ?? students[0];
      const store = selectedStudent ? studentStore(selectedStudent.id) : legacy;
      const attempt = changeAttempt(store);
      const { history } = readAttempts(store);
      const selection = query.get('attempt');
      const archived = selection && history.find(entry => String(entry.attempt.number ?? 1) === selection);
      const selected = archived ? archived.attempt : attempt;
      return json(response, {
        state: attemptState(selected), startedAt: selected?.startedAt, closedAt: selected?.closedAt,
        students, selectedStudentId: selectedStudent?.id ?? '',
        access: archived ? archived.access : accessFor(store, attempt), identity: selected?.identity ?? null,
        history: history.map(entry => ({
          number: entry.attempt.number ?? 1, endedAt: entry.attempt.submittedAt ?? entry.attempt.closedAt
        })),
        report: selected?.submittedAt ? report(selected) : null
      });
    }
    if (!['GET /api/attempt', 'POST /api/start', 'POST /api/retry', 'PUT /api/answers', 'POST /api/submit', 'POST /api/location'].includes(route)) {
      return json(response, { error: 'Page not found.' }, 404);
    }
    if (role !== 'student') return json(response, {}, role ? 403 : 401);
    const store = studentStore(auth.studentId);

    if (route === 'POST /api/location') {
      const input = await body(request) || {};
      const { attemptId } = input;
      const current = changeAttempt(store);
      if ((attemptId ?? null) !== (current?.id ?? null)) {
        return json(response, { error: 'This tab belongs to another attempt.' }, 409);
      }
      const location = readLocation(input);
      if (!location) return json(response, { error: 'The browser did not provide a usable location.' }, 400);
      if (!current || !observeAccess(store, request, current, location)) {
        return json(response, { error: 'Location sharing has closed for this attempt.' }, 409);
      }
      return json(response, { shared: true });
    }
    if (route === 'POST /api/start' || route === 'POST /api/retry') {
      const input = await body(request) || {};
      const current = changeAttempt(store);
      const retry = route === 'POST /api/retry';
      if (current && (!retry || !hasEnded(current))) return json(response, studentView(store, current));
      if (store.id === legacyStudentId) return json(response, {
        error: 'Sign out and verify your email to get a personal code before starting another test.'
      }, 403);
      if (retry && (!current || (input.attemptId ?? null) !== (current.id ?? null))) {
        return json(response, { error: 'The current attempt changed. Reload the page before starting again.' }, 409);
      }
      const identity = readIdentity(input);
      if (!identity) return json(response, { error: 'Enter the student’s name and their father’s or guardian’s name.' }, 400);
      const location = readLocation(input.location);
      if (!location) return json(response, { error: 'Share your approximate location before starting the test.' }, 422);
      if (input.assessmentId && input.assessmentId !== collegeAssessment.id) {
        return json(response, { error: 'Choose an available assessment.' }, 400);
      }
      const assessment = collegePaper && input.assessmentId === collegeAssessment.id ? collegeAssessment : undefined;
      const attempt = changeAttempt(store, (previous, now) => newAttempt(now, identity, location, previous, assessment), retry);
      recordAccess(store, request, attempt);
      return json(response, studentView(store, attempt));
    }
    if (route === 'PUT /api/answers') {
      const { values, attemptId } = await body(request) || {};
      const current = changeAttempt(store);
      if ((attemptId ?? null) !== (current?.id ?? null)) {
        return json(response, { error: 'These answers belong to another attempt. Return to that tab before making changes.' }, 409);
      }
      const validFields = new Map();
      for (const question of (current?.paper ?? exam).flatMap(chapter => chapter.questions)) {
        if (question.alternatives) {
          validFields.set(question.id, new Set(question.alternatives.map(option => option.value)));
          for (const option of question.alternatives) for (const field of option.fields) validFields.set(field.id, null);
        } else for (const field of question.fields) validFields.set(field.id, null);
      }
      if (!values || typeof values !== 'object' || Array.isArray(values) || Object.entries(values).some(
        ([id, value]) => !validFields.has(id) || typeof value !== 'string' || value.length > 200 ||
          (validFields.get(id) && !validFields.get(id).has(value))
      )) return json(response, { error: 'One or more answers are invalid.' }, 400);
      const attempt = changeAttempt(store, attempt => {
        if (!attempt || hasEnded(attempt)) return attempt;
        const answers = { ...attempt.answers };
        for (const [id, value] of Object.entries(values)) {
          if (value.trim()) answers[id] = value.trim();
          else delete answers[id];
        }
        return { ...attempt, answers };
      });
      recordAccess(store, request, attempt);
      return json(response, studentView(store, attempt));
    }
    if (route === 'POST /api/submit') {
      const { confirmBlank, attemptId } = await body(request) || {};
      const current = changeAttempt(store);
      if ((attemptId ?? null) !== (current?.id ?? null)) {
        return json(response, { error: 'This tab belongs to another attempt. Switch to the current test tab.' }, 409);
      }
      let blankNeedsConfirmation = false;
      let locationRequired = false;
      const attempt = changeAttempt(store, (attempt, now) => {
        if (!attempt || hasEnded(attempt)) return attempt;
        if (!accessFor(store, attempt)?.location) {
          locationRequired = true;
          return attempt;
        }
        const answered = (attempt.paper ?? exam).some(chapter => chapter.questions.some(question => {
          const fields = question.alternatives ? question.alternatives.find(option => option.value === attempt.answers[question.id])?.fields : question.fields;
          return fields?.some(field => Boolean(attempt.answers[field.id]));
        }));
        if (!answered && confirmBlank !== true) {
          blankNeedsConfirmation = true;
          return attempt;
        }
        recordAccess(store, request, attempt);
        return { ...attempt, submittedAt: now.toISOString(), reason: 'submitted' };
      });
      if (locationRequired) return json(response, {
        error: 'Share your approximate location from this tab before submitting.'
      }, 422);
      if (blankNeedsConfirmation) return json(response, {
        error: 'No answers have been saved. Return to the tab where you answered the questions before submitting.'
      }, 409);
      return json(response, studentView(store, attempt));
    }
    const attempt = changeAttempt(store);
    recordAccess(store, request, attempt);
    return json(response, studentView(store, attempt));
  } catch (error) {
    if (error.accountStatus) return json(response, { error: error.message }, error.accountStatus);
    console.error(error);
    if (!response.headersSent) json(response, { error: 'The server could not complete this request.' }, 500);
    else response.end();
  }
});

function readAsset(file) {
  return readFileSync(join(root, 'wwwroot', file));
}

for (const { id } of [...studentAccounts.list(), { id: legacyStudentId }]) finalizeAtDeadline(studentStore(id));
server.listen(Number(process.env.PORT || 5074), process.env.MATH_HOST || '127.0.0.1', () => {
  console.log(`Grade 11 Mathematics Test is ready on port ${server.address().port}.`);
});
