globalThis.mth202Relations = {
  "objective": {
    "11": [
      [
        "For A={1,2}, R={(1,1),(2,2),(1,2)}. Which property fails?",
        [
          "Reflexivity",
          "Symmetry",
          "Transitivity",
          "All three"
        ],
        1,
        "Both self-pairs are present. The chain rule holds, but (1,2) is present without (2,1)."
      ],
      [
        "Which relation on {1,2,3} is symmetric but not reflexive?",
        [
          "{(1,1),(2,2),(3,3)}",
          "{(1,2),(2,3)}",
          "{(1,2),(2,1)}",
          "{(1,2)}"
        ],
        2,
        "The two pairs are reverses of each other, so symmetry holds. The relation has no self-pairs, so reflexivity fails."
      ],
      [
        "On ℤ, define aRb if 4 divides a−b. Why is R transitive?",
        [
          "All integers differ by 4",
          "Each difference is positive",
          "Divisibility by 4 is shared by additive inverses only",
          "If 4 divides a−b and b−c, it divides their sum a−c"
        ],
        3,
        "Write a−b=4m and b−c=4n. Then a−c=4(m+n), so aRc."
      ]
    ],
    "12": [
      [
        "Rows and columns are ordered 1,2,3. What shows a relation matrix is reflexive?",
        [
          "Every entry is 1",
          "Every main-diagonal entry is 1",
          "All row sums are 1",
          "All diagonal entries are equal"
        ],
        1,
        "The entry Mᵢᵢ records (i,i). Reflexivity requires every self-pair."
      ],
      [
        "For the matrix [[1,1,0],[1,1,0],[0,0,1]], which property is present?",
        [
          "Symmetry",
          "Failure of reflexivity",
          "Failure of transitivity",
          "No diagonal entries"
        ],
        0,
        "The matrix equals its transpose, so each pair has its reverse. This particular matrix is also reflexive and transitive."
      ],
      [
        "Matrix M=[[0,1,0],[0,0,1],[0,0,0]] represents R on {1,2,3}. Which entry must become 1 for transitivity?",
        [
          "Row 2, column 1",
          "Row 3, column 1",
          "Row 1, column 3",
          "Row 2, column 2"
        ],
        2,
        "M₁₂=M₂₃=1 gives the chain 1 R 2 R 3. Transitivity requires M₁₃=1."
      ]
    ],
    "24": [
      [
        "For A={1,2,3}, which partition gives the equivalence classes of the relation R={(1,1),(2,2),(3,3),(1,3),(3,1)}?",
        [
          "{1,2} and {3}",
          "{1,3} and {2}",
          "{1} and {2,3}",
          "{1,2,3}"
        ],
        1,
        "The members related to 1 are 1 and 3. The only member related to 2 is 2. These classes are disjoint and together cover A."
      ],
      [
        "An equivalence relation on {1,2,3,4,5} has classes {1,4} and {2,3,5}. How many ordered pairs belong to it?",
        [
          "5",
          "10",
          "12",
          "13"
        ],
        3,
        "All ordered pairs within a class belong to the relation. A class of size k gives k² ordered pairs, so 2²+3²=13."
      ],
      [
        "Which assignment shows that aRb defined by |a−b|≤1 on ℤ is not transitive?",
        [
          "a=1,b=2,c=3",
          "a=1,b=1,c=2",
          "a=2,b=1,c=2",
          "a=1,b=2,c=1"
        ],
        0,
        "1 R 2 and 2 R 3 both hold, but |1−3|=2, so 1 R 3 fails. The relation is reflexive and symmetric but not transitive."
      ]
    ]
  },
  "subjective": {
    "0": [
      [
        "Test three relation properties",
        "On A={1,2,3}, let R={(1,1),(2,2),(3,3),(1,2),(2,1),(2,3),(3,2)}. Is R reflexive, symmetric and transitive? Justify each.",
        "Reflexive: every self-pair appears (1). Symmetric: every pair has its reverse (1). Not transitive: (1,2) and (2,3) occur, but (1,3) is missing (1)."
      ]
    ],
    "4": [
      [
        "Find the smallest equivalence relation",
        "On A={1,2,3,4}, begin with (1,2) and (2,3). Find the smallest equivalence relation containing those pairs. Give its classes and matrix in order 1,2,3,4.",
        "Reflexivity adds the four self-pairs (1). Symmetry adds (2,1) and (3,2) (1). Transitivity and symmetry add (1,3) and (3,1) (1). The classes are {1,2,3} and {4}; no other cross-class pairs are forced (1). The matrix rows are [1,1,1,0], [1,1,1,0], [1,1,1,0], [0,0,0,1] (1)."
      ],
      [
        "Find equivalence classes from a matrix",
        "For rows and columns in order 1,2,3,4, let M=[[1,0,1,0],[0,1,0,1],[1,0,1,0],[0,1,0,1]]. Prove it represents an equivalence relation and list the classes. If M₁₃ is changed to 0 with every other entry unchanged, which properties fail?",
        "All diagonal entries are 1, hence reflexive (1). M equals its transpose, hence symmetric (1). Each row connects precisely to its own group, so any two-step chain stays inside its group and transitivity holds (1). Classes are {1,3} and {2,4} (1). After deleting (1,3), symmetry fails because (3,1) remains. Transitivity remains: every two-step chain in the first group ends in a retained pair, and the other group is unchanged (1)."
      ]
    ]
  }
};
