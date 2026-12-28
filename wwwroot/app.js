const main = document.querySelector('#main');
const header = document.querySelector('#header-actions');
const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const units = ['01', '02', '05', '06', '08'];
const labels = { correct: 'Correct', wrong: 'Wrong', incomplete: 'Incomplete' };
const scores = { correct: 'درست', wrong: 'غلط', incomplete: 'نامکمل' };
let session, view, currentChapter = 0;
let clock, refresh, saveTimer, deadline;
let answers = {}, pending = {}, saving, reportFilter = 'all';
let photos = new Set();
const uploads = new Set();
let selectedWrittenReview = '';
let locationMessage = '', sharingLocation = false;
let signInRequired = false, unconfirmedAnswers = '';
let selectedExaminerAttempt = '', selectedExaminerStudent = '', examinerRequest = 0;

async function api(path, method = 'GET', body) {
  const payload = body ? JSON.stringify(body) : undefined;
  const response = await fetch('/api/' + path, {
    method, cache: 'no-store', keepalive: path === 'answers' && new TextEncoder().encode(payload).length < 60_000,
    ...(payload && { headers: { 'Content-Type': 'application/json' }, body: payload })
  });
  if (!response.ok) {
    const problem = await response.json().catch(() => ({}));
    const error = new Error(problem.error || (response.status === 401 ? 'Please sign in again.' : 'The request failed. Please try again.'));
    error.status = response.status;
    throw error;
  }
  if (response.headers.get('content-type')?.includes('json')) return response.json();
}

function show(html, focus = true) {
  main.innerHTML = html;
  main.setAttribute('aria-busy', 'false');
  if (focus) main.focus();
}

function status(message, id = 'notice') {
  const target = document.getElementById(id);
  if (target) target.textContent = message;
}

async function boot() {
  session = await api('session');
  header.innerHTML = session.role ? '<button class="quiet" id="logout">Sign out</button>' : '';
  document.getElementById('logout')?.addEventListener('click', async () => {
    try {
      if (session.role === 'student' && view?.state === 'active') {
        if (!window.confirm('Sign out? The test timer will continue running.')) return;
        await flush();
      }
      await api('logout', 'POST');
      window.location.reload();
    } catch (error) { status(error.message); }
  });
  if (session.role === 'examiner') return examiner();
  if (session.role === 'student') return openAttempt(await api('attempt'));
  login();
}

function countryOptions(selected = 'PK') {
  return session.registration.countries.map(([iso, name, prefix]) =>
    `<option value="${esc(iso)}" ${iso === selected ? 'selected' : ''}>${esc(name)}${prefix ? ` (+${esc(prefix)})` : ''}</option>`).join('');
}

function login(role = 'student', method) {
  const canUseMobile = role === 'student' && session.registration.phoneAccess;
  const usingMobile = canUseMobile && (method === 'phone' || (!method && !session.registration.enabled));
  show(`
    <section class="landing">
      <div class="welcome">
        <p class="eyebrow">HSSC PART I · GRADE 11</p>
        <h1>HSSC Test Bank</h1>
        <p class="intro">Sign in to choose a subject, view its syllabus and start a test.</p>
      </div>
      <div class="panel sign-in">
        <div class="switch" aria-label="Choose sign-in role">
          <button data-role="student" aria-pressed="${role === 'student'}">Student</button>
          <button data-role="examiner" aria-pressed="${role === 'examiner'}">Examiner</button>
        </div>
        <h2>${role === 'student' ? 'Student access' : 'Examiner access'}</h2>
        <p>${role === 'student' ? 'Sign in to start, resume or review your test.' : 'Sign in to view the submission and marks.'}</p>
        <form id="login">
          ${canUseMobile ? `<label for="sign-in-method">Sign in with</label>
          <select id="sign-in-method">
            <option value="phone" ${usingMobile ? 'selected' : ''}>Mobile number</option>
            <option value="code" ${usingMobile ? '' : 'selected'}>Access code</option>
          </select>` : ''}
          ${usingMobile ? `<label for="sign-in-country">Country</label>
          <select id="sign-in-country" required>${countryOptions()}</select>` : ''}
          <label for="code">${usingMobile ? 'Mobile number' : 'Access code'}</label>
          <input id="code" name="code" ${usingMobile ? 'type="tel" autocomplete="tel" maxlength="40"' : 'type="password" autocomplete="current-password"'} required>
          ${role === 'student' ? '<p class="privacy-note">You must share your approximate location to take and submit the test. The examiner can see your location and IP address.</p>' : ''}
          <p class="notice" id="notice" role="status"></p>
          <button class="primary" type="submit">Sign in <span aria-hidden="true">→</span></button>
        </form>
        ${role === 'student' ? registrationButton() : ''}
      </div>
    </section>`);
  main.querySelectorAll('[data-role]').forEach(button => button.onclick = () => login(button.dataset.role));
  if (canUseMobile) document.getElementById('sign-in-method').onchange = event => login(role, event.currentTarget.value);
  bindRegistrationButton();
  document.getElementById('login').onsubmit = async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('[type="submit"]');
    button.disabled = true;
    try {
      const code = document.getElementById('code').value.trim();
      const mobile = usingMobile ? { method: 'phone', country: document.getElementById('sign-in-country').value } : {};
      await api('login', 'POST', { role, code, ...mobile });
      await boot();
    } catch (error) { status(error.message); button.disabled = false; }
  };
}

function registrationButton() {
  if (!session.registration.enabled && session.registration.phoneAccess) return '';
  return session.registration.enabled
    ? '<button type="button" class="secondary register-button" data-register>Get a student access code</button>'
    : '<p class="privacy-note">New student registration is unavailable. Contact the examiner.</p>';
}

function bindRegistrationButton() {
  main.querySelectorAll('[data-register]').forEach(button => { button.onclick = registerStudent; });
}

function registerStudent() {
  const options = session.registration;
  show(`<section class="panel start">
    <h1>Get a student access code</h1>
    <p>Verify your email first. Your personal access code will then be sent by the method you choose.</p>
    <form id="student-registration" class="identity-form">
      <label for="registration-email">Email address</label>
      <input id="registration-email" name="email" type="email" autocomplete="email" maxlength="254" required>
      <label for="registration-country">Country</label>
      <select id="registration-country" name="country" required>
        ${countryOptions()}
      </select>
      <label for="registration-channel">Send the access code by</label>
      <select id="registration-channel" name="channel">
        <option value="email">Email</option>
        ${options.whatsapp ? '<option value="whatsapp">WhatsApp</option>' : ''}
      </select>
      <div id="registration-phone-group" hidden>
        <label for="registration-phone">WhatsApp number</label>
        <input id="registration-phone" name="phone" type="tel" autocomplete="tel" maxlength="40">
        <p id="registration-phone-note" class="privacy-note"></p>
      </div>
      <p id="registration-status" class="notice" role="status"></p>
      <button class="primary" type="submit">Send verification code</button>
      <button class="secondary" type="button" id="back-to-login">Back to sign-in</button>
    </form>
  </section>`);
  const form = document.getElementById('student-registration');
  const phone = document.getElementById('registration-phone');
  function updatePhone() {
    const required = form.elements.channel.value === 'whatsapp';
    const prefix = options.countries.find(([iso]) => iso === form.elements.country.value)[2];
    phone.required = required;
    document.getElementById('registration-phone-group').hidden = !required;
    status(prefix ? `Enter the local number or the full number starting with +${prefix}.` :
      'Enter the full number starting with + and your country calling code.', 'registration-phone-note');
  }
  form.elements.channel.onchange = updatePhone;
  form.elements.country.onchange = updatePhone;
  updatePhone();
  document.getElementById('back-to-login').onclick = () => login();
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('[type=submit]');
    button.disabled = true;
    status('', 'registration-status');
    const input = Object.fromEntries(new FormData(form));
    try {
      const result = await api('register', 'POST', input);
      verifyStudentEmail(result.registrationId, input.email);
    } catch (error) {
      status(error.message, 'registration-status');
      button.disabled = false;
    }
  };
}

function verifyStudentEmail(registrationId, email) {
  show(`<section class="panel start">
    <h1>Verify your email</h1>
    <p>Enter the six-digit verification code sent to <strong>${esc(email)}</strong>.</p>
    <form id="verify-student" class="identity-form">
      <label for="email-code">Email verification code</label>
      <input id="email-code" name="code" type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required>
      <p id="verification-status" class="notice" role="status"></p>
      <button class="primary" type="submit">Verify and send access code</button>
      <button class="secondary" type="button" data-register>Request a new code</button>
    </form>
  </section>`);
  bindRegistrationButton();
  document.getElementById('verify-student').onsubmit = async event => {
    event.preventDefault();
    const button = event.currentTarget.querySelector('[type=submit]');
    button.disabled = true;
    status('', 'verification-status');
    try {
      const result = await api('verify-email', 'POST', { registrationId, code: document.getElementById('email-code').value.trim() });
      const destination = result.channel === 'whatsapp' ? 'WhatsApp' : 'email';
      show(`<section class="panel start"><h1>Email verified</h1><p>Your student access code was sent by ${destination}.</p>
        <button class="primary register-button" type="button" id="use-access-code">Go to student sign-in</button></section>`);
      document.getElementById('use-access-code').onclick = () => login();
    } catch (error) {
      status(error.message, 'verification-status');
      button.disabled = false;
    }
  };
}

function legacyRegistration() {
  if (session.registration.phoneAccess && !session.registration.enabled) {
    return '<p>Sign out and sign in with your mobile number to start another attempt.</p>';
  }
  return `<p>Get a personal student access code to start another attempt.</p>${registrationButton()}`;
}

function isFinished(state) {
  return state === 'submitted' || state === 'closed';
}

function openAttempt(next) {
  if (isFinished(next.state) && view?.state === 'active') {
    let number = 0;
    unconfirmedAnswers = view.chapters.flatMap(chapter => chapter.questions.flatMap(question => {
      number++;
      return answerFields(question).filter(field => Object.hasOwn(pending, field.id)).map(field =>
        `Q${number} · ${field.label}: ${pending[field.id].trim() || '(cleared)'}`);
    })).join('\n');
  }
  if (next.attemptId !== view?.attemptId) { currentChapter = 0; selectedWrittenReview = ''; }
  view = next;
  if (isFinished(next.state)) {
    clearInterval(clock);
    clearTimeout(saveTimer);
    pending = {};
    if (next.state === 'submitted') return renderReport(next.report);
    show(`<section class="panel start">
      <h1>Attempt closed without submission</h1>
      <p>Time expired before your location was shared. Allow location access to start a new test.</p>
      ${unconfirmedCopy()}
      ${session.legacyStudent ? legacyRegistration() : identityForm('Start new attempt')}
    </section>`);
    if (session.legacyStudent) bindRegistrationButton();
    else bindIdentityForm('retry');
    return;
  }
  if (next.state === 'active') {
    signInRequired = false;
    unconfirmedAnswers = '';
    answers = next.answers || {};
    photos = new Set(next.photos ?? []);
    deadline = performance.now() + Math.max(0, Date.parse(next.deadline) - Date.parse(next.serverNow));
    renderChapter();
    clearInterval(clock);
    clock = setInterval(tick, 250);
    tick();
    return;
  }
  show(`
    <section class="panel start">
      <p class="eyebrow">STUDENT</p>
      <h1>Choose a subject</h1>
      <p class="notice" id="notice" role="status"></p>
      ${session.legacyStudent ? legacyRegistration() : identityForm('Start test')}
    </section>`);
  if (session.legacyStudent) bindRegistrationButton();
  else bindIdentityForm('start');
}

function paperDate(date) {
  return new Intl.DateTimeFormat('en-GB', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(date + 'T00:00:00Z'));
}

const englishSyllabus = [
  ['Section A · Grammar and language', 'Voice, clauses and phrases, sentence structures and functions, conditionals, parts of speech, literary devices, punctuation, transitions, genres, articles and vocabulary.'],
  ['Section B · Summaries', 'Chapter 1 Family Values in Pakistan, Chapter 2 Shooting Stars, Chapter 7 World Heritage Sites in Pakistan, Chapter 8 Social Media: A Blessing or a Curse?, and Chapter 14 Choice of a Profession.'],
  ['Section B · Poetry and stories', 'Poetry: Chapter 3 The Wind and Chapter 12 Break, Break, Break. Stories: Chapter 4 Butterflies and Chapter 17 The Last Leaf.'],
  ['Section C · Writing', 'Letter, application, report and paragraph.']
];

const pythonPracticeId = 'python-order-practice';
const pythonConditionalsId = 'python-conditionals-practice';
const pythonPracticeIds = new Set([pythonPracticeId, pythonConditionalsId]);
const computerScienceSyllabus = [
  ['Unit 1 · Computer Systems', 'Data representation, analog and digital signals, logic gates, the software development life cycle, network topologies and cybersecurity.'],
  ['Unit 2 · Computational Thinking & Algorithms', 'Computational artifacts and common computing algorithms.'],
  ['Unit 3 · Programming Fundamentals', 'Python programs and IDEs, Turtle graphics, libraries, variables, input and output, operators, loops, lists, functions and debugging.']
];

const physicsSyllabi = {
  'physics-units-1-3': [
    ['Unit 1: Measurements', 'Dimensions, accuracy and precision, and measurement uncertainty.'],
    ['Unit 2: Vectors', 'Components, scalar product, and vector product.'],
    ['Unit 3: Motion and Force', 'Projectile motion, range and air resistance, and one-dimensional elastic collisions.']
  ],
  'physics-units-4-6': [
    ['Units 4-5: Circular Motion and Work & Energy', 'Torque, angular momentum, banking, centripetal force, apparent weight, work, energy losses and efficiency.'],
    ['Unit 6: Fluid Dynamics', 'Terminal velocity, continuity, Bernoulli, Torricelli, Venturi meters, atomizers, laminar flow and the Magnus effect.']
  ]
};

function subjectPapers(subject) {
  const options = session.assessments.filter(paper => paper.subject === subject);
  if (subject === 'mathematics') options.unshift({
    id: '', title: 'Mathematics · Randomized practice',
    durationMinutes: session.durationMinutes, totalMarks: session.totalMarks, questionCount: session.questionCount
  });
  return options;
}

function syllabusDetails(subject, paper) {
  const math = subject === 'mathematics';
  const computing = subject === 'computer-science';
  const pythonPractice = paper.id === pythonPracticeId;
  const conditionals = paper.id === pythonConditionalsId;
  const physics = subject === 'physics';
  const topics = physics ? (physicsSyllabi[paper.id] ?? Object.values(physicsSyllabi).flat()) : conditionals ? [
    ['Input and functions', 'Read a name with input(), define greet(name), and print a greeting such as Hello Ali.'],
    ['Branching', 'Use if, elif and else to choose an outcome. Use match with alternatives joined by | and an if guard to add a condition.']
  ] : pythonPractice ? [['Unit 3 · Programming Fundamentals', 'Ascending and descending sequences, loop steps and stopping boundaries.'], ['Total marks and overall percentage', 'Each question is worth 10 marks. Add the marks obtained and add the maximum marks. Divide the first total by the second and multiply by 100. For example, 100 + 90 + 80 = 270 out of 300, so the overall percentage is 90%.']] : math ? session.chapters.map((name, i) => [`Unit ${units[i]}`, name]) :
    computing ? computerScienceSyllabus : englishSyllabus;
  if (paper.pacing) {
    return '<h2>' + esc(paper.title) + '</h2><div class="facts"><span><b>' + esc(paper.durationMinutes) +
      '</b> minutes</span><span><b>' + esc(paper.totalMarks) + '</b> marks</span><span><b>' +
      esc(paper.questionCount) + '</b> questions</span></div>' +
      '<h3>Time plan</h3><ol>' + paper.pacing.sections.map(minutes => '<li>' + minutes +
        ' minutes</li>').join('') + '</ol><p>Reserve ' + paper.pacing.reviewMinutes +
      ' minutes to check skipped questions, units and question numbers. The timer keeps running across sections.</p>' +
      '<p>Worked answers appear after submission. The examiner awards written marks for the specific steps shown.</p>';
  }
  const syllabusTitle = physics ? 'Physics units' : math ? 'Mathematics units' : computing ? 'Computer Science units' : 'English send-up syllabus';
  const format = physics ? 'Answer objective, short and structured questions. Show formulas, substitutions, reasoning and units for numericals. Type your work or upload a readable photo. The examiner marks your answers.' : conditionals ? 'Write and test three short programs. Use Python 3.10 or later for match/case.' : pythonPractice ? 'Write an ascending program, a descending program, and a marks calculator. Test your programs and explain your results. Type your code or upload a readable screenshot or photo.' : math
    ? (paper.date ? 'Section B has seven 4-mark questions. Section C has three 8-mark questions. Choose one OR option per question.' :
      'The practice paper draws questions from all five units, progressing from easy to toughest within each unit.')
    : computing ? 'Questions progress from easy to toughest and end with a required Python program. Type your code in the test or upload a photo of your handwritten solution. The examiner marks your work.' :
      'Type your answers or upload photos of your handwritten work. Marks and feedback appear after the examiner reviews your test.';
  return `<h2>${esc(paper.title)}</h2>
    <div class="facts">
      ${paper.date ? `<span>${paperDate(paper.date)}</span>` : ''}
      <span><b>${esc(paper.durationMinutes)}</b> minutes</span>
      <span><b>${esc(paper.totalMarks)}</b> marks</span>
      <span><b>${esc(paper.questionCount)}</b> questions</span>
    </div>
    <h3>${syllabusTitle}</h3>
    <dl class="syllabus-topics">${topics.map(([label, description]) =>
      `<div><dt>${esc(label)}</dt><dd>${esc(description)}</dd></div>`).join('')}</dl>
    <p>${format}</p>`;
}

function identityForm(buttonLabel) {
  return `<form id="student-identity" class="identity-form">
    <fieldset class="subject-picker">
      <legend>Subject</legend>
      <label class="option"><input type="radio" name="subject" value="mathematics" required> Mathematics</label>
      <label class="option"><input type="radio" name="subject" value="english"> English</label>
      <label class="option"><input type="radio" name="subject" value="physics"> Physics</label>
      <label class="option"><input type="radio" name="subject" value="computer-science"> Computer Science</label>
      <label class="option"><input type="radio" name="subject" value="islamiat"> Islamiat</label>
    </fieldset>
    <div id="assessment-choice" hidden>
      <label for="assessment">Assessment</label>
      <select id="assessment" name="assessmentId"></select>
    </div>
    <div id="syllabus-details" class="syllabus-details" aria-live="polite" hidden></div>
    <fieldset id="attempt-identity" class="attempt-identity" disabled hidden>
      <legend>Your details</legend>
      <label for="student-name">Student name</label>
      <input id="student-name" name="studentName" type="text" maxlength="100" required autocomplete="off">
      <label for="guardian-name">Father’s or guardian’s name</label>
      <input id="guardian-name" name="guardianName" type="text" maxlength="100" required autocomplete="off">
      <p class="privacy-note">Share your approximate location to start the timer. It keeps running if you leave the page. Your examiner can see your names and location.</p>
      <p id="identity-error" class="notice" role="status"></p>
      <button class="primary" type="submit">${buttonLabel} <span aria-hidden="true">→</span></button>
    </fieldset>
  </form>`;
}

function bindIdentityForm(route, preferredPaper) {
  const form = document.getElementById('student-identity');
  const assessment = form.elements.assessmentId;
  const assessmentChoice = document.getElementById('assessment-choice');
  const syllabus = document.getElementById('syllabus-details');
  const identityFields = document.getElementById('attempt-identity');
  const subjectPicker = form.querySelector('.subject-picker');
  let options = [];
  const updateDetails = () => {
    const paper = options.find(option => option.id === assessment.value);
    syllabus.hidden = false;
    syllabus.innerHTML = paper ? syllabusDetails(form.elements.subject.value, paper) : '<p>No assessment for this subject is currently available.</p>';
    identityFields.hidden = identityFields.disabled = !paper;
  };
  subjectPicker.onchange = () => {
    options = subjectPapers(form.elements.subject.value);
    assessment.innerHTML = options.map(paper => `<option value="${esc(paper.id)}">${esc(paper.title)}</option>`).join('');
    assessmentChoice.hidden = options.length < 2;
    updateDetails();
  };
  if (preferredPaper) form.elements.subject.value = preferredPaper.subject;
  if (form.elements.subject.value) subjectPicker.onchange();
  if (preferredPaper) {
    assessment.value = preferredPaper.id;
    updateDetails();
  }
  assessment.onchange = updateDetails;
  form.onsubmit = async event => {
    event.preventDefault();
    const button = form.querySelector('button');
    if (identityFields.disabled || button.disabled) return;
    if (route === 'retry' && !window.confirm('Start the selected test now? Its timer begins after location is shared.')) return;
    button.disabled = true;
    status('', 'identity-error');
    const { studentName, guardianName, assessmentId } = Object.fromEntries(new FormData(form));
    const identity = { studentName, guardianName, assessmentId };
    subjectPicker.disabled = assessment.disabled = true;
    try {
      status('Waiting for your browser to share your location…', 'identity-error');
      const location = await readBrowserLocation();
      openAttempt(await api(route, 'POST', { ...identity, attemptId: view.attemptId, location }));
    } catch (error) {
      status(locationError(error), 'identity-error');
      subjectPicker.disabled = assessment.disabled = button.disabled = false;
    }
  };
}

async function readBrowserLocation() {
  if (!navigator.geolocation || !window.isSecureContext) {
    throw new Error('Open the HTTPS test link in a browser that supports location sharing.');
  }
  const { coords } = await new Promise((resolve, reject) => {
    navigator.geolocation.getCurrentPosition(resolve, reject, { timeout: 8000, maximumAge: 0 });
  });
  return {
    latitude: Math.round(coords.latitude * 100) / 100,
    longitude: Math.round(coords.longitude * 100) / 100,
    accuracy: coords.accuracy
  };
}

function locationError(error) {
  if (error.code === 1) return 'Allow location access for this site in your browser settings, then try again.';
  return error instanceof Error ? error.message : 'Your browser could not determine a location. Check that location services are on, then try again.';
}

function locationControl() {
  return `<div class="location-control">
    <button type="button" class="secondary" id="share-location" ${sharingLocation ? 'disabled' : ''} aria-describedby="location-note">Share approximate location</button>
    <p id="location-note">Location is required before you can submit. Your examiner can see the approximate location.</p>
    <p id="location-status" role="status">${esc(locationMessage)}</p>
  </div>`;
}

function bindLocationControl() {
  const control = document.getElementById('share-location');
  if (!control) return;
  control.onclick = async event => {
    event.currentTarget.disabled = true;
    sharingLocation = true;
    locationMessage = 'Waiting for your browser…';
    status(locationMessage, 'location-status');
    try {
      const location = await readBrowserLocation();
      await api('location', 'POST', { attemptId: view.attemptId, ...location });
      view.locationShared = true;
      status('', 'notice');
      locationMessage = 'Approximate location shared with the examiner.';
    } catch (error) {
      locationMessage = locationError(error);
    } finally {
      sharingLocation = false;
      status(locationMessage, 'location-status');
      const button = document.getElementById('share-location');
      if (button) button.disabled = false;
    }
  };
}

function answerFields(question) {
  if (question.written) return [{ id: question.id, label: 'Written answer' }];
  return question.alternatives
    ? question.alternatives.find(option => option.value === answers[question.id])?.fields ?? []
    : question.fields;
}

function stateFor(question) {
  if (question.written && photos.has(question.id)) return 'answered';
  const fields = answerFields(question);
  const count = fields.filter(field => answers[field.id]?.trim()).length;
  return count === 0 ? 'unanswered' : count === fields.length ? 'answered' : 'partial';
}

function renderChapter(focus = true) {
  const chapter = view.chapters[currentChapter];
  const first = view.chapters.slice(0, currentChapter).reduce((sum, item) => sum + item.questions.length, 0);
  show(`
    <div class="exam-grid">
      <aside class="panel sidebar" aria-label="Test controls">
        <div class="timer-box"><span>TIME LEFT</span><strong id="time" role="timer">—</strong></div>
        <p class="progress" id="progress"></p>
        <nav aria-label="Chapters">${view.chapters.map((item, i) => `
          <button class="chapter-link" data-chapter="${i}" ${i === currentChapter ? 'aria-current="step"' : ''}>
            ${view.assessment ? '' : `<span>Unit ${units[i]}</span>`}${esc(item.title)}
          </button>`).join('')}</nav>
        <button class="primary submit" id="submit">Submit test</button>
        <p id="save-status" class="save-status" role="status">${Object.keys(pending).length || saving ? 'Saving…' : 'Answers saved'}</p>
        ${view.locationShared ? '' : locationControl()}
      </aside>
      <section>
        <div class="section-head"><p class="eyebrow">${view.assessment ? esc(view.assessment.title) + (view.assessment.date ? ' · ' + paperDate(view.assessment.date) : '') : `UNIT ${units[currentChapter]} · CHAPTER ${currentChapter + 1} OF ${view.chapters.length}`}</p>
        <h1>${esc(chapter.title)}</h1>
        ${view.assessment?.pacing ? `<p>Suggested time for this section is ${view.assessment.pacing.sections[currentChapter]} minutes.</p>` : ''}</div>
        <p class="notice" id="notice" role="status"></p>
        <form id="restore-sign-in" class="panel question restore-sign-in" ${signInRequired ? '' : 'hidden'}>
          <h2>Sign in again to save your answers</h2>
          <p>Keep this tab open. Your current answers will stay here while you sign in.</p>
          <label for="restore-code">${session.mobileSignInCountry ? 'Mobile number' : 'Student access code'}</label>
          <input id="restore-code" ${session.mobileSignInCountry ? 'type="tel" autocomplete="tel" maxlength="40"' : 'type="password" autocomplete="current-password"'} required>
          <p id="restore-status" class="notice" role="status"></p>
          <button type="submit" class="primary">Resume saving</button>
        </form>
        ${chapter.context ? `<div class="panel question written-text">${esc(chapter.context)}</div>` : ''}
        <div class="questions">${chapter.questions.map((question, i) => questionCard(question, first + i + 1)).join('')}</div>
        <div class="pager">
          ${currentChapter > 0 ? `<button class="secondary" data-chapter="${currentChapter - 1}">← Previous chapter</button>` : ''}
          ${currentChapter < view.chapters.length - 1 ? `<button class="primary" data-chapter="${currentChapter + 1}">Next chapter →</button>` : ''}
        </div>
      </section>
    </div>`, focus);
  main.querySelectorAll('[data-chapter]').forEach(button => button.onclick = () => {
    currentChapter = Number(button.dataset.chapter); renderChapter(); window.scrollTo(0, 0);
  });
  main.querySelectorAll('[data-answer]').forEach(input => input.addEventListener('input', event => {
    const field = event.currentTarget;
    answers[field.dataset.answer] = field.value;
    pending[field.dataset.answer] = field.value;
    if (field.dataset.paperChoice) {
      renderChapter(false);
      document.getElementById(field.id)?.focus({ preventScroll: true });
    } else updateProgress();
    if (signInRequired) return;
    status('Saving…', 'save-status');
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => flush().catch(() => {}), 180);
  }));
  main.querySelectorAll('[data-photo]').forEach(input => input.onchange = uploadAnswerPhoto);
  document.getElementById('submit').onclick = submit;
  document.getElementById('restore-sign-in').onsubmit = restoreSignIn;
  bindLocationControl();
  updateProgress();
  updateClock();
}

function answerInputs(fields) {
  return `<div class="answer-parts">${fields.map(field => `<label>${esc(field.label)}
    <input type="text" data-answer="${field.id}" value="${esc(answers[field.id])}" maxlength="200" autocomplete="off" spellcheck="false">
  </label>`).join('')}</div>`;
}

function photoUrl(question, attempt, student) {
  const params = new URLSearchParams({ question, attempt });
  if (student) params.set('student', student);
  return '/api/answer-photo?' + params;
}

function answerChoices(options, fieldId, number) {
  return `<div class="options" role="radiogroup" aria-labelledby="question-${number}">
    ${options.map((option, i) => `<label class="option">
      <input type="radio" data-answer="${esc(fieldId)}" name="${esc(fieldId)}" value="${esc(option)}" ${answers[fieldId] === option ? 'checked' : ''}>
      <span class="letter" aria-hidden="true">${'ABCD'[i]}</span><span>${esc(option)}</span>
    </label>`).join('')}
  </div>`;
}

function writtenQuestionCard(question, number) {
  if (question.options) return `<article class="panel question" aria-labelledby="question-${number}">
    <div class="question-meta"><span>${esc(question.difficulty)}</span><span>${question.marks} mark</span></div>
    <h2 id="question-${number}" dir="auto">${esc(question.prompt)}</h2>
    ${answerChoices(question.options, question.id, number)}
  </article>`;
  const photo = photos.has(question.id) ? esc(photoUrl(question.id, view.attemptId)) : '';
  return `<article class="panel question" aria-labelledby="question-${number}">
    <div class="question-meta"><span>${esc(question.difficulty)}</span><span>${question.marks} marks</span></div>
    <h2 id="question-${number}">${esc(question.label)}</h2>
    <p class="written-text" dir="auto">${esc(question.prompt)}</p>
    <label for="text-${question.id}">${question.kind === 'python' ? 'Enter your Python code and test results' : 'Type your answer'}</label>
    ${question.kind === 'python' ? `<p class="privacy-note" id="code-note-${question.id}">Write a program that works for any valid input. Include the requested test inputs and outputs with your solution.</p>` : ''}
    <textarea dir="auto" id="text-${question.id}" data-answer="${question.id}" ${question.kind === 'python' ? `class="code-answer" rows="12" spellcheck="false" autocapitalize="off" aria-describedby="code-note-${question.id}"` : 'rows="5"'} maxlength="8000">${esc(answers[question.id])}</textarea>
    <label for="photo-${question.id}">${question.kind === 'python' ? 'Or upload a program screenshot or photo' : 'Or upload a photo of your handwritten answer'}</label>
    ${question.kind === 'python' ? '<p class="privacy-note">Include the full program and requested outputs. Check that every line and its indentation are readable in the saved image.</p>' : ''}
    <input id="photo-${question.id}" type="file" accept="image/jpeg,image/png,image/webp" data-photo="${question.id}">
    <p class="save-status" id="photo-status-${question.id}" role="status">${uploads.has(question.id) ? 'Uploading…' : photo ? 'Photo saved. Choose another file to replace it.' : 'JPG, PNG or WebP, up to 4 MB.'}</p>
    ${photo ? `<a href="${photo}" target="_blank" rel="noopener">${question.kind === 'python' ? `<img class="answer-photo" src="${photo}" alt="Saved program image preview">` : ''}Open saved image at full size</a>` : ''}
  </article>`;
}

async function uploadAnswerPhoto(event) {
  const input = event.currentTarget;
  const id = input.dataset.photo;
  const file = input.files[0];
  if (!file || uploads.has(id)) return;
  if (file.size > 4 * 1024 * 1024 || !['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    status('Choose a JPG, PNG or WebP file no larger than 4 MB.', 'photo-status-' + id);
    return;
  }
  const attemptId = view.attemptId;
  uploads.add(id);
  input.disabled = true;
  status('Uploading…', 'photo-status-' + id);
  try {
    try {
      const preview = await createImageBitmap(file);
      preview.close();
    } catch {
      throw new Error('This image cannot be opened. Choose a readable JPG, PNG or WebP image.');
    }
    const response = await fetch(photoUrl(id, attemptId), { method: 'PUT', body: file });
    if (!response.ok) {
      const problem = await response.json().catch(() => ({}));
      throw Object.assign(new Error(problem.error || 'Photo upload failed. Choose the file to try again.'), { status: response.status });
    }
    if (view.attemptId === attemptId && view.state === 'active') {
      photos.add(id);
      uploads.delete(id);
      renderChapter(false);
    }
  } catch (error) {
    showSignInIfRequired(error);
    status(error.message, 'photo-status-' + id);
  } finally {
    uploads.delete(id);
    input.value = '';
    input.disabled = false;
  }
}

function questionCard(question, number) {
  if (question.written) return writtenQuestionCard(question, number);
  if (question.alternatives) {
    return `<article class="panel question" aria-labelledby="question-${number}">
      <div class="question-meta"><span>Choose one</span><span>${question.marks} marks</span></div>
      <h2 id="question-${number}">${esc(question.label)}</h2>
      <div class="paper-choices" role="radiogroup" aria-labelledby="question-${number}">${question.alternatives.map(option => `<label class="option">
        <input type="radio" id="${question.id}-${option.value}" name="${question.id}" data-answer="${question.id}" data-paper-choice="true" value="${option.value}" ${answers[question.id] === option.value ? 'checked' : ''}>
        <span><strong>Option ${option.value}</strong> · ${esc(option.prompt)}</span>
      </label>`).join('')}</div>
      ${answerInputs(answerFields(question))}
    </article>`;
  }
  const points = question.fields.reduce((sum, field) => sum + field.marks, 0);
  return `<article class="panel question" aria-labelledby="question-${number}">
    <div class="question-meta"><span>QUESTION ${String(number).padStart(2, '0')} · ${esc(question.difficulty)}</span><span>${points} ${points === 1 ? 'mark' : 'marks'}</span></div>
    <h2 id="question-${number}">${esc(question.prompt)}</h2>
    ${question.options ? answerChoices(question.options, question.fields[0].id, number) : answerInputs(question.fields)}
  </article>`;
}

function updateProgress() {
  const questions = view.chapters.flatMap(chapter => chapter.questions);
  const complete = questions.filter(question => stateFor(question) === 'answered').length;
  const partial = questions.filter(question => stateFor(question) === 'partial').length;
  status(`${complete} of ${questions.length} answered${partial ? ` · ${partial} partial` : ''}`, 'progress');
}

async function flush() {
  clearTimeout(saveTimer);
  if (saving) {
    await saving;
    return Object.keys(pending).length && view.state === 'active' ? flush() : undefined;
  }
  if (view.state !== 'active' || Object.keys(pending).length === 0) return;
  if (signInRequired) return;
  const batch = pending;
  pending = {};
  saving = api('answers', 'PUT', { attemptId: view.attemptId, values: batch }).then(next => {
    if (isFinished(next.state)) {
      pending = { ...batch, ...pending };
      openAttempt(next);
    }
  }).catch(error => {
    pending = { ...batch, ...pending };
    if (!showSignInIfRequired(error)) {
      if (error.status === 409) status(error.message, 'save-status');
      else {
        status('Save failed. Retrying…', 'save-status');
        if (view.state === 'active') saveTimer = setTimeout(() => flush().catch(() => {}), 1500);
      }
    }
    throw error;
  }).finally(() => { saving = null; });
  await saving;
  if (!Object.keys(pending).length) status('Answers saved', 'save-status');
}

function showSignInIfRequired(error) {
  if (error.status !== 401 && error.status !== 403) return false;
  signInRequired = true;
  clearTimeout(saveTimer);
  const form = document.getElementById('restore-sign-in');
  if (form) form.hidden = false;
  status('Sign in again to resume saving.', 'save-status');
  return true;
}

async function restoreSignIn(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const button = form.querySelector('button');
  button.disabled = true;
  status('', 'restore-status');
  try {
    const code = document.getElementById('restore-code').value.trim();
    const mobile = session.mobileSignInCountry ? { method: 'phone', country: session.mobileSignInCountry } : {};
    await api('login', 'POST', { role: 'student', code, ...mobile });
  } catch (error) {
    status(error.message, 'restore-status');
    button.disabled = false;
    return;
  }
  signInRequired = false;
  form.reset();
  form.hidden = true;
  button.disabled = false;
  status('', 'notice');
  status(Object.keys(pending).length ? 'Saving…' : 'Signed in again.', 'save-status');
  try {
    const current = await api('attempt');
    if (current.attemptId !== view.attemptId) {
      signInRequired = true;
      form.hidden = false;
      status('Sign in with the mobile number or access code you used to start this attempt.', 'restore-status');
      status('Your answers are still in this tab.', 'save-status');
    } else if (isFinished(current.state)) openAttempt(current);
    else await flush().catch(() => {});
  } catch (error) {
    if (!showSignInIfRequired(error)) status(error.message, 'save-status');
  }
}

async function submit() {
  if (uploads.size) {
    status('Wait until your photo finishes uploading before submitting.');
    return;
  }
  if (signInRequired) {
    document.getElementById('restore-code').focus();
    return;
  }
  if (!view.locationShared) {
    status('Share your approximate location before submitting.');
    document.getElementById('share-location')?.focus();
    return;
  }
  const confirmBlank = !view.chapters.some(chapter => chapter.questions.some(question => stateFor(question) !== 'unanswered'));
  const message = confirmBlank
    ? 'This tab shows no answers. If your answers are in another tab, cancel and return there. Submit a blank test anyway?'
    : 'Submit your test now? You will be able to review your answers after submission.';
  if (!window.confirm(message)) return;
  const button = document.getElementById('submit');
  disableAnswers(true);
  button.disabled = true;
  try {
    await flush();
    if (view.state === 'active') openAttempt(await api('submit', 'POST', { confirmBlank, attemptId: view.attemptId }));
  } catch (error) {
    if (showSignInIfRequired(error)) document.getElementById('restore-code').focus();
    else status(error.message || 'Your latest answers could not be saved yet. Please try submitting again.');
    if (performance.now() < deadline) { disableAnswers(false); button.disabled = false; }
  }
}

function disableAnswers(disabled) {
  main.querySelectorAll('[data-answer], [data-photo]').forEach(input => { input.disabled = disabled; });
}

function updateClock() {
  const seconds = Math.max(0, Math.ceil((deadline - performance.now()) / 1000));
  const time = document.getElementById('time');
  if (time) {
    const formatted = [Math.floor(seconds / 60), seconds % 60].map(value => String(value).padStart(2, '0')).join(':');
    if (time.textContent !== formatted) time.textContent = formatted;
    time.classList.toggle('urgent', seconds <= 300);
  }
  return seconds;
}

async function tick() {
  if (updateClock() > 0 || view.state !== 'active') return;
  clearInterval(clock);
  disableAnswers(true);
  document.getElementById('submit').disabled = true;
  status('Time is up. Retrieving your results…');
  try {
    const next = await api('attempt');
    if (next.attemptId !== view.attemptId) {
      status('A different attempt is open. Copy your answers from this tab before closing it.');
    } else if (isFinished(next.state)) openAttempt(next);
    else setTimeout(tick, 350);
  } catch (error) {
    if (showSignInIfRequired(error)) {
      status('Time is up. Sign in again to retrieve your results.');
    } else {
      status('Time is up. Reconnecting to retrieve your results…');
      setTimeout(tick, 2000);
    }
  }
}

async function examiner() {
  const requestId = ++examinerRequest;
  try {
    const params = new URLSearchParams();
    if (selectedExaminerStudent) params.set('student', selectedExaminerStudent);
    if (selectedExaminerAttempt) params.set('attempt', selectedExaminerAttempt);
    const data = await api('examiner?' + params);
    if (requestId !== examinerRequest) return;
    clearTimeout(refresh);
    if (data.report) return renderReport(data.report, data);
    const closed = data.state === 'closed';
    const title = closed ? 'Attempt closed without submission' : data.state === 'active' ? 'Test in progress' : 'Awaiting the student’s attempt';
    if (!document.getElementById('exam-attempts') || main.dataset.examinerState !== data.state) {
      main.dataset.examinerState = data.state;
      show(`<section class="panel start"><p class="eyebrow">EXAMINER DASHBOARD</p><h1>${title}</h1>
        <p>${closed ? 'Time expired before location was shared.' : 'The report will appear here automatically when the test is submitted or time expires.'}</p>
        <p id="notice" class="notice" role="status"></p></section><div id="exam-students"></div><div id="exam-attempts"></div><div id="exam-access"></div>`);
    }
    const students = document.getElementById('exam-students');
    const studentKey = JSON.stringify([data.selectedStudentId, data.students]);
    if (students.dataset.key !== studentKey) {
      students.dataset.key = studentKey;
      students.innerHTML = studentPicker(data);
      bindStudentPicker();
    }
    const attempts = document.getElementById('exam-attempts');
    const attemptKey = JSON.stringify([data.selectedStudentId, data.history]);
    if (attempts.dataset.key !== attemptKey) {
      attempts.dataset.key = attemptKey;
      attempts.innerHTML = attemptPicker(data.history);
      bindAttemptPicker();
    }
    document.getElementById('exam-access').innerHTML = accessCard(data.access, data.identity);
    status('');
    refresh = setTimeout(examiner, 4000);
  } catch (error) {
    if (requestId !== examinerRequest) return;
    main.dataset.examinerState = '';
    show(`<section class="panel start"><h1>Examiner dashboard</h1><p role="status">${esc(error.message)}</p></section>`);
    refresh = setTimeout(examiner, 4000);
  }
}

const submittedTime = new Intl.DateTimeFormat('en-PK', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Karachi'
});

function studentPicker(data) {
  if (!data.students.length) return '';
  const studentLabel = student => student.email ?? (student.phoneLast4
    ? `Mobile ending ${student.phoneLast4} (${student.country})` : 'Previous single-student records');
  return `<label class="panel attempt-picker">Student
    <select id="examiner-student">
      ${data.students.map(student => `<option value="${esc(student.id)}" ${data.selectedStudentId === student.id ? 'selected' : ''}>${esc(studentLabel(student))}</option>`).join('')}
    </select>
  </label>`;
}

function bindStudentPicker() {
  const picker = document.getElementById('examiner-student');
  if (!picker) return;
  picker.onchange = () => {
    clearTimeout(refresh);
    selectedExaminerStudent = picker.value;
    selectedExaminerAttempt = '';
    examiner();
  };
}

function attemptPicker(history) {
  if (!history?.length) return '';
  return `<label class="panel attempt-picker">Attempt
    <select id="examiner-attempt">
      <option value="">Current attempt</option>
      ${[...history].reverse().map(entry => `<option value="${entry.number}" ${selectedExaminerAttempt === String(entry.number) ? 'selected' : ''}>Attempt ${entry.number} · ${esc(submittedTime.format(new Date(entry.endedAt)))}</option>`).join('')}
    </select>
  </label>`;
}

function bindAttemptPicker() {
  const picker = document.getElementById('examiner-attempt');
  if (picker) picker.onchange = () => {
    clearTimeout(refresh);
    selectedExaminerAttempt = picker.value;
    examiner();
  };
}

function accessCard(access, identity) {
  const timestamp = at => esc(submittedTime.format(new Date(at))) + ' PKT';
  const connection = entry => entry ? `<code>${esc(entry.ip)}</code><small>${timestamp(entry.at)}</small>` : 'Unavailable';
  const location = access?.location;
  return `<section class="panel access-card">
    <h2>Student access</h2>
    ${identity ? `<dl class="access-details identity-details">
      <div><dt>Student name</dt><dd>${esc(identity.studentName)}</dd></div>
      <div><dt>Father’s or guardian’s name</dt><dd>${esc(identity.guardianName)}</dd></div>
    </dl>` : ''}
    ${access ? `<dl class="access-details">
      <div><dt>First recorded IP</dt><dd>${connection(access.first)}</dd></div>
      <div><dt>Most recent recorded IP</dt><dd>${connection(access.last)}</dd></div>
      <div><dt>Last shared location</dt><dd>${location
        ? `${esc(location.latitude.toFixed(2))}°, ${esc(location.longitude.toFixed(2))}°<small>Estimated radius ${esc(location.radiusKm)} km · ${timestamp(location.at)}</small>`
        : 'Location not shared'}</dd></div>
    </dl>` : '<p>No student access recorded yet.</p>'}
  </section>`;
}

function unconfirmedCopy() {
  if (!unconfirmedAnswers) return '';
  return `<details class="panel question unconfirmed-answers">
    <summary>Copy answers that were still waiting to be saved</summary>
    <p>These entries are from this tab. You can keep a copy for the examiner.</p>
    <textarea aria-label="Unconfirmed answers from this tab" rows="6" readonly>${esc(unconfirmedAnswers)}</textarea>
  </details>`;
}

function studentHistory() {
  if (!view?.history?.length) return '';
  return `<label class="panel attempt-picker">Review a previous written attempt
    <select id="student-attempt-history"><option value="">Current result</option>
      ${view.history.map(item => `<option value="${esc(item.id)}" ${selectedWrittenReview === item.id ? 'selected' : ''}>Attempt ${item.number} · ${esc(item.title)}</option>`).join('')}
    </select></label>`;
}

async function refreshStudentResult(selection = '') {
  try {
    const next = await api('attempt' + (selection ? '?review=' + encodeURIComponent(selection) : ''));
    selectedWrittenReview = selection;
    if (next.previousReport) { view = next; renderReport(next.previousReport); }
    else openAttempt(next);
  } catch (error) { status(error.message, 'review-status'); }
}

function bindStudentHistory() {
  const select = document.getElementById('student-attempt-history');
  if (select) select.onchange = () => refreshStudentResult(select.value);
}

function writtenReviewQuestion(question, report, examinerData) {
  const examiner = Boolean(examinerData);
  const responded = Boolean(question.given || question.photo);
  const image = question.photo ? photoUrl(question.id, report.id, examinerData?.selectedStudentId) : '';
  return `<article class="panel question written-review">
    <div class="question-meta"><span>${esc(question.difficulty)}</span><span>${question.earned ?? 'Pending'} / ${question.marks}</span></div>
    <h3>${esc(question.label)}</h3>
    <p class="written-text" dir="auto">${esc(question.prompt)}</p>
    ${!examiner && labels[question.status] ? `<span class="badge ${question.status}">${labels[question.status]}</span>` : ''}
    ${question.given ? `<p class="written-text response-text${question.kind === 'python' ? ' code-answer' : ''}">${esc(question.given)}</p>` : ''}
    ${image ? `<a href="${esc(image)}" target="_blank" rel="noopener"><img class="answer-photo" src="${esc(image)}" alt="Handwritten response for ${esc(question.label)}" loading="lazy"></a>` : ''}
    ${!responded ? '<p>No response submitted.</p>' : ''}
    ${!examiner && question.studyTip ? `<p class="written-text"><strong>What to improve</strong><br>${esc(question.studyTip)}</p>` : ''}
    ${question.guide ? `<details class="marking-guide" ${!examiner && (report.assessment.reviewOnSubmit || pythonPracticeIds.has(report.assessment.id)) ? 'open' : ''}><summary>Answer and marking guide</summary><p dir="auto" class="written-text${question.kind === 'python' ? ' code-answer' : ''}">${esc(question.guide)}</p><p lang="ur" dir="rtl">${esc(question.ur)}</p></details>` : ''}
    ${examiner && responded && !question.autoMarked ? `<fieldset class="written-mark" data-mark="${esc(question.id)}">
      <legend>Mark ${esc(question.label)}</legend>
      <label>Marks out of ${question.marks}<input name="points" type="number" min="0" max="${question.marks}" step="1" value="${question.earned ?? ''}" required></label>
      <label>Outcome if marks were deducted
        <select name="outcome">
          <option value="wrong">Incorrect</option>
          <option value="incomplete" ${question.status === 'incomplete' ? 'selected' : ''}>Incomplete</option>
        </select>
      </label>
      <label>Feedback<textarea name="feedback" rows="3" maxlength="1500" placeholder="Explain which steps were wrong or missing and how to fix them.">${esc(question.feedback)}</textarea></label>
    </fieldset>` : ''}
    ${!examiner && question.feedback ? `<div class="response-text"><strong>Examiner feedback</strong><p class="written-text">${esc(question.feedback)}</p></div>` : ''}
  </article>`;
}

function renderWrittenReport(report, examinerData) {
  const examiner = Boolean(examinerData);
  const practiceId = pythonPracticeIds.has(report.assessment.id) ? report.assessment.id : pythonPracticeId;
  const pythonPractice = !examiner && report.assessment.subject === 'computer-science' && session.assessments.find(paper => paper.id === practiceId);
  const canMark = examiner && report.chapters.some(chapter => chapter.questions.some(question => !question.autoMarked && (question.given || question.photo)));
  const questions = report.chapters.map(chapter => `<section class="review-chapter"><div class="chapter-heading"><h2>${esc(chapter.title)}</h2></div>
    ${chapter.context ? `<div class="panel question written-text">${esc(chapter.context)}</div>` : ''}
    ${chapter.questions.map(question => writtenReviewQuestion(question, report, examinerData)).join('')}</section>`).join('');
  show(`<section class="report-head"><div><p class="eyebrow">${examiner ? 'EXAMINER DASHBOARD' : 'TEST COMPLETE'}</p>
    <h1>${esc(report.assessment.title)}</h1><p>Attempt ${report.number} · ${submittedTime.format(new Date(report.submittedAt))} PKT</p></div>
    <div class="score">${report.awaitingMarks ? '<span>Awaiting examiner marks</span>' : `<strong>${report.score}<span> / ${report.totalMarks}</span></strong>`}</div></section>
    ${examiner ? studentPicker(examinerData) + attemptPicker(examinerData.history) + accessCard(examinerData.access, examinerData.identity) : studentHistory()}
    ${!examiner ? '<button class="secondary" type="button" id="refresh-written">Refresh result</button>' : ''}
    <p class="notice" id="review-status" role="status"></p>
    ${canMark ? `<form id="written-marking">${questions}<p>For any deduction, explain the error or omitted step and how to correct it.</p>
      <button class="primary" type="submit">Save marks and feedback</button><p class="notice" id="marking-status" role="status"></p></form>` : questions}
    ${!examiner && !selectedWrittenReview && !session.legacyStudent ? `<details class="panel question retry-test"><summary>${pythonPractice ? 'Practise Python again' : 'Take another test'}</summary>${pythonPractice ? '<p>Try fresh inputs and predict the output before you run your code.</p>' : ''}${identityForm(pythonPractice ? 'Start Python practice' : 'Start new attempt')}</details>` : ''}`);
  if (examiner) { bindStudentPicker(); bindAttemptPicker(); }
  else {
    bindStudentHistory();
    document.getElementById('refresh-written').onclick = () => refreshStudentResult(selectedWrittenReview);
    if (document.getElementById('student-identity')) bindIdentityForm('retry', pythonPractice);
  }
  if (canMark) document.getElementById('written-marking').onsubmit = async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const button = form.querySelector('button[type=submit]');
    button.disabled = true;
    try {
      const grades = Object.fromEntries([...form.querySelectorAll('[data-mark]')].map(fieldset => [fieldset.dataset.mark, {
        points: Number(fieldset.querySelector('[name=points]').value),
        feedback: fieldset.querySelector('[name=feedback]').value,
        outcome: fieldset.querySelector('[name=outcome]').value
      }]));
      const result = await api('written-marks', 'POST', { studentId: examinerData.selectedStudentId, attemptId: report.id, grades });
      renderWrittenReport(result.report, examinerData);
      status('Marks and feedback saved.', 'review-status');
    } catch (error) { status(error.message, 'marking-status'); button.disabled = false; }
  };
}

function renderReport(report, examinerData = null, focus = true) {
  if (report.assessment?.grading === 'examiner') return renderWrittenReport(report, examinerData);
  const examinerRole = session.role === 'examiner';
  const percentage = Math.round(report.score / report.totalMarks * 100);
  const submission = report.reason === 'time_expired' ? 'Time expired' : 'Submitted by student';
  show(`
    <section class="report-head">
      <div>
        <p class="eyebrow">${examinerRole ? 'EXAMINER DASHBOARD' : 'TEST COMPLETE'}</p>
        <h1>${report.assessment ? esc(report.assessment.title) : 'Mathematics test results'}</h1>
        ${report.assessment ? `<p>Paper date · ${paperDate(report.assessment.date)}</p>` : ''}
        <p>Attempt ${report.number} · ${submission} · ${submittedTime.format(new Date(report.submittedAt))} PKT</p>
      </div>
      <div class="score"><strong>${report.score}<span> / ${report.totalMarks}</span></strong><span>${percentage}% overall</span></div>
    </section>
    <section class="outcomes" aria-label="Question outcomes">
      ${Object.entries(labels).map(([key, label]) => `<div class="panel outcome"><span class="badge ${key}">${label}</span><strong>${report[key]}</strong></div>`).join('')}
    </section>
    ${examinerRole ? studentPicker(examinerData) + attemptPicker(examinerData.history) + accessCard(examinerData.access, examinerData.identity) : ''}
    ${!examinerRole ? unconfirmedCopy() + studentHistory() : ''}
    <p class="notice" id="review-status" role="status"></p>
    ${!examinerRole ? `<details class="panel question retry-test">
      <summary>Take another test</summary>
      ${session.legacyStudent ? legacyRegistration() : identityForm('Start new attempt')}
    </details>` : ''}
    <div class="review-head">
      <div><h2>Answer review</h2><p>A question is incomplete if any part is blank. Each part keeps its own marks.</p></div>
      <label>Show questions <select id="filter">
        ${[['all', 'All questions'], ...Object.entries(labels)].map(([value, label]) => `<option value="${value}" ${reportFilter === value ? 'selected' : ''}>${label}</option>`).join('')}
      </select></label>
    </div>
    ${report.chapters.map((chapter, i) => {
      const visible = chapter.questions.filter(question => reportFilter === 'all' || question.status === reportFilter);
      const earned = chapter.questions.reduce((sum, question) => sum + question.earned, 0);
      const marks = chapter.questions.reduce((sum, question) => sum + question.marks, 0);
      return `<section class="review-chapter">
        <div class="chapter-heading"><h3>${report.assessment ? '' : `<small>UNIT ${units[i]}</small>`}${esc(chapter.title)}</h3><strong>${earned} / ${marks}</strong></div>
        ${visible.length ? visible.map(question => reviewQuestion(question, examinerRole)).join('') : '<p class="empty">No questions match this filter in this chapter.</p>'}
      </section>`;
    }).join('')}`);
  const filter = document.getElementById('filter');
  filter.onchange = () => {
    reportFilter = filter.value;
    renderReport(report, examinerData, false);
    document.getElementById('filter').focus({ preventScroll: true });
  };
  if (examinerRole) {
    bindStudentPicker();
    bindAttemptPicker();
  } else {
    bindStudentHistory();
    if (session.legacyStudent) bindRegistrationButton();
    else bindIdentityForm('retry');
  }
}

function reviewQuestion(question, examinerRole) {
  return `<details class="panel review-question">
    <summary><span class="question-number">${esc(question.label ?? 'Q' + question.number)}</span><span class="review-prompt">${esc(question.prompt)}</span>
      <span class="badge ${question.status}">${labels[question.status]}</span><strong>${question.earned}/${question.marks}</strong>
    </summary>
    ${question.choice ? `<p class="review-options">Answered option ${esc(question.choice)}</p>` : ''}
    ${question.options ? `<p class="review-options">Options · ${question.options.map(esc).join(' · ')}</p>` : ''}
    ${question.parts.map(part => {
      const feedback = {
        correct: ['This answer earns full marks for the part.', 'اس حصے کے پورے نمبر ملے۔'],
        wrong: ['The entered value differs from the worked answer.', 'درج کیا گیا جواب حل سے مختلف ہے۔'],
        incomplete: ['No answer was entered for this part. Use the steps below to complete it.', 'اس حصے کا جواب درج نہیں ہوا۔ اسے مکمل کرنے کے لیے نیچے دیا گیا حل دیکھیں۔']
      }[part.status];
      return `<div class="review-part">
        <div class="part-head"><h4>${esc(part.label)}</h4><span class="badge ${part.status}">${labels[part.status]} · <span lang="ur">${scores[part.status]}</span></span><strong>${part.earned}/${part.marks}</strong></div>
        <dl class="given"><div><dt>${examinerRole ? 'Student answer' : 'Your answer'}</dt><dd>${part.given ? esc(part.given) : 'Blank'}</dd></div>
          <div><dt>Correct answer</dt><dd>${esc(part.expected)}</dd></div></dl>
        <div class="explanations">
          <div><strong>English</strong><p>${feedback[0]} ${esc(part.status !== 'correct' ? part.fixEn ?? part.en : part.en)}</p></div>
          <div lang="ur" dir="rtl"><strong>اردو</strong><p>${feedback[1]} ${esc(part.status !== 'correct' ? part.fixUr ?? part.ur : part.ur)}</p></div>
        </div>
      </div>`;
    }).join('')}
    ${question.solutions?.map(solution => `<div class="review-part"><h4>Worked solution · Option ${esc(solution.value)}</h4>
      <p>${esc(solution.prompt)}</p><div class="explanations"><div lang="en"><p>${esc(solution.en)}</p></div>
      <div lang="ur" dir="rtl"><p>${esc(solution.ur)}</p></div></div></div>`).join('') ?? ''}
  </details>`;
}

boot().catch(error => show(`<section class="panel start"><h1>Unable to load the test</h1><p>${esc(error.message)}</p></section>`));

document.addEventListener('visibilitychange', () => {
  if (document.hidden && view?.state === 'active') flush().catch(() => {});
});

window.addEventListener('beforeunload', event => {
  if (view?.state === 'active' && (saving || uploads.size || Object.keys(pending).length)) event.preventDefault();
});
