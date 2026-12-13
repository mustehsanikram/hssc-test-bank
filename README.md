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

Each installation has one active attempt at a time. The server saves the selected paper with the attempt so the questions and grading remain stable after a refresh or restart. Starting another attempt archives the preceding report. The student code is intended for one student on an installation.

## Project structure

| Path | Purpose |
| --- | --- |
| `server.mjs` | Access codes, timed attempts, answer saving, scoring and examiner access |
| `exam.json` | Questions, answer key, marking rules, and worked explanations in English and Urdu |
| `variants.json` | Alternative questions for the same chapter and difficulty slots |
| `wwwroot/` | Student, review, and examiner pages served to the browser |
| `scripts/railway-bundle.mjs` | Generates single-file source for a Railway Function |

## Start the test server on this computer

Requires Node.js 22 or later. From this folder in PowerShell, run:

```powershell
node server.mjs
```

Open the [local test](http://localhost:5074) while the server is running. The first launch generates access codes. Read them from a second PowerShell window in this folder:

```powershell
Get-Content .\App_Data\student-code.txt
Get-Content .\App_Data\examiner-code.txt
```

Give the student their access code. Keep the examiner code private and select **Examiner** on the sign-in screen to view the report. Use separate browser profiles or a private window if both roles need to sign in on the same computer at the same time.

## Taking and marking the test

- Before each attempt, the student enters their name and their father’s or guardian’s name and allows the browser to share their approximate location. The timer starts only after the server saves that location.
- Each chapter has four questions ordered Easy, Moderate, Challenging and Toughest. A retake draws a new paper and changes at least one question in each chapter. The student starts the next paper from their results page.
- The timer starts when the student starts the test. The server saves answers while the test is open and finalizes the attempt at the original deadline, even if the browser has closed. If saving stops because the session has expired, the student can sign in again in the same tab to keep their pending answers.
- Each chapter carries 10 marks. There are two one-mark multiple-choice questions and two four-mark written questions per chapter. Written questions award two marks for each correct part. Calculations can be done on paper. The app marks the requested final values.
- The student can see their response, correct answer, marks, and worked explanations in English and Urdu after submitting or reaching the deadline. A question with a blank part is counted as incomplete. Correct parts still earn their marks.
- The examiner dashboard receives the report automatically after completion. It shows marks by chapter and question, the status and marks of each part, submitted responses, and the worked answers. It refreshes while waiting for the attempt to finish.
- The examiner dashboard shows the student and guardian names, the first and most recent recorded IP addresses, and the shared location. The app rounds the coordinates to two decimal places. Submission requires a saved location. An older in-progress attempt can share location from the test page. If its deadline passes first, it closes without a scored submission.

## Storage and configuration

The app stores the current attempt and its archived reports in `App_Data/attempt.json` and current access details in `App_Data/student-access.json`. The data directory is excluded from Git and also holds locally generated access codes and the session signing key. Keep this directory private. Keep both question files with backups so older assessments can still be interpreted.

For access from separate devices, run one hosted instance behind HTTPS with persistent storage. Configure the bind address with `MATH_HOST`, the port with `PORT`, and the storage path with `MATH_DATA_DIR` when needed. Set `MATH_SECURE_COOKIES=1` and separate strong values for `MATH_STUDENT_CODE` and `MATH_EXAMINER_CODE`.

## Railway

Run `node scripts/railway-bundle.mjs` to generate the single-file source for a Railway Function. Configure one Bun instance, an attached volume, `MATH_HOST=0.0.0.0`, and `MATH_SECURE_COOKIES=1`. The server automatically uses Railway's volume mount as its data directory. Configure the access codes in the service's **Variables** tab.
