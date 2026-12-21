globalThis.mth202Sets = {
  "objective": {
    "6": [
      [
        "Which object is an element of A={1,{2},3}?",
        [
          "2",
          "{1}",
          "{2}",
          "∅"
        ],
        2,
        "The singleton {2} is listed as an element. The number 2 itself is not listed."
      ],
      [
        "How many proper subsets does {a,b,c,d} have?",
        [
          "8",
          "14",
          "15",
          "16"
        ],
        2,
        "There are 2⁴=16 subsets, and exactly one is the whole set. That leaves 15 proper subsets."
      ],
      [
        "If A={1,2} and B={2,3}, which belongs to both power sets ℘(A) and ℘(B)?",
        [
          "{1}",
          "{2}",
          "{3}",
          "{1,3}"
        ],
        1,
        "A member of both power sets must be a subset of both A and B. The common element of A and B is 2, so {2} qualifies."
      ]
    ],
    "7": [
      [
        "For U={1,2,3,4,5} and A={2,4}, which set is Aᶜ?",
        [
          "{2,4}",
          "{1,3,5}",
          "{1,2,3,4,5}",
          "∅"
        ],
        1,
        "The complement consists of elements in the stated universe that are outside A."
      ],
      [
        "Which Venn region represents A ∩ Bᶜ?",
        [
          "Inside A only",
          "Inside B only",
          "Inside both circles",
          "Outside both circles"
        ],
        0,
        "A ∩ Bᶜ means inside A and outside B, so the overlap is excluded."
      ],
      [
        "Which region represents (A ∪ B) − (A ∩ B)?",
        [
          "Outside both circles",
          "The overlap only",
          "Everything in either circle",
          "The two non-overlapping parts"
        ],
        3,
        "Start with the union, then remove the intersection. The result contains exactly the elements belonging to one set."
      ]
    ],
    "8": [
      [
        "Which equals A ∩ U when A is a subset of the universe U?",
        [
          "∅",
          "A",
          "U",
          "Aᶜ"
        ],
        1,
        "Every element of A belongs to U, so the intersection keeps exactly A."
      ],
      [
        "Which equals (Aᶜ ∪ Bᶜ)ᶜ?",
        [
          "A ∪ B",
          "A − B",
          "A ∩ B",
          "Aᶜ ∩ Bᶜ"
        ],
        2,
        "Apply De Morgan’s law, then cancel the two complements on each set."
      ],
      [
        "Which is equivalent to A ∩ (B ∪ C)?",
        [
          "(A∩B) ∪ (A∩C)",
          "(A∪B) ∩ (A∪C)",
          "(A∩B) ∩ C",
          "A ∪ (B∩C)"
        ],
        0,
        "An element must be in A and in at least one of B or C. That gives the union of the two intersections."
      ]
    ],
    "9": [
      [
        "Of 50 students, 28 take A and 21 take B. If 10 take neither, how many take both?",
        [
          "7",
          "8",
          "9",
          "11"
        ],
        2,
        "The union contains 50−10=40. The overlap is 28+21−40=9."
      ],
      [
        "Of 56 students, 32 take A, 25 take B and 14 take both. How many take exactly one?",
        [
          "15",
          "29",
          "43",
          "14"
        ],
        1,
        "A only is 32−14=18. B only is 25−14=11. Add the disjoint regions to get 29."
      ],
      [
        "In a survey, 18 respondents chose only A, 12 only B and 9 both. What is |A ∪ B|?",
        [
          "30",
          "21",
          "39",
          "48"
        ],
        2,
        "The three counts are already disjoint, so add 18+12+9=39 without subtracting the overlap again."
      ]
    ],
    "23": [
      [
        "In three sets, |A∩B|=12, |A∩C|=9, |B∩C|=8, and |A∩B∩C|=5. How many belong to exactly two sets?",
        [
          "14",
          "19",
          "24",
          "29"
        ],
        0,
        "Remove the triple overlap from each inclusive pair count: (12−5)+(9−5)+(8−5)=14."
      ],
      [
        "For |A|=25, |B|=20, |C|=18, pairwise intersections 8, 7 and 6, and triple intersection 3, how many belong to at least two?",
        [
          "12",
          "15",
          "18",
          "21"
        ],
        1,
        "Exactly two gives 8+7+6−3×3=12. Add the triple group once to obtain 15."
      ],
      [
        "A survey of 70 has |A|=30, |B|=25, |C|=20, pairwise intersections 10, 8 and 7, and triple intersection 4. How many are in none?",
        [
          "12",
          "14",
          "16",
          "20"
        ],
        2,
        "The union is 30+25+20−10−8−7+4=54. Therefore 70−54=16 are outside all three."
      ]
    ]
  },
  "subjective": {
    "1": [
      [
        "Sketch a two-set Venn diagram",
        "Of 48 students, 27 take A, 22 take B, and 10 take both. Sketch or list the four region counts and give the number taking exactly one.",
        "Put 10 in the overlap. A only=17 and B only=12 (1 mark for both). The union is 39, so 9 take neither (1 mark). Exactly one=17+12=29 (1 mark)."
      ],
      [
        "Explain a set identity",
        "Show using membership that A − (B ∪ C) = (A − B) ∩ (A − C).",
        "An element on the left is in A (1). It is outside both B and C by De Morgan’s law (1). This means it belongs to both differences, and the reasoning reverses (1)."
      ]
    ],
    "3": [
      [
        "Fill a three-set Venn diagram",
        "Of 80 students, 36 take A, 30 take B, and 27 take C. Pairwise counts are |A∩B|=12, |A∩C|=10 and |B∩C|=9, including the 4 in all three. Give the seven internal region counts, then find how many take exactly one, exactly two, and none.",
        "Put 4 in all three (1 mark). Pair-only regions are AB=8, AC=6 and BC=5 (1 mark). Single-only regions are A=18, B=13 and C=12 (1 mark). Exactly one=43 and exactly two=19 (1 mark). The union is 66, so 14 take none (1 mark)."
      ],
      [
        "Prove an identity and use its Venn region",
        "Prove A − (B − C) = (A − B) ∪ (A ∩ C). Then U={1,…,10}, A={2,4,6,8,10}, B={3,4,5,6,7} and C={6,8,9}. List the elements in the region.",
        "For x∈A, exclusion from B−C means ¬(x∈B and x∉C) (1 mark). This is x∉B or x∈C (1 mark). Distribute membership in A to obtain (A−B) ∪ (A∩C), and the steps reverse (1 mark). A−B={2,8,10} and A∩C={6,8} (1 mark). Their union is {2,6,8,10} (1 mark)."
      ]
    ]
  }
};
