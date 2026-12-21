const questions = [
  {
    title: 'Identify a proposition',
    prompt: 'Which sentence is a proposition?',
    options: ['Close the window.', 'Is 17 prime?', '17 is a prime number.', 'x + 2 = 7, with x unspecified.'],
    correct: 2,
    explanation: 'A proposition is a declarative sentence with a definite truth value. “17 is a prime number” is true. Commands and questions have no truth value, and the last expression depends on the value of x.'
  },
  {
    title: 'Evaluate connectives',
    prompt: 'If p is false and q is true, what is the truth value of ¬p ∧ q?',
    options: ['True', 'False', 'It depends on another variable', 'The expression has no truth value'],
    correct: 0,
    explanation: 'Since p is false, ¬p is true. Both operands of the conjunction are true, so ¬p ∧ q is true.'
  },
  {
    title: 'Read a truth-table column',
    prompt: 'List the truth values of p → q in row order (T,T), (T,F), (F,T), (F,F).',
    options: ['T, F, F, T', 'F, T, T, F', 'T, T, F, F', 'T, F, T, T'],
    correct: 3,
    explanation: 'An implication is false only when its antecedent is true and its consequent is false. That happens in the second row. A false antecedent does not violate the implication.'
  },
  {
    title: 'Apply De Morgan’s law',
    prompt: 'Which expression is equivalent to ¬(p ∨ q)?',
    options: ['¬p ∨ ¬q', '¬p ∧ ¬q', 'p ∧ q', 'p → q'],
    correct: 1,
    explanation: 'The disjunction p ∨ q is false only when both p and q are false. Its negation is therefore true exactly when both ¬p and ¬q are true.'
  },
  {
    title: 'Identify the contrapositive',
    prompt: 'What is the contrapositive of “If the server is running, then the status light is on”?',
    options: [
      'If the light is on, then the server is running.',
      'If the server is not running, then the light is off.',
      'If the light is off, then the server is not running.',
      'The server is running and the light is off.'
    ],
    correct: 2,
    explanation: 'The contrapositive of p → q is ¬q → ¬p. Reverse the two parts and negate both. The first option is the converse, the second is the inverse, and the fourth describes the one case that falsifies the original.'
  },
  {
    title: 'Use the biconditional',
    prompt: 'When is ¬(p ↔ q) true?',
    options: ['Whenever p and q have different truth values', 'Only when both are true', 'Only when both are false', 'Whenever p and q have the same truth value'],
    correct: 0,
    explanation: 'The biconditional p ↔ q is true exactly when the two truth values agree. Negating it gives exclusive OR, which is true when exactly one operand is true.'
  },
  {
    title: 'Use a valid inference',
    prompt: 'The premises are p → q and ¬q. What follows by modus tollens?',
    options: ['p', 'q', 'p ↔ q', '¬p'],
    correct: 3,
    explanation: 'If p were true, q would have to be true by the first premise. Since the second premise says q is false, p must be false. This is modus tollens.'
  },
  {
    title: 'Find a counterexample',
    prompt: 'Consider p → q and q, therefore p. Which assignment proves that the argument is invalid?',
    options: ['p = T, q = T', 'p = F, q = T', 'p = T, q = F', 'p = F, q = F'],
    correct: 1,
    explanation: 'At p = F and q = T, p → q is true and q is true, while the conclusion p is false. A single row with all premises true and the conclusion false disproves validity. This error is affirming the consequent.'
  },
  {
    title: 'Prove a logical equivalence',
    prompt: 'Using laws of logic, simplify ¬(p → q) ∨ (p ∧ q). Name the laws you use and show each transformation.',
    explanation: 'Replace the implication with ¬p ∨ q.\n¬(¬p ∨ q) ∨ (p ∧ q)\n≡ (p ∧ ¬q) ∨ (p ∧ q)  [De Morgan and double negation]\n≡ p ∧ (¬q ∨ q)  [distributive law]\n≡ p ∧ T  [excluded middle]\n≡ p  [identity law]\n\nSelf-check: Show the implication replacement, preserve the negation when applying De Morgan’s law, and justify the step that makes the bracket always true.'
  },
  {
    title: 'Justify a multi-step argument',
    prompt: 'Determine whether this argument is valid: p ∨ s, p → q, s → q, and q → r, therefore r. Give a proof by cases or an assignment that disproves validity. Then test whether the argument is still valid if s → q is removed.',
    explanation: 'With all four premises the argument is valid. If p is true, p → q gives q. If s is true, s → q gives q. The first premise guarantees at least one case, so q follows. Then q → r gives r by modus ponens.\n\nWithout s → q it is invalid. Take p = F, s = T, q = F, r = F. The remaining premises p ∨ s, p → q and q → r are all true, but r is false.\n\nSelf-check: Account for both cases in the proof. For the reduced argument verify each remaining premise and the false conclusion.'
  }
];

const groups = [
  { title: 'Easy · Statements and connectives', start: 0, end: 2 },
  { title: 'Moderate · Truth tables and equivalence', start: 2, end: 6 },
  { title: 'Challenging · Rules of inference', start: 6, end: 8 },
  { title: 'Hardest · Written reasoning', start: 8, end: 10 }
];
const form = document.querySelector('#logic-test');
const review = document.querySelector('#logic-review');
const score = document.querySelector('#logic-score');
const solutions = document.querySelector('#logic-solutions');

function add(parent, tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

for (const group of groups) {
  const section = add(document.querySelector('#logic-questions'), 'section', undefined, 'questions');
  add(section, 'h2', group.title);
  for (let index = group.start; index < group.end; index++) {
    const question = questions[index];
    const number = index + 1;
    const card = add(section, 'article', undefined, 'panel question');
    const heading = add(card, 'h3', number + '. ' + question.title);
    heading.id = 'logic-question-' + number;
    add(card, 'p', question.prompt);
    if (question.options) {
      const options = add(card, 'div', undefined, 'options');
      options.setAttribute('role', 'radiogroup');
      options.setAttribute('aria-labelledby', heading.id);
      question.options.forEach((option, choice) => {
        const label = add(options, 'label', undefined, 'option');
        const input = add(label, 'input');
        input.type = 'radio';
        input.name = 'question-' + number;
        input.value = String(choice);
        add(label, 'span', option);
      });
    } else {
      const field = add(card, 'textarea');
      field.name = 'question-' + number;
      field.rows = 5;
      field.maxLength = 4000;
      field.setAttribute('aria-labelledby', heading.id);
    }
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const responses = new FormData(form);
  let correct = 0;
  let objectiveCount = 0;
  solutions.replaceChildren();
  questions.forEach((question, index) => {
    const number = index + 1;
    const response = responses.get('question-' + number);
    const card = add(solutions, 'article', undefined, 'panel question written-review');
    add(card, 'h3', number + '. ' + question.title);
    if (question.options) {
      objectiveCount++;
      const answered = response !== null;
      const isCorrect = answered && Number(response) === question.correct;
      if (isCorrect) correct++;
      const state = isCorrect ? 'correct' : answered ? 'wrong' : 'incomplete';
      add(card, 'span', isCorrect ? 'Correct' : answered ? 'Incorrect' : 'Unanswered', 'badge ' + state);
      add(card, 'p', 'Your answer: ' + (answered ? question.options[Number(response)] : 'No answer selected'));
      add(card, 'p', 'Correct answer: ' + question.options[question.correct]);
    } else {
      add(card, 'p', response?.trim() || 'No written answer entered.', 'written-text response-text');
    }
    add(card, 'p', question.explanation, 'written-text');
  });
  score.textContent = correct + ' of ' + objectiveCount + ' multiple-choice answers correct.';
  form.hidden = true;
  review.hidden = false;
  document.querySelector('#logic-review-title').focus();
});

document.querySelector('#logic-retry').addEventListener('click', () => {
  form.reset();
  review.hidden = true;
  form.hidden = false;
  form.querySelector('input').focus();
});
