# HSSC Test Bank

This project hosts a browser-based Grade 11 Mathematics assessment for HSSC Part I. The first test contains 20 original questions worth 50 marks and runs for up to 90 minutes. Its scope follows the [National Book Foundation Grade 11 textbook](https://www.nbf.org.pk/sites/default/files/Math%20Grade%2011.pdf), based on the National Curriculum of Pakistan 2022–23.

| Unit | Topic | Marks |
| --- | --- | ---: |
| 01 | Complex Numbers | 10 |
| 02 | Matrices and Determinants | 10 |
| 05 | Division of Polynomials | 10 |
| 06 | Permutation and Combination | 10 |
| 08 | Fundamental Laws of Trigonometry | 10 |

## Architecture

The app is a single service. A plain HTML, CSS and JavaScript frontend and a JSON API share the same server. The server runs on Node.js locally and on Bun as a Railway Function. Local setup requires no package installation or external database.

```mermaid
flowchart LR
    Student["Student browser"] -->|"Sign in, save answers, submit"| Server["Web server and JSON API"]
    Examiner["Examiner browser"] -->|"Sign in and poll for results"| Server
    Server -->|"Select questions and grade answers"| Exam["exam.json and variants.json"]
    Server -->|"Read and write records"| Volume["Persistent storage"]
    Volume --- Attempt["attempt.json"]
    Volume --- Access["student-access.json"]
```

The student and examiner sign in with separate access codes and receive signed session cookies. The browser displays the countdown and saves answers as the student works. The server controls the deadline and scoring, finalizes the attempt on submission or timeout, and then releases the bilingual answer review. The examiner dashboard polls for the report. Only the examiner can see the saved IP addresses and any optional location the student shares.

Each verified student account has one active attempt at a time. The server saves the selected paper with the attempt so the questions and grading remain stable after a refresh or restart. Starting another attempt archives that student's preceding report. The examiner can select a student and view that student's attempt history.

## Project structure

| Path | Purpose |
| --- | --- |
| `server.mjs` | Sessions, timed attempts, answer saving, scoring and examiner access |
| `student-accounts.mjs` | Email verification, unique access codes and provider delivery |
| `exam.json` | Questions, answer key, marking rules, and worked explanations in English and Urdu |
| `variants.json` | Alternative questions for the same chapter and difficulty slots |
| `wwwroot/` | Student, review, and examiner pages served to the browser |
| `scripts/railway-bundle.mjs` | Generates single-file source for a Railway Function |

## Start the test server on this computer

Requires Node.js 22 or later. From this folder in PowerShell, run:

```powershell
node server.mjs
```

Open the [local test](http://localhost:5074) while the server is running. The first launch generates an examiner access code. Read it from a second PowerShell window in this folder:

```powershell
Get-Content .\App_Data\examiner-code.txt
```

Keep the examiner code private and select **Examiner** on the sign-in screen to view reports. Students choose **Get a student access code**, enter an email address and select their country and delivery method. The app sends a six-digit verification code by email. After verification, it sends a unique student access code by email or WhatsApp. Entering a verified email again lets that student replace a lost code while keeping their attempts.

## Taking and marking the test

After signing in, students choose Mathematics, English, Physics or Computer Science to see the units or syllabus, the available paper and its time limit and marks. Mathematics offers randomized practice and the dated college paper when configured. English offers the send-up practice paper when configured. Students can make the same subject choice when starting another attempt from their results.

- Before each attempt, the student enters their name and their father’s or guardian’s name and allows the browser to share their approximate location. The timer starts only after the server saves that location.
- Each chapter has four questions ordered Easy, Moderate, Challenging and Toughest. A retake draws a new paper and changes at least one question in each chapter. The student starts the next paper from their results page.
- The timer starts when the student starts the test. The server saves answers while the test is open and finalizes the attempt at the original deadline, even if the browser has closed. If saving stops because the session has expired, the student can sign in again in the same tab to keep their pending answers.
- Each chapter carries 10 marks. There are two one-mark multiple-choice questions and two four-mark written questions per chapter. Written questions award two marks for each correct part. Calculations can be done on paper. The app marks the requested final values.
- The student can see their response, correct answer, marks, and worked explanations in English and Urdu after submitting or reaching the deadline. A question with a blank part is counted as incomplete. Correct parts still earn their marks.
- The examiner dashboard receives the report automatically after completion. It shows marks by chapter and question, the status and marks of each part, submitted responses, and the worked answers. It refreshes while waiting for the attempt to finish.
- The examiner dashboard shows the student and guardian names, the first and most recent recorded IP addresses, and the shared location. The app rounds the coordinates to two decimal places. Submission requires a saved location. An older in-progress attempt can share location from the test page. If its deadline passes first, it closes without a scored submission.

## Storage and configuration

The app stores verification records and hashed student codes in `App_Data/student-accounts.json`, and individual attempts and access records under `App_Data/students/`. Earlier single-student results remain viewable in the examiner dashboard. The former shared student code can open an existing record. New attempts require a verified student account. Keep the whole data directory private and back it up with both question files.

For access from separate devices, run one hosted instance behind HTTPS with persistent storage. Configure the bind address with `MATH_HOST`, the port with `PORT`, and the storage path with `MATH_DATA_DIR` when needed. Set `MATH_SECURE_COOKIES=1` and a strong value for `MATH_EXAMINER_CODE`.

## Temporary mobile sign-in

Set `MATH_ALLOW_PHONE_ACCESS=1` in the service variables to let students select their country and use their own mobile number to sign in. The server normalizes local and international formats to the same account. The examiner sees only the country and final four digits of the mobile number in the account selector. Location and name entry are still required to start an attempt.

This mode uses the number itself as the credential. Set the variable to `0` after verified delivery is available. The examiner retains access to attempts recorded under mobile sign-in.

## Computer Science practice

The 90-minute, 60-mark paper covers Units 1–3, Computer Systems, Computational Thinking & Algorithms, and Programming Fundamentals. Ten questions progress from Easy to Toughest. Students trace algorithms, justify decisions, debug code and write a required Python program with test cases. The Python practical can ask students to repeat fixed text, print even or odd numbers, generate a multiplication table, swap two variable values, or summarize a list of inputs. Each question changes from the student's previous Computer Science attempt, including after switching subjects.

Students can type code or upload a photo of handwritten work. The examiner marks the answers and can distinguish incorrect work from incomplete work, with an explanation for every deduction. Students see worked answers, a brief Urdu explanation and any examiner feedback. Python answers are reviewed by the examiner.

Keep the question bank private. Set `COMPUTER_SCIENCE_PAPER_GZIP` to gzip-compressed, base64-encoded JSON in Railway or place `computer-science-units-1-3.json` in the private data directory for local use.

## Python sequence and marks practice

Computer Science offers a 35-minute, 30-mark Python paper with one ascending task, one descending task and a marks calculator on every attempt. Each question is worth 10 marks. The calculator asks for total marks obtained, total possible marks and overall percentage. Each task changes on a retake. Students can type their programs or upload screenshots or photos, then check the saved images at full size before submitting. Worked answers explain the loop direction, stopping condition and percentage calculation. Review also includes guidance on errors and missing steps, with examiner feedback for marked deductions.

Configure `PYTHON_ORDER_PAPER_GZIP` with the private, gzip-compressed and base64-encoded paper or use `python-order-practice.json` in the local data directory.

## Python functions and conditionals practice

This separate 35-minute, 30-mark Computer Science paper includes three programs. Students read a name and define and call `greet(name)`, classify input with `if`, `elif` and `else`, then use `match` with multiple values, a conditional guard and a default case. Test inputs cover thresholds and a failed guard. Each prompt changes on a retake, and examiner review includes worked answers and correction guidance. Use Python 3.10 or later for `match`.

Configure `PYTHON_CONDITIONALS_PAPER_GZIP` with the private paper or place `python-conditionals-practice.json` in the local data directory.

## HSSC-I Physics practice exams

Two 50-minute, 30-mark Physics papers cover the supplied unit-wise topic list. The first covers Measurements, Vectors, and Motion and Force. The second covers Circular Motion, Work and Energy, and Fluid Dynamics. Both progress from objective and short questions to structured reasoning and numericals. Every question changes from the student's previous attempt at the same paper.

Students can type answers or upload readable photos of working. After marking, they see worked explanations, brief Urdu guidance and feedback for incomplete or incorrect answers. Configure `PHYSICS_PAPERS_GZIP` with the private gzip-compressed, base64-encoded JSON array or place `physics-papers.json` in the local data directory.

### Full Physics mock

The full 90-minute, 50-mark mock covers all six units in one attempt. Students select six MCQ answers, write six short responses, and complete two long questions and two numericals. Sections progress from easy to toughest. The examiner grades the paper, and students can review the worked answers after marking. Configure PHYSICS_MOCK_PAPER_GZIP separately or use physics-full-mock.json in the private data directory.

## HSSC-I send-up practice

Choose Physics, Computer Science or Islamiat to take a 50-mark practice paper. Each question changes from the previous attempt at that paper. The section checkpoints reserve the final five minutes for review.

| Paper | Time | Suggested minutes by section |
| --- | ---: | --- |
| Physics | 80 min | Short questions 40, structured questions 35 |
| Computer Science | 80 min | Short questions 35, programming and structured questions 40 |
| Islamiat | 155 min | Objective 20, short 55, long 55, hadith 20 |

The printed Islamiat paper gives 20 minutes for objective questions and 135 minutes for written questions. This practice combines them in one timer and selects one prompt per written slot. Physics and Computer Science timings are practice targets based on the content. Worked answers appear after submission. Islamiat objective items score automatically, and examiner feedback explains each written deduction.

## HSSC-I complete source practice

The subject picker includes dedicated English, Computer Science and Mathematics preparation papers. Each attempt shows every supplied prompt, including both sides of the printed OR choices. These papers use extended practice times and totals because students can answer every choice. The separate rotating papers continue to use their existing format.

| Paper | Prompts | Marks | Practice time |
| --- | ---: | ---: | ---: |
| English | 51 | 130 | 245 min |
| Computer Science | 18 | 80 | 155 min |
| Mathematics | 20 | 104 | 155 min |

Local runs read the private source-practice-papers.json file from the data directory (App_Data by default). On Railway, set HSSC_PREPARATION_PAPERS_GZIP to the gzip-compressed, base64-encoded JSON before deploying the bundled Function. Keep the source bank in the private data directory or service variable. The English paper holds the reading and poetry extracts beside their questions. English objective choices score automatically, and worked answers appear after submission.

## MTH202 Fall 2026 sample midterm

The separate undergraduate practice page at /mth202-logic covers Lectures 1-22. It uses the Fall 2026 format of 38 marks in 60 minutes. Section A scores the best 22 of 27 MCQs. In Section B, students choose at most two of the three 3-mark questions and two of the three 5-mark questions. Each attempt draws a different question for every slot from a pool of at least three versions. The MCQs include domain and range, inverse functions, injectivity, surjectivity, scalar multiplication and composition. Written variants cover restricted inverses, relation matrices, equivalence proofs, and two- and three-set Venn diagram problems. Set MTH202_RELATIONS_GZIP to the gzip-compressed, base64-encoded contents of wwwroot/mth202-relations.js for the Railway Function. Set MTH202_SETS_GZIP from wwwroot/mth202-sets.js using the same format. The Railway asset command below packages sequences, series, recursion, truth tables, equivalences, argument questions, and switching circuits. The circuit variants range from recognizing series and parallel paths to designing and verifying equivalent circuits. Truth-table variants cover tautologies, contradictions and contingencies with up to three variables. Conditional variants cover converses, inverses, contrapositives and biconditionals. Inference variants cover modus ponens, modus tollens, disjunctive syllogism, and counterexamples for common fallacies. The simplification questions use the De Morgan laws, absorption, distributivity, and other laws of logic. The page scores the selected objective questions and shows worked solutions and a rubric for self-marking the 16 subjective marks.

### Full-term practice

Open /mth202-logic?scope=full or select Full-term practice on the sample midterm. The 90-minute practice offers one rotating MCQ per lecture for Lectures 23-45, with a score out of 23 and a worked explanation for every answer. Full-term practice tracks each lecture separately in the current browser. It draws every question in that lecture before starting another cycle, and the first question in the new cycle differs from the previous one. The midterm tracks its choices separately.

Topics are mapped to the [VU MTH202 course outline](https://ocw.vu.edu.pk/CourseOverview.aspx?course=MTH202) and the [MTH202 handout](https://studylib.net/doc/28058448/discrete-notes-vu).

| Lecture | Question coverage |
| --- | --- |
| 23 | Induction basis and step, sums, factorial sums, generalized De Morgan law, recursive sequences |
| 24 | Induction for divisibility and for inequalities |
| 25 | Direct proof, divisibility and rational numbers, counterexamples |
| 26 | Indirect proof by contradiction and by contraposition |
| 27 | Tracing, preconditions and postconditions, loop invariants, termination |
| 28 | Product loops, quotient and remainder, Euclidean algorithm for GCD |
| 29 | Sum and product rules, disjoint cases, restricted digits |
| 30 | Factorials, ordered samples with repetition, permutations without repetition |
| 31 | Combinations without repetition, complementary choices, selections with repetition |
| 32 | Labeled and unlabeled partitions, permutations with repeated items |
| 33 | Tree diagrams, two- and three-set inclusion–exclusion |
| 34 | Pigeonhole principle, generalized thresholds, floor and ceiling |
| 35 | Sample spaces, valid probabilities, equally likely outcomes |
| 36 | Complements, disjoint and overlapping events, two- and three-event addition laws |
| 37 | Conditional probability, multiplication rule, independence, sampling without replacement |
| 38 | Discrete distributions, expected value, variance |
| 39 | Vertices, edges, adjacency, degree, loops, parallel edges, complete and bipartite graphs |
| 40 | Walks, trails, paths, connectivity, Euler and Hamilton circuits |
| 41 | Adjacency and incidence matrices, walk counts from matrix powers |
| 42 | Isomorphism mappings, invariants, composition and connectivity |
| 43 | Connected planar drawings, Euler’s formula, planar bounds, proper coloring and the four-color theorem |
| 44 | Forests, unique paths, rooted trees, binary trees and expression trees |
| 45 | Spanning trees, the matrix-tree theorem, minimum spanning trees, Kruskal’s and Prim’s algorithms |

Run `node scripts/railway-mth202-assets.mjs <merged-git-ref>` from the repository to generate the three production Railway variables for MTH202. It packages the lecture MCQs with the logic extras, the first five written pools with the sequence questions, and the final written pool with the practice assets so that every archive fits within the Railway limit. Apply all three generated variables together after merge. Keep the separate relation and set archives for the midterm.

### Final-term mock exam

Select **Final-term mock** from either MTH202 practice page or open `/mth202-logic?scope=final`. The 90-minute, 50-mark practice format covers Lectures 23–45. Section A has one MCQ per lecture for 23 marks. Section B has six written questions worth 27 marks. Both sections progress from easy to hardest. The written bank contains 164 variants, including loop invariants, the division and Euclidean algorithms, direct proof, contradiction, contraposition, counterexamples, induction proofs for divisibility, inequalities, and recursive sequences, permutations, combinations, inclusion–exclusion, the pigeonhole principle, conditional probability, independent events, expected value, variance, and graph theory. Graph questions progress from tracing Euler trails and Hamilton paths and building simple colorings to using Euler’s formula, proving chromatic numbers, comparing adjacency and incidence matrices, testing graph isomorphism, finding or counting spanning trees, and reasoning about forests, rooted trees, binary trees, and expression trees.

Every retake changes all 29 questions. The mock tracks its rotation separately from the other MTH202 modes. Submitting or reaching the time limit shows the MCQ score, the worked answers and the point-by-point guide for self-marking the written work.

## Interactive English assessment

English send-up practice is a 90-minute, 60-mark paper based on the supplied first-year syllabus. Grammar, literature and writing each progress from Easy to Toughest. Each numbered question draws from three versions. A new English attempt changes every prompt from the preceding English attempt, including when it follows a Mathematics attempt. An open attempt keeps its selected paper.

Students can type or attach a JPG, PNG or WebP photo of handwritten work for each numbered question, up to 4 MB per photo. The examiner sees the typed text and private photos, enters marks and feedback, and publishes the result. Students can refresh the result and reopen previous English reports from the results page. Written responses and photos are marked by the examiner.

Keep the English prompts and marking guides in private runtime storage. Configure `ENGLISH_SENDUP_PAPER_GZIP` with gzip-compressed, base64-encoded JSON or place `english-send-up-2026.json` in the private data directory for local use. Back up the `answer-photos/` directory together with the attempt records.

## Dated college assessment

The 14 December 2026 HSSC-I midterm is an 80-minute, 52-mark assessment. Students select it before starting an attempt. Every question has two OR alternatives, with only the selected alternative graded. Written questions and proofs use structured answer checkpoints, followed by worked feedback in English and Urdu. The paper date identifies the assessment and does not limit when it can be attempted.

Keep the college paper and answer key in the private runtime data directory or in the `MATH_COLLEGE_PAPER_GZIP` service variable as gzip-compressed, base64-encoded JSON. For local runs the data directory accepts `college-paper-2026-12-14.json`. The public repository contains the assessment runner.

Configure `RESEND_API_KEY` and `MATH_FROM_EMAIL` for a sender on a verified Resend domain. Email verification is required for both delivery methods. Without those settings, student registration is unavailable.

To offer WhatsApp delivery, configure `WHATSAPP_ACCESS_TOKEN`, `WHATSAPP_PHONE_NUMBER_ID`, `WHATSAPP_GRAPH_VERSION` (for example, `v27.0`), `WHATSAPP_TEMPLATE_NAME`, and `WHATSAPP_TEMPLATE_LANGUAGE` if the template uses a language other than `en_US`. Use an approved WhatsApp authentication template with a copy-code button. Students can still choose email when WhatsApp is disabled. Store provider credentials as Railway service variables.

## Railway

Run `node scripts/railway-bundle.mjs` to generate the single-file source for a Railway Function. Configure one Bun instance, an attached volume, `MATH_HOST=0.0.0.0`, and `MATH_SECURE_COOKIES=1`. The server automatically uses Railway's volume mount as its data directory. Configure the examiner access code and delivery providers in the service's **Variables** tab.
