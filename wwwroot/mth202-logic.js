const objective = [
  ["Propositions","Which is a proposition?",["Open the door.","Is 17 prime?","17 is prime.","x + 2 = 7 with x unspecified."],2,"A proposition has a definite truth value. The third option is a true declarative statement."],
  ["Truth tables","In row order TT, TF, FT, FF, what is the column for p → q?",["T, F, F, T","F, T, T, F","T, F, T, T","T, T, F, F"],2,"An implication is false only when p is true and q is false."],
  ["Laws of logic","Which expression equals ¬(p ∨ q)?",["¬p ∧ ¬q","¬p ∨ ¬q","p ∧ q","p → q"],0,"By De Morgan’s law a negated disjunction is the conjunction of the two negations."],
  ["Biconditional","When is p ↔ q true?",["Only when p is true","Exactly when p and q differ","Only when q is true","Exactly when p and q agree"],3,"Both implications must hold. That occurs in the TT and FF rows."],
  ["Arguments","From p → q and ¬q, what follows by modus tollens?",["p","¬p","q","¬p ∧ q"],1,"If p held, q would hold. Since q is false, p must be false."],
  ["Switch circuits","Switches p and q are in parallel, and that pair is in series with r. Which formula describes when current flows?",["(p ∨ q) ∧ r","(p ∧ q) ∨ r","p ∨ q ∨ r","p ∧ q ∧ r"],0,"Parallel requires at least one closed switch. The series switch r must also be closed."],
  ["Set theory","How many elements does the power set of {a, b, c} have?",["3","6","8","9"],2,"Each of three elements may be included or excluded independently, giving 2³ = 8 subsets."],
  ["Venn diagrams","If A = {1, 2, 4} and B = {2, 3, 4}, what is A − B?",["{2, 4}","{3}","{1, 3}","{1}"],3,"Only 1 belongs to A and does not belong to B."],
  ["Set identities","Which set equals A ∩ (A ∪ B)?",["A ∪ B","A","B","A ∩ B"],1,"Every member of A is in A ∪ B. Intersecting with A keeps exactly A."],
  ["Venn applications","In a class of 40, 23 study French, 18 study German and 9 study both. How many study neither?",["8","9","14","17"],0,"The union is 23 + 18 − 9 = 32. Subtracting from 40 gives 8."],
  ["Relations","If A has 3 elements and B has 2, how many ordered pairs are in A × B?",["2","3","5","6"],3,"Each of 3 first coordinates pairs with 2 second coordinates, giving 3 × 2 = 6."],
  ["Types of relations","On the integers, aRb means a − b is even. Which description is correct?",["Reflexive only","Symmetric only","Equivalence relation","Neither reflexive nor transitive"],2,"Differences with oneself are zero, negating an even number preserves evenness, and sums of even differences are even."],
  ["Relation matrices","In the matrix of R on {1, 2}, what does the entry 1 in row 2, column 1 mean?",["(1, 2) belongs to R","(2, 1) belongs to R","(2, 2) belongs to R","1 and 2 are unrelated"],1,"The row is the first coordinate and the column is the second."],
  ["Inverse of a relation","What is the inverse of R = {(1, a), (2, a), (2, b)}?",["{(a, 1), (a, 2), (b, 2)}","{(a, 2), (b, 1)}","{(1, a), (2, a), (2, b)}","{(a, 1), (b, 2)}"],0,"Reverse each ordered pair, retaining every pair, including the two pairs whose first coordinate becomes a."],
  ["Functions","Which relation from {1, 2} to {a, b} is a function?",["{(1,a), (1,b)}","{(2,a)}","{(1,a), (2,b), (2,a)}","{(1,a), (2,a)}"],3,"Each domain element must have exactly one output. Different inputs may share an output."],
  ["Types of functions","How is f: ℝ → ℝ given by f(x) = x² classified?",["Injective only","Surjective only","Neither injective nor surjective","Bijective"],2,"Inputs 1 and −1 share image 1, so f is not injective. No negative real number is an output, so it is not surjective."],
  ["Inverse functions","If f: ℝ → ℝ is f(x) = 2x − 3, what is f⁻¹(x)?",["(x + 3)/2","2x + 3","(x − 3)/2","1/(2x − 3)"],0,"Solve y = 2x − 3 for x, obtaining x = (y + 3)/2."],
  ["Composition","If f(x) = x + 2 and g(x) = 3x, what is (g ∘ f)(4)?",["14","18","20","24"],1,"Apply f first, so f(4) = 6, then g(6) = 18."],
  ["Sequences","For the arithmetic sequence 4, 7, 10, … with a₁ = 4, what is a₈?",["21","24","28","25"],3,"There are seven increments of 3 after the first term. a₈ = 4 + 7 × 3 = 25."],
  ["Series","What is the sum of the first five terms of 3, 6, 12, …?",["90","96","93","45"],2,"3 + 6 + 12 + 24 + 48 = 93. The finite geometric sum gives 3(2⁵ − 1) = 93."],
  ["Recursion I","If a₀ = 2 and aₙ = 2aₙ₋₁ + 1, what is a₃?",["17","23","11","31"],1,"Apply the rule in order: a₁ = 5, a₂ = 11, and a₃ = 23."],
  ["Recursion II","If F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂, what is F₆?",["8","5","13","21"],0,"The sequence from F₀ is 0, 1, 1, 2, 3, 5, 8."],
  ["Argument counterexamples","Which row disproves p → q, q, therefore p?",["p=T, q=T","p=T, q=F","p=F, q=F","p=F, q=T"],3,"At p=F and q=T, the implication and q are true, but the conclusion p is false."],
  ["Three-set counting","Given |A|=18, |B|=16, |C|=14, pairwise intersections 6, 5 and 4, and triple intersection 2, what is |A ∪ B ∪ C|?",["31","33","35","39"],2,"Add the three totals, subtract the three pairwise intersections, then add the triple intersection back: 48 − 15 + 2 = 35."],
  ["Transitivity","On {1, 2, 3}, R contains only (1,2) and (2,3). Which single pair must be added to make R transitive?",["(1,3)","(3,1)","(2,2)","(3,3)"],0,"The pairs (1,2) and (2,3) form a two-step chain, so transitivity requires (1,3). That addition creates no new two-step chain."],
  ["Inverse composition","If f(x)=x+4 and g(x)=3x, what is (g ∘ f)⁻¹(18)?",["6","2","10","14"],1,"Undo g first: 18/3 = 6. Then undo f: 6 − 4 = 2."],
  ["Recursive sequences","Given a₀ = 2 and aₙ = aₙ₋₁ + 2n for n ≥ 1, which gives aₙ?",["2n + 2","n² + 2","n(n−1)+2","n(n+1)+2"],3,"Unroll the recurrence: aₙ = 2 + 2(1 + 2 + … + n) = 2 + n(n+1)."]
];

const subjective = [
  [3,"Logical equivalence","Simplify ¬(p → q) ∨ (p ∧ q). Name the laws you use.","Replace p → q by ¬p ∨ q (1 mark). De Morgan’s law and double negation give (p ∧ ¬q) ∨ (p ∧ q) (1 mark). Factor p to get p ∧ (¬q ∨ q) = p ∧ T = p (1 mark)."],
  [3,"Venn diagram","Of 50 students, 28 study sets, 24 study functions, and 13 study both. Find the numbers who study exactly one topic and neither topic. Show your working.","Only sets = 28 − 13 = 15 and only functions = 24 − 13 = 11 (1 mark). Exactly one = 26 (1 mark). The union is 28 + 24 − 13 = 39, so neither = 50 − 39 = 11 (1 mark)."],
  [3,"Inverse and composition","Let f(x)=2x+1 and g(x)=x−4 on ℝ. Find f ∘ g and its inverse. Verify the inverse by composing it with f ∘ g in one order.","(f ∘ g)(x)=2(x−4)+1=2x−7 (1 mark). Its inverse is (x+7)/2 (1 mark). Evaluating the original at the inverse gives 2((x+7)/2)−7=x (1 mark)."],
  [5,"Argument validity","Determine whether p ∨ s, p → q, s → q, and q → r entail r. Then test whether the argument stays valid if s → q is removed.","With all premises, p ∨ s guarantees at least one case (1 mark). Either case gives q using its implication (1 mark). Then q → r gives r (1 mark). Without s → q, take p=F, s=T, q=F, r=F (1 mark). All remaining premises are true but r is false, proving invalidity (1 mark)."],
  [5,"Equivalence relations","On A={0,1,2,3}, let aRb mean that a−b is even. Prove R is an equivalence relation and give its classes and relation matrix in the stated order.","Reflexive since a−a=0 (1 mark); symmetric because the negative of an even difference is even (1 mark); transitive because even differences add (1 mark). Classes are {0,2} and {1,3} (1 mark). Matrix rows are [1,0,1,0], [0,1,0,1], [1,0,1,0], [0,1,0,1] (1 mark)."],
  [5,"Recursion and finite series","Let a₀=1 and aₙ=2aₙ₋₁+3 for n≥1. Calculate a₁ and a₂, find a closed form by shifting the recurrence, and use it to calculate a₀+a₁+…+a₄.","a₁=5 and a₂=13 (1 mark). Add 3 to get aₙ+3=2(aₙ₋₁+3) (1 mark); a₀+3=4, hence aₙ=4·2ⁿ−3 (1 mark). The geometric sum from n=0 to 4 is 31 (1 mark). The required sum is 4×31−3×5=109 (1 mark)."]
];

const objectiveLimit = 22;
const attemptsPerCategory = 2;
const testDuration = 60 * 60 * 1000;
const form = document.querySelector('#logic-test');
const intro = document.querySelector('#midterm-intro');
const start = document.querySelector('#midterm-start');
const timer = document.querySelector('#midterm-timer');
const review = document.querySelector('#logic-review');
const solutions = document.querySelector('#logic-solutions');
const objectiveList = document.querySelector('#objective-questions');
const subjectiveList = document.querySelector('#subjective-questions');
let deadline;
let clock;

function add(parent, tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

objective.forEach(([topic, prompt, options], index) => {
  const number = index + 1;
  const card = add(objectiveList, 'article', undefined, 'panel question');
  const heading = add(card, 'h3', number + '. ' + topic);
  heading.id = 'objective-' + number;
  add(card, 'p', prompt);
  const choices = add(card, 'div', undefined, 'options');
  choices.setAttribute('role', 'radiogroup');
  choices.setAttribute('aria-labelledby', heading.id);
  options.forEach((option, choice) => {
    const label = add(choices, 'label', undefined, 'option');
    const input = add(label, 'input');
    input.type = 'radio';
    input.name = 'objective-' + index;
    input.value = String(choice);
    add(label, 'span', option);
  });
});

for (const marks of [3, 5]) {
  const category = add(subjectiveList, 'section', undefined, 'questions');
  add(category, 'h3', marks + ' marks per question');
  const status = add(category, 'p', '', 'save-status');
  status.setAttribute('role', 'status');
  const choices = subjective.filter(question => question[0] === marks).map((question, index) => {
    const [, topic, prompt] = question;
    const card = add(category, 'article', undefined, 'panel question');
    const name = 'written-' + marks + '-' + index;
    const heading = add(card, 'h4', (index + 1) + '. ' + topic);
    heading.id = name;
    add(card, 'p', prompt);
    const label = add(card, 'label');
    const choice = add(label, 'input');
    choice.type = 'checkbox';
    add(label, 'span', ' Attempt this question');
    const field = add(card, 'textarea');
    field.name = name;
    field.rows = 5;
    field.maxLength = 4000;
    field.setAttribute('aria-labelledby', name);
    return { choice, field };
  });
  function updateChoices() {
    const selected = choices.filter(({ choice }) => choice.checked).length;
    status.textContent = selected + ' of ' + attemptsPerCategory + ' selected.';
    choices.forEach(({ choice, field }) => {
      choice.disabled = selected >= attemptsPerCategory && !choice.checked;
      field.disabled = field.hidden = !choice.checked;
    });
  }
  choices.forEach(({ choice }) => choice.addEventListener('change', updateChoices));
  form.addEventListener('reset', () => queueMicrotask(updateChoices));
  updateChoices();
}

function updateTimer() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  timer.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds === 0) finish(true);
}

function finish(expired) {
  if (form.hidden) return;
  clearInterval(clock);
  const responses = new FormData(form);
  let correct = 0;
  solutions.replaceChildren();
  const objectiveReview = add(solutions, 'section', undefined, 'review-chapter');
  add(objectiveReview, 'h3', 'Section A · Objective review');
  objective.forEach(([topic, prompt, options, key, explanation], index) => {
    const response = responses.get('objective-' + index);
    const answered = response !== null;
    const isCorrect = answered && Number(response) === key;
    if (isCorrect) correct++;
    const card = add(objectiveReview, 'article', undefined, 'panel question written-review');
    add(card, 'h4', (index + 1) + '. ' + topic);
    add(card, 'p', prompt);
    const state = isCorrect ? 'correct' : answered ? 'wrong' : 'incomplete';
    add(card, 'span', isCorrect ? 'Correct' : answered ? 'Incorrect' : 'Unanswered', 'badge ' + state);
    add(card, 'p', 'Your answer: ' + (answered ? options[Number(response)] : 'No answer selected'));
    add(card, 'p', 'Correct answer: ' + options[key]);
    add(card, 'p', explanation);
  });
  const writtenReview = add(solutions, 'section', undefined, 'review-chapter');
  add(writtenReview, 'h3', 'Section B · Subjective review');
  for (const marks of [3, 5]) {
    subjective.filter(question => question[0] === marks).forEach(([, topic, prompt, solution], index) => {
      const response = responses.get('written-' + marks + '-' + index);
      const card = add(writtenReview, 'article', undefined, 'panel question written-review');
      add(card, 'h4', topic + ' · ' + marks + ' marks');
      add(card, 'p', prompt);
      add(card, 'p', response?.trim() || (response === null ? 'Not selected.' : 'Selected but left unanswered.'), 'written-text response-text');
      add(card, 'p', solution, 'written-text');
    });
  }
  document.querySelector('#logic-score').textContent =
    (expired ? 'Time expired. ' : '') + 'Objective score: ' + Math.min(correct, objectiveLimit) + '/22 (' + correct + ' of 27 correct).';
  form.hidden = true;
  review.hidden = false;
  document.querySelector('#logic-review-title').focus();
}

start.addEventListener('click', () => {
  form.reset();
  intro.hidden = review.hidden = true;
  form.hidden = false;
  deadline = Date.now() + testDuration;
  updateTimer();
  clock = setInterval(updateTimer, 250);
  document.querySelector('#objective-title').focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  finish(Date.now() >= deadline);
});
document.querySelector('#logic-retry').addEventListener('click', () => {
  review.hidden = true;
  intro.hidden = false;
  start.focus();
});
