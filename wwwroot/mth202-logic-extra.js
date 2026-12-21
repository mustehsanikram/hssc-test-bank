globalThis.mth202LogicExtras = {
  "objective": {
    "0": [
      [
        "Which sentence is a proposition even though it is false?",
        [
          "Please sit down.",
          "Is 13 prime?",
          "9 is an even number.",
          "x is even, with x unspecified."
        ],
        2,
        "A proposition has a definite truth value. The claim about 9 is declarative and false."
      ],
      [
        "Which is the negation of “9 is odd”?",
        [
          "9 is prime.",
          "9 is not odd.",
          "9 is not prime.",
          "9 is positive."
        ],
        1,
        "Negation reverses the truth value of the statement about oddness."
      ],
      [
        "Which contains two statements joined by a conjunction?",
        [
          "7 is prime or 8 is even.",
          "If 7 is prime, then 8 is even.",
          "7 is prime and 8 is even.",
          "7 is not prime."
        ],
        2,
        "A conjunction joins statements using ‘and’, written ∧."
      ]
    ],
    "1": [
      [
        "For row order TT, TF, FT, FF, what is the truth column for ¬p ∨ q?",
        [
          "T, F, T, T",
          "T, T, F, F",
          "F, T, T, T",
          "T, F, F, T"
        ],
        0,
        "Negate p in each row, then apply inclusive OR. Only p=T and q=F gives both operands false."
      ],
      [
        "How many rows of the three-variable truth table satisfy p ∧ (q ∨ r)?",
        [
          "2",
          "3",
          "4",
          "6"
        ],
        1,
        "Keep p true. Of the four (q,r) pairs, only (F,F) fails q ∨ r, so three rows satisfy the expression."
      ],
      [
        "In order TT, TF, FT, FF, what is the column for (p ∨ q) → (p ∧ q)?",
        [
          "T, T, T, F",
          "T, F, T, F",
          "F, T, T, F",
          "T, F, F, T"
        ],
        3,
        "The antecedent is true and the consequent false exactly when one variable is true. Those are TF and FT."
      ],
      [
        "In row order p=T, p=F, classify p ∨ ¬p from its truth column.",
        [
          "T,T · tautology",
          "F,F · contradiction",
          "T,F · contingency",
          "F,T · contingency"
        ],
        0,
        "When p=T the first operand is true. When p=F the second is true. The column T,T makes it a tautology."
      ],
      [
        "In row order p=T, p=F, classify p ∧ ¬p from its truth column.",
        [
          "F,T · contingency",
          "T,T · tautology",
          "F,F · contradiction",
          "T,F · contingency"
        ],
        2,
        "Each row makes only one operand true. AND requires both, so the column F,F makes it a contradiction."
      ],
      [
        "A final truth-table column reads T,F,F,T. How is the statement classified?",
        [
          "Tautology",
          "Contingency",
          "Contradiction",
          "Cannot tell without the expression"
        ],
        1,
        "The column includes both T and F, so the formula is a contingency."
      ],
      [
        "In row order TT, TF, FT, FF, what is the final column for ¬(p ∧ q)?",
        [
          "F,T,T,T",
          "T,F,F,F",
          "T,T,T,F",
          "F,F,T,T"
        ],
        0,
        "p ∧ q is true only in TT, giving T,F,F,F. Negating gives F,T,T,T, a contingency."
      ],
      [
        "What is the converse of “If n is divisible by 6, then n is divisible by 3”?",
        [
          "If n is divisible by 3, then n is divisible by 6.",
          "If n is not divisible by 6, then n is not divisible by 3.",
          "If n is not divisible by 3, then n is not divisible by 6.",
          "If n is divisible by 6, then n is divisible by 3."
        ],
        0,
        "The converse swaps the antecedent and consequent: q → p. For example, n=3 shows the converse is false."
      ],
      [
        "What is the inverse of p → q?",
        [
          "q → p",
          "¬q → ¬p",
          "¬p → ¬q",
          "p ∧ ¬q"
        ],
        2,
        "Negate both parts without swapping them. The inverse is ¬p → ¬q."
      ],
      [
        "What is the contrapositive of “If a shape is a square, then it is a rectangle”?",
        [
          "If a shape is a rectangle, then it is a square.",
          "If a shape is not a square, then it is not a rectangle.",
          "If a shape is a square, then it is not a rectangle.",
          "If a shape is not a rectangle, then it is not a square."
        ],
        3,
        "Negate and reverse both parts: ¬q → ¬p. The contrapositive is equivalent to the original."
      ],
      [
        "Which assignment makes p → q false but its converse true?",
        [
          "p=T, q=T",
          "p=T, q=F",
          "p=F, q=T",
          "p=F, q=F"
        ],
        1,
        "At TF, p → q is T → F and is false. The converse q → p is F → T and is true."
      ],
      [
        "Use De Morgan’s law to negate p ∧ q.",
        [
          "¬p ∧ ¬q",
          "¬p ∨ ¬q",
          "p ∨ q",
          "p ∧ ¬q"
        ],
        1,
        "Negating an AND changes it to OR and negates both operands: ¬(p∧q) ≡ ¬p∨¬q."
      ],
      [
        "Let p mean “the bridge is open” and q mean “the road is clear.” What is ¬(p ∨ q)?",
        [
          "The bridge is closed or the road is not clear.",
          "The bridge is closed and the road is clear.",
          "The bridge is open and the road is not clear.",
          "The bridge is closed and the road is not clear."
        ],
        3,
        "Negating an OR requires both original statements to be false. The result is ¬p ∧ ¬q."
      ],
      [
        "Which expression equals ¬(¬p ∨ q)?",
        [
          "p ∧ ¬q",
          "¬p ∧ ¬q",
          "p ∨ ¬q",
          "¬p ∨ q"
        ],
        0,
        "De Morgan’s law gives ¬¬p ∧ ¬q. Double negation makes ¬¬p equal to p."
      ],
      [
        "In row order TT, TF, FT, FF, what is the truth column of ¬(p ∨ ¬q)?",
        [
          "F,F,F,T",
          "T,F,T,F",
          "F,F,T,F",
          "F,T,F,F"
        ],
        2,
        "De Morgan’s law and double negation give ¬p ∧ q. This is true only in the FT row."
      ]
    ],
    "2": [
      [
        "Which formula is logically equivalent to p → q?",
        [
          "p ∧ q",
          "¬p ∨ q",
          "p ∨ ¬q",
          "¬p ∧ q"
        ],
        1,
        "Both formulas are false exactly when p is true and q false."
      ],
      [
        "Which expression simplifies (p → q) ∧ (p → r)?",
        [
          "p → (q ∧ r)",
          "p → (q ∨ r)",
          "p ∧ (q ∧ r)",
          "(p ∧ q) → r"
        ],
        0,
        "Rewrite as (¬p ∨ q) ∧ (¬p ∨ r). Distributivity gives ¬p ∨ (q ∧ r)."
      ],
      [
        "Which is equivalent to ¬(p → (q ∨ r))?",
        [
          "¬p ∨ (¬q ∧ ¬r)",
          "p ∧ (¬q ∨ ¬r)",
          "p ∧ ¬q ∧ ¬r",
          "¬p ∧ q ∧ r"
        ],
        2,
        "A false implication requires p true and q ∨ r false. Negating the disjunction gives ¬q ∧ ¬r."
      ],
      [
        "Which formula is a contradiction? Use the rows TT, TF, FT, FF.",
        [
          "p → q",
          "(p ∧ q) ∧ ¬p",
          "p ∨ q",
          "p ↔ q"
        ],
        1,
        "The second formula requires both p and ¬p. Its final column is F,F,F,F."
      ],
      [
        "In row order TT, TF, FT, FF, which is the final column of (p → q) ∨ (q → p)?",
        [
          "T,F,F,T",
          "F,T,T,F",
          "T,T,T,F",
          "T,T,T,T"
        ],
        3,
        "The implication columns are T,F,T,T and T,T,F,T. Their OR is all true, so it is a tautology."
      ],
      [
        "Which row shows (p → q) ∧ p can be false even when p is true?",
        [
          "p=T, q=T",
          "p=F, q=T",
          "p=T, q=F",
          "p=F, q=F"
        ],
        2,
        "At TF the implication is false. The expression is true at TT, so it is a contingency."
      ],
      [
        "Using TT, TF, FT, FF, classify (p ∧ q) ∨ (p ∧ ¬q).",
        [
          "Tautology",
          "Contradiction",
          "Contingency equivalent to p",
          "Contingency equivalent to q"
        ],
        2,
        "The OR combines T,F,F,F with F,T,F,F to give T,T,F,F, exactly the column for p."
      ],
      [
        "If “p is sufficient for q,” which implication follows from that wording?",
        [
          "q → p",
          "p → q",
          "p ↔ q",
          "¬p → ¬q"
        ],
        1,
        "Sufficient means that p guarantees q. Equivalently, q is necessary for p."
      ],
      [
        "Which two forms are always equivalent to each other?",
        [
          "A conditional and its converse",
          "A conditional and its inverse",
          "Its converse and its inverse",
          "A conditional and its negation"
        ],
        2,
        "The inverse ¬p → ¬q is the contrapositive of the converse q → p."
      ],
      [
        "What is the negation of “If p, then q”?",
        [
          "¬p → ¬q",
          "q → p",
          "¬q → ¬p",
          "p ∧ ¬q"
        ],
        3,
        "An implication fails in precisely one case: p is true and q is false."
      ],
      [
        "Which is the contrapositive of (p ∧ q) → r?",
        [
          "¬r → (¬p ∨ ¬q)",
          "¬r → (¬p ∧ ¬q)",
          "(¬p ∨ ¬q) → ¬r",
          "r → (p ∧ q)"
        ],
        0,
        "First reverse and negate to get ¬r → ¬(p ∧ q). De Morgan’s law turns the consequent into ¬p ∨ ¬q."
      ],
      [
        "Simplify p ∧ (p ∨ q).",
        [
          "p ∨ q",
          "p ∧ q",
          "p",
          "q"
        ],
        2,
        "Absorption gives p ∧ (p ∨ q) ≡ p. Once p is true, p ∨ q is already true."
      ],
      [
        "Simplify (p ∧ q) ∨ (p ∧ ¬q).",
        [
          "q",
          "p",
          "¬p",
          "p ∧ q"
        ],
        1,
        "Distribute in reverse to factor p, giving p ∧ (q ∨ ¬q). The complement law makes the bracket T, and the identity law gives p."
      ],
      [
        "Simplify (p ∨ q) ∧ (p ∨ ¬q).",
        [
          "p",
          "¬p",
          "q",
          "p ∨ q"
        ],
        0,
        "Factor p by distributivity to get p ∨ (q ∧ ¬q). The bracket is F by the complement law, leaving p."
      ],
      [
        "Simplify (p ∨ F) ∧ (p ∧ T).",
        [
          "F",
          "T",
          "¬p",
          "p"
        ],
        3,
        "The identity laws make both brackets equal to p. The idempotent law gives p ∧ p ≡ p."
      ]
    ],
    "3": [
      [
        "Which formula expresses the biconditional p ↔ q as two implications?",
        [
          "(p → q) ∨ (q → p)",
          "(p → q) ∧ (q → p)",
          "p ∨ q",
          "p → ¬q"
        ],
        1,
        "Both implications must hold. That occurs exactly when p and q agree."
      ],
      [
        "When is (p ↔ q) ∧ p true?",
        [
          "Only when p and q are both true",
          "Only when both are false",
          "Whenever exactly one is true",
          "Whenever p is true"
        ],
        0,
        "The last conjunct requires p=T. The biconditional then requires q=T."
      ],
      [
        "Which form is always true regardless of the values of p and q?",
        [
          "p ↔ ¬p",
          "(p → q) ∧ p",
          "(p ↔ q) ∧ (p ↔ ¬q)",
          "(p ↔ q) ∨ (p ↔ ¬q)"
        ],
        3,
        "The value of p agrees either with q or with its negation. The two biconditionals cannot both fail."
      ],
      [
        "In order TT, TF, FT, FF, what is the final column of (p ↔ q) ∧ (p ↔ ¬q)?",
        [
          "T,F,F,T",
          "T,T,T,T",
          "F,F,F,F",
          "F,T,T,F"
        ],
        2,
        "The biconditional columns T,F,F,T and F,T,T,F never agree at T. Their conjunction is a contradiction."
      ],
      [
        "Which assignment makes (p ∨ q) ∧ ¬p ∧ ¬r true?",
        [
          "p=T, q=T, r=F",
          "p=F, q=T, r=F",
          "p=F, q=T, r=T",
          "p=F, q=F, r=F"
        ],
        1,
        "The final conjuncts require p=F and r=F. Then p ∨ q requires q=T. Only one row is true, so it is a contingency."
      ],
      [
        "Which formula is a tautology for all eight (p,q,r) rows?",
        [
          "(p ∧ q) → p",
          "(p ∨ q) → p",
          "(p → q) → (q → p)",
          "(p ∧ r) ∧ ¬p"
        ],
        0,
        "Every row with a true p ∧ q has true p. Rows with a false antecedent also satisfy the implication."
      ],
      [
        "How many rows satisfy (p ↔ q) ∧ ¬r, and how is it classified?",
        [
          "0 · contradiction",
          "2 · contingency",
          "4 · contingency",
          "8 · tautology"
        ],
        1,
        "p and q must both be true or both false. Each case permits only r=F. Two rows are true and six are false."
      ],
      [
        "Which formula says “p if and only if q”?",
        [
          "(p → q) ∨ (q → p)",
          "(p → q) ∧ (q → p)",
          "p ∨ q",
          "p ∧ ¬q"
        ],
        1,
        "A biconditional requires both directions. Each statement must be necessary and sufficient for the other."
      ],
      [
        "In row order TT, TF, FT, FF, give the final column of (p → q) ↔ (q → p).",
        [
          "T,T,T,T",
          "F,T,T,F",
          "T,F,T,T",
          "T,F,F,T"
        ],
        3,
        "The two implications have columns T,F,T,T and T,T,F,T. They agree only in TT and FF."
      ],
      [
        "Which expression is equivalent to ¬p ↔ q?",
        [
          "p ↔ q",
          "p ∧ q",
          "¬(p ↔ q)",
          "p → q"
        ],
        2,
        "Negating just one side of a biconditional reverses whether the two values agree. Exactly the TF and FT rows are true."
      ],
      [
        "How many of the eight rows make (p ↔ q) ∧ (q ↔ r) true?",
        [
          "2",
          "3",
          "4",
          "6"
        ],
        0,
        "Both biconditionals require p=q=r. Only TTT and FFF satisfy that condition."
      ],
      [
        "Simplify ¬[(p ∧ q) ∨ (p ∧ ¬q)].",
        [
          "p",
          "q",
          "¬p",
          "¬q"
        ],
        2,
        "Factor p inside the negation to get p ∧ (q ∨ ¬q). The bracket is T and the inside reduces to p, leaving ¬p."
      ],
      [
        "Simplify ¬(p → q) ∨ (p ∧ q).",
        [
          "p",
          "q",
          "¬q",
          "p ∨ q"
        ],
        0,
        "Eliminate the implication and apply De Morgan’s law: ¬(¬p ∨ q) ≡ p ∧ ¬q. Factor p from the two conjunctions to obtain p ∧ (¬q ∨ q) ≡ p."
      ],
      [
        "Simplify ¬[(p ∨ q) ∧ (p ∨ r)].",
        [
          "¬p ∨ (¬q ∧ ¬r)",
          "¬p ∧ (¬q ∨ ¬r)",
          "¬p ∧ ¬q ∧ ¬r",
          "¬p ∨ ¬q ∨ ¬r"
        ],
        1,
        "Distribute to get p ∨ (q ∧ r) inside. Apply De Morgan’s law to the outer OR and then the inner AND, giving ¬p ∧ (¬q ∨ ¬r)."
      ],
      [
        "Simplify ¬(¬p ∨ (q ∧ r)) ∧ (q ∨ r).",
        [
          "p ∧ (q ∧ r)",
          "p ∧ (q ∨ r)",
          "¬p ∧ (q ∨ r)",
          "p ∧ [(q ∧ ¬r) ∨ (¬q ∧ r)]"
        ],
        3,
        "De Morgan’s law gives p ∧ (¬q ∨ ¬r) ∧ (q ∨ r). Inside, at least one of q and r is false and at least one is true. Distributivity and complements give exactly one true: (q ∧ ¬r) ∨ (¬q ∧ r)."
      ]
    ],
    "4": [
      [
        "The premises are p ∧ q and q → r. Which conclusion must hold?",
        [
          "¬p",
          "¬r",
          "r",
          "p → ¬q"
        ],
        2,
        "Extract q by simplification and use q → r by modus ponens."
      ],
      [
        "The premises are p ∨ q and ¬p. Which inference yields q?",
        [
          "Modus tollens",
          "Disjunctive syllogism",
          "Hypothetical syllogism",
          "Affirming the consequent"
        ],
        1,
        "Since p is false and at least one of p and q is true, q must be true."
      ],
      [
        "From p → q, q → r, and ¬r, what must be true?",
        [
          "p ∧ q",
          "p",
          "q",
          "¬p ∧ ¬q"
        ],
        3,
        "Use modus tollens with q → r to get ¬q, then again with p → q to get ¬p."
      ],
      [
        "From p → q and p, which conclusion follows by modus ponens?",
        [
          "¬p",
          "q",
          "¬q",
          "p ↔ q"
        ],
        1,
        "The second premise supplies the antecedent p, so p → q gives q."
      ],
      [
        "From p → q and ¬q, which conclusion follows by modus tollens?",
        [
          "¬p",
          "p",
          "q",
          "p ∨ q"
        ],
        0,
        "If p were true then q would be true. The premise ¬q therefore forces ¬p."
      ],
      [
        "From p → q and q → r, which implication follows by hypothetical syllogism?",
        [
          "r → p",
          "q → p",
          "p → r",
          "r → q"
        ],
        2,
        "Assuming p gives q, which then gives r. This establishes p → r."
      ],
      [
        "Given p ∨ q and ¬q, what follows by disjunctive syllogism?",
        [
          "¬p",
          "q",
          "p ∧ q",
          "p"
        ],
        3,
        "At least one disjunct is true. Since q is false, p is true."
      ],
      [
        "From p ∧ q and q → r, which two rules derive r?",
        [
          "Simplification, then modus ponens",
          "Simplification, then modus tollens",
          "Addition, then modus tollens",
          "Conjunction, then disjunctive syllogism"
        ],
        0,
        "Simplification extracts q from p ∧ q. Modus ponens then uses q and q → r to derive r."
      ],
      [
        "Given p → q, q → r, and ¬r, which conjunction follows?",
        [
          "p ∧ q",
          "¬p ∧ q",
          "p ∧ ¬q",
          "¬p ∧ ¬q"
        ],
        3,
        "Modus tollens yields ¬q from q → r and ¬r, then ¬p from p → q and ¬q. Combine the two conclusions."
      ]
    ],
    "5": [
      [
        "Switches p and q are in series. Let 1 mean closed and 0 mean open. Which state lets current flow?",
        [
          "p=1, q=0",
          "p=0, q=1",
          "p=1, q=1",
          "p=0, q=0"
        ],
        2,
        "Both switches are on the same path. One open switch breaks it, so the condition is p ∧ q."
      ],
      [
        "Switches p and q are in parallel. Which state prevents current from flowing?",
        [
          "p=1, q=1",
          "p=1, q=0",
          "p=0, q=1",
          "p=0, q=0"
        ],
        3,
        "Either closed branch makes a conducting path. The circuit is off only when both branches are open."
      ],
      [
        "A circuit has two parallel branches. One branch has p and q in series. The other contains only r. What describes when current flows?",
        [
          "p ∧ q ∧ r",
          "(p ∧ q) ∨ r",
          "(p ∨ q) ∧ r",
          "p ∨ q ∨ r"
        ],
        1,
        "The first branch needs p AND q. The second needs only r. Since either branch can conduct, use OR between them."
      ],
      [
        "A branch with p and q in series is in parallel with a branch containing p and ¬q in series. Here ¬q is closed when q is open. What is the simplified condition?",
        [
          "q",
          "¬q",
          "p",
          "p ∨ q"
        ],
        2,
        "Factor p: (p ∧ q) ∨ (p ∧ ¬q) = p ∧ (q ∨ ¬q) = p. One branch always has its q-controlled switch closed."
      ],
      [
        "Two parallel banks, (p ∨ q) and (p ∨ r), are connected in series. Which condition is equivalent?",
        [
          "p ∧ (q ∨ r)",
          "p ∨ (q ∧ r)",
          "p ∧ q ∧ r",
          "(p ∧ q) ∨ r"
        ],
        1,
        "Distributing gives (p ∨ q) ∧ (p ∨ r) = p ∨ (q ∧ r). If p is closed both banks conduct. Otherwise both q and r must close."
      ],
      [
        "The switching condition is (p ∨ q) ∧ r. When does the circuit fail to conduct?",
        [
          "r is open, or both p and q are open",
          "r is open and both p and q are open",
          "Only p is open",
          "Either p or q is open"
        ],
        0,
        "Negate the condition with De Morgan’s law: ¬[(p ∨ q) ∧ r] = ¬r ∨ (¬p ∧ ¬q)."
      ],
      [
        "One parallel branch contains p and q in series; the other contains ¬p and r in series. In how many of the 8 switch assignments can current flow?",
        [
          "2",
          "3",
          "4",
          "6"
        ],
        2,
        "For p=T, the first branch conducts if q=T, giving two rows over r. For p=F, the second conducts if r=T, giving two rows over q. The two cases are disjoint, so four rows conduct."
      ],
      [
        "Compare P = p ∧ (q ∨ r) and Q = (p ∧ q) ∨ r. Which assignment shows they are not equivalent?",
        [
          "p=T, q=F, r=T",
          "p=F, q=T, r=T",
          "p=T, q=T, r=F",
          "p=F, q=F, r=F"
        ],
        1,
        "At p=F, q=T, r=T, P is false because p is required in series. Q is true because r alone completes a parallel branch."
      ]
    ],
    "22": [
      [
        "Which row disproves p ∨ q, ¬p, therefore ¬q?",
        [
          "p=T,q=T",
          "p=T,q=F",
          "p=F,q=T",
          "p=F,q=F"
        ],
        2,
        "Both premises are true in the FT row, while ¬q is false."
      ],
      [
        "Which assignment disproves p → q, r → q, q, therefore p ∨ r?",
        [
          "p=T,q=T,r=F",
          "p=F,q=T,r=F",
          "p=F,q=F,r=F",
          "p=T,q=T,r=T"
        ],
        1,
        "Both conditionals and q hold, but neither p nor r holds, so the conclusion is false."
      ],
      [
        "Which argument is valid?",
        [
          "p → q and q, therefore p",
          "p → q and ¬p, therefore ¬q",
          "p ∨ q and p, therefore ¬q",
          "p → q and ¬q, therefore ¬p"
        ],
        3,
        "Only the last is modus tollens. For example, p=F and q=T disproves each of the first two; p=q=T disproves the third."
      ],
      [
        "Name the fallacy in p → q, q, therefore p.",
        [
          "Denying the antecedent",
          "Modus ponens",
          "Affirming the consequent",
          "Modus tollens"
        ],
        2,
        "The argument treats q as proof of p. At p=F and q=T, both premises are true and p is false."
      ],
      [
        "Name the fallacy in p → q, ¬p, therefore ¬q.",
        [
          "Denying the antecedent",
          "Affirming the consequent",
          "Hypothetical syllogism",
          "Disjunctive syllogism"
        ],
        0,
        "The premise ¬p does not rule out q. At p=F and q=T, both premises hold and ¬q fails."
      ],
      [
        "Which row disproves p ∨ q, q, therefore ¬p when ∨ is inclusive?",
        [
          "p=F, q=F",
          "p=T, q=T",
          "p=T, q=F",
          "p=F, q=T"
        ],
        1,
        "The inclusive OR allows both variables to be true. In TT the premises hold while ¬p is false."
      ],
      [
        "Which row disproves p → q, r → q, q, therefore p ∨ r?",
        [
          "p=T, q=T, r=F",
          "p=F, q=F, r=F",
          "p=F, q=T, r=F",
          "p=F, q=T, r=T"
        ],
        2,
        "When p=r=F and q=T, both implications and q are true, while p ∨ r is false."
      ],
      [
        "Which reasoning correctly derives r from p ∨ q, p → r, and ¬r → ¬q?",
        [
          "Use proof by cases after taking the contrapositive of ¬r → ¬q",
          "Affirm r from p → r without checking p",
          "Infer ¬p from the disjunction alone",
          "Use the converse r → p as a premise"
        ],
        0,
        "The contrapositive gives q → r. The first premise supplies p or q, and both cases yield r."
      ],
      [
        "Which additional premise repairs p → q, q, therefore p so that p follows by modus ponens from q?",
        [
          "¬p → q",
          "p ∨ q",
          "p → ¬q",
          "q → p"
        ],
        3,
        "q → p supplies the needed implication. With q already true, modus ponens derives p."
      ]
    ]
  },
  "subjective": {
    "0": [
      [
        "Read a multi-step truth table",
        "In row order TT, TF, FT, FF, write the columns for p ∨ q, ¬q, and (p ∨ q) ∧ ¬q. Give a simpler equivalent formula.",
        "The p ∨ q column is T,T,T,F (1 mark), and ¬q is F,T,F,T (1 mark). The result is F,T,F,F, true only in the TF row, so it equals p ∧ ¬q (1 mark)."
      ],
      [
        "Prove a logical equivalence",
        "Using logical laws, show that (p → q) ∧ (¬p → q) is equivalent to q.",
        "Replace the implications by ¬p ∨ q and p ∨ q (1 mark). Distribute to obtain (¬p ∧ p) ∨ q (1 mark). The contradictory first part is false, so the result is q (1 mark)."
      ],
      [
        "Translate and trace a mixed circuit",
        "Switch p is in series with a parallel pair q and r. Write the Boolean condition and give the output for (p,q,r)=(1,0,1) and (0,1,1).",
        "The parallel pair conducts when q∨r (1 mark). In series with p, the full condition is p∧(q∨r) (1 mark). The two outputs are 1 and 0, respectively (1 mark)."
      ],
      [
        "Simplify a repeated switching path",
        "Two branches are in parallel. The first has p and q in series. The second has p and ¬q in series, where ¬q is closed when q is open. Write and simplify the circuit’s condition.",
        "The branches give (p∧q)∨(p∧¬q) (1 mark). Factor to get p∧(q∨¬q) (1 mark). The bracket is always true, so p alone determines conduction (1 mark)."
      ],
      [
        "Classify an implication and negation",
        "In TT, TF, FT, FF order, write the columns for p → q, ¬q, and (p → q) ∧ ¬q. Classify the final column.",
        "p → q gives T,F,T,T (1 mark). ¬q gives F,T,F,T (1 mark). The conjunction is F,F,F,T, so it is a contingency (1 mark)."
      ],
      [
        "Classify two biconditionals",
        "Use rows TT, TF, FT, FF to build the columns for p ↔ q and p ↔ ¬q. Classify their conjunction.",
        "p ↔ q gives T,F,F,T (1 mark). p ↔ ¬q gives F,T,T,F (1 mark). Their conjunction is F,F,F,F, a contradiction (1 mark)."
      ],
      [
        "Write the converse, inverse, and contrapositive",
        "For the statement “If an integer n is divisible by 8, then n is even,” write its converse, inverse, and contrapositive.",
        "Converse: if n is even, then n is divisible by 8 (1 mark). Inverse: if n is not divisible by 8, then n is not even (1 mark). Contrapositive: if n is not even, then n is not divisible by 8 (1 mark)."
      ],
      [
        "Compare a conditional with its contrapositive",
        "In row order TT, TF, FT, FF, give the columns for p → q and ¬q → ¬p. Explain what the comparison proves.",
        "p → q gives T,F,T,T (1 mark). ¬q → ¬p also gives T,F,T,T (1 mark). Identical columns establish logical equivalence (1 mark)."
      ],
      [
        "Name the rules in a short derivation",
        "Given p ∧ q and q → r, derive p ∧ r. Name the rule at each step.",
        "Simplification extracts p and q from p ∧ q (1 mark). Use q and q → r to derive r by modus ponens (1 mark). Use conjunction to combine p and r (1 mark)."
      ],
      [
        "Spot a fallacy and give a counterexample",
        "A student argues: “If a number is divisible by 8, it is even. The number is even. Therefore it is divisible by 8.” Name the fallacy, give a counterexample, and explain why the premises still hold.",
        "This affirms the consequent (1 mark). The number 6 is a counterexample (1 mark). It is even and the implication for numbers divisible by 8 is true, but 6 is not divisible by 8, so the conclusion fails (1 mark)."
      ],
      [
        "Push a negation through nested connectives",
        "Simplify ¬[p ∨ (q ∧ ¬r)] so that negation applies only to variables. Name the laws used.",
        "Apply De Morgan’s law to the outer OR to obtain ¬p ∧ ¬(q ∧ ¬r) (1 mark). Apply it to the inner AND to obtain ¬p ∧ (¬q ∨ ¬¬r) (1 mark). Double negation gives ¬p ∧ (¬q ∨ r) (1 mark)."
      ],
      [
        "Factor and absorb",
        "Simplify (p ∧ q) ∨ (p ∧ ¬q) ∨ (p ∧ r). Name each law you use.",
        "Use distributivity to factor p from the first two terms (1 mark). By the complement and identity laws, p ∧ (q ∨ ¬q) ≡ p ∧ T ≡ p (1 mark). Absorption gives p ∨ (p ∧ r) ≡ p (1 mark)."
      ]
    ],
    "3": [
      [
        "Prove validity and test a missing premise",
        "Test the argument p ∨ q, p → r, q → s, ¬r, therefore s. Give a proof or a counterexample. Then remove ¬r and test it again.",
        "With ¬r, use p → r to get ¬p (1 mark). From p ∨ q and ¬p infer q (1 mark), and from q → s infer s (1 mark). With ¬r removed take p=T, q=F, r=T, s=F (1 mark). The three remaining premises are true, but s is false, so the reduced argument is invalid (1 mark)."
      ],
      [
        "Find the critical truth-table rows",
        "Using row order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF for (p,q,r), test p → q, q → r, and p ∨ ¬r, therefore r. List every row in which all premises are true and justify your conclusion.",
        "If p=T, the first two implications require q=r=T, so TTT is critical (1 mark). If p=F, p ∨ ¬r requires r=F (1 mark), and q → r then requires q=F (1 mark), so FFF is the only other critical row (1 mark). In FFF both implications are true and ¬r is true (1 mark). The conclusion r is false there, so the argument is invalid (1 mark)."
      ],
      [
        "Design and verify an exactly-two switch circuit",
        "Design an ideal circuit that conducts exactly when two of p, q, and r are closed. Complement-controlled switches are available. Give the Boolean expression, describe its series and parallel connections, and list the output column for input order 111, 110, 101, 100, 011, 010, 001, 000.",
        "The three conducting cases are p∧q∧¬r, p∧¬q∧r and ¬p∧q∧r (2 marks). Put each term’s three switches in series (1 mark), then connect the three branches in parallel (1 mark). The output is 0,1,1,0,1,0,0,0 (1 mark)."
      ],
      [
        "Compare and simplify two switching circuits",
        "Circuit A connects (p ∨ q) in series with (p ∨ r). Circuit B has switch p in parallel with a series branch of q and r. Prove they are equivalent and give the output column for input order 111, 110, 101, 100, 011, 010, 001, 000.",
        "A has condition (p∨q)∧(p∨r) (1 mark). Distribute using the law (p∨q)∧(p∨r)=p∨(q∧r) (1 mark). That is B’s condition (1 mark). For p=1 all four outputs are 1 (1 mark); for p=0 only q=r=1 conducts, giving the rest as 1,0,0,0 (1 mark). The full column is 1,1,1,1,1,0,0,0."
      ],
      [
        "Build a truth table for a chain of implications",
        "Use order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF for (p,q,r). Build the truth table for [(p → q) ∧ (q → r)] → (p → r). Give the three inner implication columns, the antecedent, and the final classification.",
        "p → q gives T,T,F,F,T,T,T,T (1 mark). q → r gives T,F,T,T,T,F,T,T (1 mark). Their conjunction is T,F,F,F,T,F,T,T (1 mark). p → r gives T,F,T,F,T,T,T,T (1 mark). No row has a true antecedent and false consequent, so the final column is T,T,T,T,T,T,T,T, a tautology (1 mark)."
      ],
      [
        "Locate the true row of a three-variable formula",
        "Use order TTT, TTF, TFT, TFF, FTT, FTF, FFT, FFF for (p,q,r). Build the truth table for (p ∨ q) ∧ (¬p ∨ r) ∧ ¬r. Give its three component columns, final column and classification.",
        "p ∨ q gives T,T,T,T,T,T,F,F (1 mark). ¬p ∨ r gives T,F,T,F,T,T,T,T (1 mark). ¬r gives F,T,F,T,F,T,F,T (1 mark). The conjunction gives F,F,F,F,F,T,F,F (1 mark). Only FTF is true, so it is a contingency (1 mark)."
      ],
      [
        "Compare all four conditional forms",
        "Using rows TT, TF, FT, FF for (p,q), give the columns for p → q, its converse, its inverse, and its contrapositive. Identify the equivalence pairs and give a row separating the pairs.",
        "The conditional and contrapositive each have T,F,T,T (2 marks). The converse and inverse each have T,T,F,T (2 marks). Thus the two matching pairs are conditional/contrapositive and converse/inverse. The TF row separates them because the first pair is false and the second is true (1 mark)."
      ],
      [
        "Prove a biconditional for compound statements",
        "Show that (p ∧ q) ↔ p is equivalent to p → q. Use both directions of the biconditional, then check your result with a truth table in TT, TF, FT, FF order.",
        "The forward direction (p ∧ q) → p always holds (1 mark). The reverse direction is p → (p ∧ q) (1 mark). If p is false it holds, and if p is true it requires q, so it is equivalent to p → q (1 mark). The biconditional column is T,F,T,T (1 mark), matching p → q (1 mark)."
      ],
      [
        "Use two cases and test a missing premise",
        "Given p ∨ q, p → r, q → s, r → t, and s → t, prove t by cases. Then remove s → t and give a counterexample to the reduced argument.",
        "The disjunction supplies p or q (1 mark). If p, apply modus ponens twice to obtain r and then t (1 mark). If q, apply modus ponens twice to obtain s and then t (1 mark). With s → t removed, take p=F, q=T, r=F, s=T, t=F (1 mark). Every retained premise is true, but t is false (1 mark)."
      ],
      [
        "Recognize a fallacious chain and repair it",
        "Test p → q, q → r, r, therefore p. Name the fallacy after combining the first two premises, give a counterexample, and replace only the third premise with one that makes the conclusion ¬p valid. Name the rule in the repaired argument.",
        "Hypothetical syllogism gives p → r (1 mark). Inferring p from r affirms the consequent (1 mark). For a counterexample take p=F, q=F, r=T (1 mark): all premises hold and p is false. Replace r with ¬r (1 mark). Now p → r and ¬r imply ¬p by modus tollens (1 mark)."
      ],
      [
        "Simplify a negated compound statement",
        "Simplify ¬[(p ∨ q) ∧ (p ∨ ¬q)] ∨ (¬p ∧ r). Justify each transformation using a law of logic.",
        "Distribute inside the negation to obtain ¬[p ∨ (q ∧ ¬q)] ∨ (¬p ∧ r) (1 mark). Apply the complement law to get ¬(p ∨ F) ∨ (¬p ∧ r) (1 mark). The identity law gives ¬p ∨ (¬p ∧ r) (1 mark). Factor ¬p to get ¬p ∧ (T ∨ r), by distributivity and identity (1 mark). Domination and identity give T ∨ r ≡ T and then ¬p ∧ T ≡ ¬p (1 mark). Applying absorption directly to ¬p ∨ (¬p ∧ r) is also valid."
      ],
      [
        "Simplify and verify the only true row",
        "Simplify (p → q) ∧ ¬(q ∧ r) ∧ p using logical laws. Identify the only true assignment of (p,q,r).",
        "Eliminate the implication to give (¬p ∨ q) ∧ ¬(q ∧ r) ∧ p (1 mark). Distribute with p and eliminate p ∧ ¬p to obtain p ∧ q ∧ ¬(q ∧ r) (1 mark). De Morgan’s law gives p ∧ q ∧ (¬q ∨ ¬r) (1 mark). Distribute with q and eliminate q ∧ ¬q, leaving p ∧ q ∧ ¬r (1 mark). The only true assignment is (T,T,F) (1 mark)."
      ]
    ]
  }
};
