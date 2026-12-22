globalThis.mth202Relations = {
  "objective": {
    "10": [
      [
        "If A={1,2} and B={a}, what is A × B?",
        [
          "{(a,1),(a,2)}",
          "{(1,a),(2,a)}",
          "{(1,2),(a,a)}",
          "{1,2,a}"
        ],
        1,
        "A × B pairs each first coordinate from A with each second coordinate from B."
      ],
      [
        "For A={1,2} and B={2,3}, which pair is in B × A but not in A × B?",
        [
          "(2,2)",
          "(1,3)",
          "(1,2)",
          "(3,1)"
        ],
        3,
        "3 belongs to B and 1 to A, so (3,1) belongs to B × A. Neither coordinate fits its required set for A × B."
      ],
      [
        "If |A|=3, |B|=4 and |A∩B|=2, how many pairs are in both A × B and B × A?",
        [
          "2",
          "6",
          "4",
          "12"
        ],
        2,
        "Both coordinates must belong to A∩B. There are two independent choices for each coordinate, so the count is 2²=4."
      ],
      [
        "Which identity holds for every choice of sets A, B and C?",
        [
          "A × (B∪C) = (A×B) ∪ (A×C)",
          "A × (B∪C) = (A×B) ∩ (A×C)",
          "A × (B∪C) = (B×A) ∪ (C×A)",
          "A × (B∪C) = (A∪B) × (A∪C)"
        ],
        0,
        "The first coordinate lies in A, and the second lies in B or C. This describes the union of A × B and A × C."
      ]
    ],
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
    "13": [
      [
        "Find R⁻¹ when R={(1,b),(2,b),(2,c)}.",
        [
          "{(b,2),(c,1)}",
          "{(1,b),(2,b),(2,c)}",
          "{(b,1),(b,2),(c,2)}",
          "{(b,1),(c,2)}"
        ],
        2,
        "Reverse each ordered pair. The two pairs with second coordinate b both remain, with b now first."
      ],
      [
        "The domain of R is {2,5} and its range is {a,c,d}. What is the domain of R⁻¹?",
        [
          "{2,5}",
          "{a,c,d}",
          "{2,5,a,c,d}",
          "∅"
        ],
        1,
        "The first coordinates of R⁻¹ were the second coordinates of R. Its domain is the range of R."
      ],
      [
        "R has rows 1,2 and columns a,b,c in that order. Its matrix is [[1,0,1],[0,1,0]]. What is the inverse matrix with rows a,b,c and columns 1,2?",
        [
          "[[1,0],[0,1],[1,0]]",
          "[[1,0],[1,0],[0,1]]",
          "[[1,0,1],[0,1,0]]",
          "[[0,1],[1,0],[0,1]]"
        ],
        0,
        "Reverse each ordered pair by transposing the matrix. The new rows are the old columns: [1,0], [0,1], [1,0]."
      ],
      [
        "Which relation on {1,2} is equal to its own inverse?",
        [
          "{(1,2)}",
          "{(2,1),(2,2)}",
          "{(1,1),(1,2)}",
          "{(1,2),(2,1)}"
        ],
        3,
        "A relation equals its inverse when reversing each pair leaves the same set. The last option contains both directions."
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
      ],
      [
        "Let R={(1,a),(2,b)} and S={(a,x),(b,y)}. Apply R first and S second. What is S ∘ R?",
        [
          "{(a,1),(b,2)}",
          "{(1,x),(2,y)}",
          "{(2,x),(1,y)}",
          "∅"
        ],
        1,
        "The two chains are 1→a→x and 2→b→y. Keep the first and last coordinates."
      ],
      [
        "Let R={(1,a),(1,b),(2,b)} and S={(a,x),(b,x)}. How many distinct pairs are in S ∘ R, applying R first?",
        [
          "1",
          "3",
          "2",
          "4"
        ],
        2,
        "Both routes from 1 end at x, so they give the same pair (1,x). The remaining route gives (2,x). There are two distinct pairs."
      ],
      [
        "For R={(1,2)} and S={(2,3)} on {1,2,3}, which compares the compositions correctly? In S ∘ R, apply R first.",
        [
          "S ∘ R={(1,3)} and R ∘ S=∅",
          "Both equal {(1,3)}",
          "S ∘ R=∅ and R ∘ S={(3,1)}",
          "Both are empty"
        ],
        0,
        "R followed by S gives 1→2→3. S followed by R would need an R-pair beginning at 3, which does not exist."
      ],
      [
        "A relation R has matrix [[1,1],[0,1]] and S has matrix [[0,1],[1,0]], with consistent row and column order. What is the matrix of S ∘ R, applying R first?",
        [
          "[[0,1],[1,1]]",
          "[[1,0],[0,1]]",
          "[[0,1],[1,0]]",
          "[[1,1],[1,0]]"
        ],
        3,
        "Use the Boolean product M_R M_S: each entry is 1 if some middle coordinate gives two 1s. Row 1 reaches both output columns. Row 2 reaches only column 1."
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
    "1": [
      [
        "List a Cartesian product and invert a relation",
        "Let A={1,2}, B={a,b}, and R={(1,a),(2,a),(2,b)}. List A × B and R⁻¹, then state the domain of R⁻¹.",
        "A × B={(1,a),(1,b),(2,a),(2,b)} (1 mark). Reverse the pairs to get R⁻¹={(a,1),(a,2),(b,2)} (1 mark). Its domain is {a,b} (1 mark)."
      ],
      [
        "Compose relations with a shared destination",
        "Let R={(1,a),(1,b),(2,b)} and S={(a,x),(b,x),(b,y)}. Find S ∘ R by applying R first. Explain why (1,x) appears only once.",
        "From 1 there are routes to x and y, giving (1,x),(1,y) (1 mark). From 2 the b routes give (2,x),(2,y) (1 mark). The routes 1→a→x and 1→b→x give the same ordered pair, and sets contain no duplicate elements (1 mark)."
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
      ],
      [
        "Compute a composition and check its inverse",
        "Let R={(1,a),(1,b),(2,b)} and S={(a,x),(b,y),(b,z)}. Compute S ∘ R, invert that result, and verify (S ∘ R)⁻¹ = R⁻¹ ∘ S⁻¹ by listing the pairs on the right. The rightmost relation is applied first.",
        "From 1 get (1,x),(1,y),(1,z) (1 mark). From 2 get (2,y),(2,z) (1 mark). Reversing gives {(x,1),(y,1),(z,1),(y,2),(z,2)} (1 mark). On the right, S⁻¹ takes x to a and y,z to b (1 mark). Then R⁻¹ takes a to 1 and b to both 1 and 2, reproducing exactly those pairs (1 mark)."
      ],
      [
        "Prove the inverse rule for relation composition",
        "Let R ⊆ A × B and S ⊆ B × C. Prove (S ∘ R)⁻¹ = R⁻¹ ∘ S⁻¹ by tracing an arbitrary pair (c,a) and a middle element. Then find both compositions S ∘ R and R ∘ S for R={(1,2)}, S={(2,3)} on {1,2,3}.",
        "A pair (c,a) on the left means (a,c)∈S ∘ R (1 mark), so some b gives aRb and bSc (1 mark). Reverse these two pairs to get cS⁻¹b and bR⁻¹a, which places (c,a) on the right (1 mark). Each step reverses, proving equality (1 mark). In the example, R then S gives {(1,3)}, while S then R gives ∅ (1 mark)."
      ]
    ]
  }
};
