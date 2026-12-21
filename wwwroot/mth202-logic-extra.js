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
      ]
    ]
  }
};
