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
      ]
    ]
  }
};
