globalThis.mth202FullLectures = [
  [
    "Mathematical induction",
    [
      "To prove P(n) for every integer n≥1 by induction, which steps suffice?",
      [
        "Prove only P(1)",
        "Prove P(1) and P(k) ⇒ P(k+1) for every k≥1",
        "Check P(1) through P(10)",
        "Assume P(k+1) and prove P(k)"
      ],
      1,
      "The base starts the chain, and the forward step reaches each successive integer."
    ],
    [
      "In an induction proof of 1+3+…+(2n−1)=n², which term is added in the step from k to k+1?",
      [
        "2k−1",
        "k+1",
        "2k+1",
        "2k+2"
      ],
      2,
      "The next odd term is 2(k+1)−1=2k+1, and k²+2k+1=(k+1)²."
    ],
    [
      "Assuming 1+2+…+k=k(k+1)/2, what is the sum after adding the next term?",
      [
        "k(k+2)/2",
        "(k+1)(k+2)/2",
        "k(k+1)/2+1",
        "(k+1)²"
      ],
      1,
      "Add k+1 and factor: k(k+1)/2+(k+1)=(k+1)(k+2)/2."
    ]
  ],
  [
    "Induction for divisibility",
    [
      "Which rewrite uses the inductive claim that 3 divides 4ᵏ−1 to prove 3 divides 4ᵏ⁺¹−1?",
      [
        "4(4ᵏ−1)+3",
        "4(4ᵏ−1)+1",
        "(4ᵏ−1)+4",
        "4(4ᵏ−1)−1"
      ],
      0,
      "4(4ᵏ−1)+3=4ᵏ⁺¹−1. Both terms are multiples of 3 under the hypothesis."
    ],
    [
      "Assume 7 divides 8ᵏ−1. Which expression proves the next power minus one is divisible by 7?",
      [
        "8(8ᵏ−1)+1",
        "7(8ᵏ−1)+8",
        "8(8ᵏ−1)+7",
        "8ᵏ−2"
      ],
      2,
      "8(8ᵏ−1)+7=8ᵏ⁺¹−1, with each term divisible by 7."
    ],
    [
      "To show 2 divides 5ⁿ−1, what remains after writing 5ᵏ⁺¹−1 as 5(5ᵏ−1) plus a constant?",
      [
        "0",
        "2",
        "4",
        "5"
      ],
      2,
      "The remainder is 5−1=4. Adding it to a multiple of 2 preserves divisibility."
    ]
  ],
  [
    "Methods of proof",
    [
      "Which integer disproves “every positive integer has an even square”?",
      [
        "2",
        "3",
        "4",
        "6"
      ],
      1,
      "3 is positive and 3²=9 is odd. One counterexample disproves the universal statement."
    ],
    [
      "For a direct proof that the sum of two odd integers is even, how should you begin?",
      [
        "Let them be 2a and 2b.",
        "Let both integers equal 1.",
        "Assume their sum is odd.",
        "Let them be 2a+1 and 2b+1 for integers a,b."
      ],
      3,
      "Their sum is 2(a+b+1), which is even for all integer a and b."
    ],
    [
      "Which general calculation proves the product of two odd integers is odd?",
      [
        "(2a+1)(2b+1)=2(2ab+a+b)+1",
        "1×3=3",
        "(2a)(2b)=4ab",
        "(2a+1)+(2b+1)=2(a+b+1)"
      ],
      0,
      "The product has the form twice an integer plus one, so it is odd."
    ]
  ],
  [
    "Proof by contradiction",
    [
      "To prove “there is no smallest positive real number” by contradiction, what do you assume first?",
      [
        "Every positive real is an integer.",
        "There is a smallest positive real number x.",
        "There is a largest positive real.",
        "All positive reals are less than 1."
      ],
      1,
      "Assume a smallest positive real x exists. Then x/2 is positive and smaller, contradicting the assumption."
    ],
    [
      "Assuming a largest integer N exists, which expression immediately contradicts the assumption?",
      [
        "N−1",
        "N",
        "N+1",
        "−N"
      ],
      2,
      "N+1 is an integer larger than N."
    ],
    [
      "A contradiction proof rules out the existence of an even integer n whose square is odd. What is the contradiction?",
      [
        "n²=4k² is even and was assumed odd.",
        "An even integer can be written as 2k+1.",
        "n²=n.",
        "n must be zero."
      ],
      0,
      "Writing n=2k gives n²=4k², which is even. This contradicts the assumption that it is odd."
    ]
  ],
  [
    "Algorithms and loop invariants",
    [
      "A loop starts with total=0 and adds i for i=1,2,3,4. What is its final total?",
      [
        "4",
        "6",
        "10",
        "16"
      ],
      2,
      "The running totals are 1, 3, 6, and 10."
    ],
    [
      "During a loop that sums a list, what is a useful invariant after processing k items?",
      [
        "The sum is always zero.",
        "The sum equals the total of the first k items.",
        "All items have already been processed.",
        "k equals the total sum."
      ],
      1,
      "Initialization uses the empty sum. Each iteration adds the next item, preserving this statement."
    ],
    [
      "Start x=1. Repeat twice: multiply x by 2, then add 1. What is x?",
      [
        "4",
        "5",
        "6",
        "7"
      ],
      3,
      "The two updates are 1→3→7. The order of the operations matters."
    ]
  ],
  [
    "Division algorithm",
    [
      "Write 37=5q+r with 0≤r<5. Find (q,r).",
      [
        "(6,7)",
        "(7,2)",
        "(8,−3)",
        "(5,12)"
      ],
      1,
      "37=5×7+2, and 2 lies in the required remainder range."
    ],
    [
      "Write −17=5q+r with 0≤r<5. Find (q,r).",
      [
        "(−3,−2)",
        "(−4,−3)",
        "(−4,3)",
        "(−3,2)"
      ],
      2,
      "−17=5(−4)+3. A negative remainder is outside the stipulated range."
    ],
    [
      "Write −26=7q+r with 0≤r<7. Which remainder is correct?",
      [
        "2",
        "−5",
        "5",
        "1"
      ],
      0,
      "Use q=−4: −26=−28+2. The remainder is 2."
    ]
  ],
  [
    "Combinatorics",
    [
      "A menu offers 3 main courses and 4 desserts. How many main-and-dessert pairs are possible?",
      [
        "7",
        "12",
        "16",
        "24"
      ],
      1,
      "Each of 3 mains can be followed by any of 4 desserts, so multiply."
    ],
    [
      "A code has one of 5 letters followed by one of 3 digits and one of 2 symbols. How many codes are possible?",
      [
        "10",
        "15",
        "30",
        "60"
      ],
      2,
      "The independent stages have 5, 3, and 2 choices. Their product is 30."
    ],
    [
      "A student picks either one of 6 science books or one of 4 history books, then one of 3 notebooks. How many outcomes are there?",
      [
        "18",
        "24",
        "27",
        "30"
      ],
      3,
      "The book categories are disjoint, so add 6+4 before multiplying by 3."
    ]
  ],
  [
    "Permutations",
    [
      "How many ways can 5 distinct books be arranged in a row?",
      [
        "25",
        "60",
        "120",
        "125"
      ],
      2,
      "There are 5×4×3×2×1=120 orders."
    ],
    [
      "How many ordered first, second and third places can 7 contestants fill?",
      [
        "21",
        "35",
        "210",
        "343"
      ],
      2,
      "The choices are 7, then 6, then 5, so the answer is 210."
    ],
    [
      "How many 2-character arrangements can be formed from 6 distinct symbols with no repetition?",
      [
        "12",
        "15",
        "30",
        "36"
      ],
      2,
      "Order matters. The first position has 6 choices and the second has 5."
    ]
  ],
  [
    "Combinations",
    [
      "How many unordered pairs can be selected from 6 people?",
      [
        "12",
        "15",
        "30",
        "36"
      ],
      1,
      "There are 6×5 ordered choices. Each pair was counted twice, so divide by 2."
    ],
    [
      "How many 3-person committees can be formed from 7 people?",
      [
        "21",
        "35",
        "42",
        "210"
      ],
      1,
      "Choose 3 of 7 without ordering them: (7×6×5)/(3×2×1)=35."
    ],
    [
      "How many 4-person groups from 8 people contain a specified person?",
      [
        "28",
        "35",
        "56",
        "70"
      ],
      1,
      "Fix that person and choose 3 of the remaining 7, giving 35."
    ]
  ],
  [
    "k-combinations",
    [
      "From 5 science books and 4 arts books, how many selections contain exactly two science books and one arts book?",
      [
        "14",
        "20",
        "40",
        "60"
      ],
      2,
      "Choose 2 of 5 in 10 ways, then independently choose 1 of 4. The product is 40."
    ],
    [
      "How many 3-person groups from 4 teachers and 5 students contain exactly one teacher?",
      [
        "20",
        "30",
        "40",
        "60"
      ],
      2,
      "Choose the teacher in 4 ways and the student pair in 10 ways, giving 40."
    ],
    [
      "How many 4-person groups from 5 teachers and 4 students contain two of each?",
      [
        "16",
        "24",
        "40",
        "60"
      ],
      3,
      "Choose a teacher pair in 10 ways and a student pair in 6 ways. Multiply to obtain 60."
    ]
  ],
  [
    "Tree diagrams",
    [
      "A tree has 2 first-stage branches, each followed by 3 branches. How many complete paths are there?",
      [
        "5",
        "6",
        "8",
        "9"
      ],
      1,
      "Every first branch gives 3 paths, so the tree has 2×3=6 leaves."
    ],
    [
      "After outcome A a tree has 4 leaves, and after outcome B it has 2 leaves. How many total outcomes does it show?",
      [
        "2",
        "4",
        "6",
        "8"
      ],
      2,
      "The A and B paths are disjoint, so add the leaf counts."
    ],
    [
      "A tree begins with 3 choices. The numbers of second-stage branches are 2, 4 and 5. How many leaves are there?",
      [
        "9",
        "11",
        "15",
        "40"
      ],
      1,
      "Add the different numbers of continuations: 2+4+5=11."
    ]
  ],
  [
    "Inclusion–exclusion",
    [
      "If |A|=18, |B|=12 and |A∩B|=5, what is |A∪B|?",
      [
        "20",
        "25",
        "30",
        "35"
      ],
      1,
      "Add 18+12, then subtract the 5 elements counted twice."
    ],
    [
      "Three set sizes total 50, their three pairwise overlaps total 15, and the triple overlap is 4. What is the union size?",
      [
        "31",
        "35",
        "39",
        "46"
      ],
      2,
      "Subtract pair overlaps, then add the triple overlap back: 50−15+4=39."
    ],
    [
      "Among 60 people, 24 are in A, 28 in B and 12 in both. How many are in neither?",
      [
        "8",
        "12",
        "20",
        "32"
      ],
      2,
      "The union contains 24+28−12=40, leaving 20 people outside."
    ]
  ],
  [
    "Probability",
    [
      "A fair die is rolled once. What is the probability of a number greater than 4?",
      [
        "1/6",
        "1/3",
        "1/2",
        "2/3"
      ],
      1,
      "The favorable outcomes are 5 and 6, so the probability is 2/6=1/3."
    ],
    [
      "A bag has 3 red and 5 blue counters. One is chosen uniformly. What is the probability of red?",
      [
        "3/5",
        "3/8",
        "5/8",
        "5/3"
      ],
      1,
      "There are 3 favorable counters out of 8 equally likely choices."
    ],
    [
      "A fair coin is tossed twice. What is the probability of exactly one head?",
      [
        "1/4",
        "1/3",
        "1/2",
        "3/4"
      ],
      2,
      "HT and TH are two of the four equally likely outcomes."
    ]
  ],
  [
    "Laws of probability",
    [
      "If P(A)=0.4, P(B)=0.5 and P(A∩B)=0.2, find P(A∪B).",
      [
        "0.2",
        "0.5",
        "0.7",
        "0.9"
      ],
      2,
      "The addition law gives 0.4+0.5−0.2=0.7."
    ],
    [
      "If the probability of at least one success is 0.72, what is the probability of no successes?",
      [
        "0.18",
        "0.28",
        "0.72",
        "1"
      ],
      1,
      "Having no successes is the complement of having at least one. Subtract from 1."
    ],
    [
      "Disjoint events A and B have probabilities 0.23 and 0.35. Find P(A∪B).",
      [
        "0.12",
        "0.42",
        "0.50",
        "0.58"
      ],
      3,
      "The events have no overlap, so their probabilities add to 0.58."
    ]
  ],
  [
    "Conditional probability",
    [
      "If P(A∩B)=0.18 and P(B)=0.6, find P(A|B).",
      [
        "0.108",
        "0.18",
        "0.3",
        "0.42"
      ],
      2,
      "Restrict to B and divide: P(A|B)=P(A∩B)/P(B)=0.18/0.6=0.3."
    ],
    [
      "Of 20 students taking B, 8 also take A. A student is chosen from those taking B. What is the chance they take A?",
      [
        "1/5",
        "2/5",
        "3/5",
        "4/5"
      ],
      1,
      "The conditioning group has 20 students, with 8 favorable choices. 8/20=2/5."
    ],
    [
      "A fair die shows an even number. What is the conditional probability it exceeds 3?",
      [
        "1/3",
        "1/2",
        "2/3",
        "5/6"
      ],
      2,
      "The restricted outcomes are {2,4,6}. Two of these exceed 3."
    ]
  ],
  [
    "Random variables",
    [
      "X is 0 with probability 1/4 and 4 with probability 3/4. What is E[X]?",
      [
        "1",
        "2",
        "3",
        "4"
      ],
      2,
      "The probability-weighted mean is 0×(1/4)+4×(3/4)=3."
    ],
    [
      "X takes 1 and 3 with equal probability. What is Var(X)?",
      [
        "0",
        "1",
        "2",
        "5"
      ],
      1,
      "The mean is 2. Both squared deviations from 2 are 1, so their average is 1."
    ],
    [
      "X takes values 0, 1 and 2 with probabilities 0.2, 0.3 and 0.5. Find E[X].",
      [
        "0.8",
        "1.0",
        "1.3",
        "1.8"
      ],
      2,
      "Compute 0×0.2+1×0.3+2×0.5=1.3."
    ]
  ],
  [
    "Introduction to graphs",
    [
      "An undirected graph has 8 edges. What is the sum of the vertex degrees?",
      [
        "8",
        "12",
        "16",
        "32"
      ],
      2,
      "Each edge contributes one degree at each end, so it contributes two in total."
    ],
    [
      "How many edges does the complete simple graph K₅ have?",
      [
        "5",
        "10",
        "15",
        "20"
      ],
      1,
      "Each unordered pair of distinct vertices contributes one edge. Choose 2 out of 5."
    ],
    [
      "A simple graph on 4 vertices has degrees 3, 2, 2, 1. How many edges does it have?",
      [
        "3",
        "4",
        "5",
        "8"
      ],
      1,
      "The degree sum is 8. Divide by 2 to count each edge once."
    ]
  ],
  [
    "Paths and circuits",
    [
      "In a graph with edges AB, BC and CD only, what is the length of the path A–B–C–D?",
      [
        "2",
        "3",
        "4",
        "5"
      ],
      1,
      "Path length counts edges, and the path uses AB, BC and CD."
    ],
    [
      "Which sequence is a circuit in the triangle with edges AB, BC and CA?",
      [
        "A–B–C",
        "A–C",
        "A–B–C–A",
        "A–B"
      ],
      2,
      "It returns to A and follows the three edges exactly once."
    ],
    [
      "A connected undirected graph has exactly two vertices of odd degree. What does it admit?",
      [
        "An Euler trail with different endpoints",
        "An Euler circuit",
        "No Euler trail",
        "A closed trail using every edge twice as the required Euler trail"
      ],
      0,
      "An Euler trail starts at one odd vertex and ends at the other. An Euler circuit would require every degree to be even."
    ]
  ],
  [
    "Graph matrices",
    [
      "In the adjacency matrix of a simple undirected graph, what does a 1 in row A and column C mean?",
      [
        "A and C are adjacent.",
        "A has degree 1.",
        "C has degree 1.",
        "A and C are the same vertex."
      ],
      0,
      "The entry records whether the row vertex and column vertex have an edge between them."
    ],
    [
      "For A–B–C, which adjacency matrix uses order A,B,C?",
      [
        "[[0,1,1],[1,0,1],[1,1,0]]",
        "[[0,1,0],[1,0,1],[0,1,0]]",
        "[[1,0,0],[0,1,0],[0,0,1]]",
        "[[0,0,1],[0,0,1],[1,1,0]]"
      ],
      1,
      "Only AB and BC are edges. Put ones at both ordered positions for each edge."
    ],
    [
      "A simple undirected graph has a 0–1 adjacency matrix containing 14 ones. How many edges are there?",
      [
        "7",
        "12",
        "14",
        "28"
      ],
      0,
      "Every edge appears twice in the symmetric matrix, so 14/2=7."
    ]
  ],
  [
    "Graph isomorphism",
    [
      "Which quantity must agree for two isomorphic graphs?",
      [
        "Their vertex names",
        "Their drawings",
        "Their degree multisets",
        "Their left-to-right vertex order"
      ],
      2,
      "An isomorphism preserves adjacency and therefore preserves the degree of each corresponding vertex."
    ],
    [
      "Can a path on four vertices be isomorphic to a star on four vertices?",
      [
        "Yes, because both have three edges",
        "Yes, because both are connected",
        "No, because their edge counts differ",
        "No, because only the star has a degree-3 vertex"
      ],
      3,
      "The path has maximum degree 2 and the star has maximum degree 3, so their degree multisets differ."
    ],
    [
      "Which map is an isomorphism from path A–B–C to path 1–2–3?",
      [
        "A→2, B→1, C→3",
        "A→1, B→3, C→2",
        "A→3, B→2, C→1",
        "A→2, B→3, C→1"
      ],
      2,
      "Map the middle vertex B to 2 and the endpoints to either 1 or 3. This preserves both edges."
    ]
  ],
  [
    "Planar graphs",
    [
      "A connected planar drawing has 6 vertices and 8 edges. How many faces does it have, including the outer face?",
      [
        "2",
        "3",
        "4",
        "5"
      ],
      2,
      "Euler's formula V−E+F=2 gives F=2−6+8=4."
    ],
    [
      "Can a simple planar graph on 5 vertices have 10 edges?",
      [
        "Yes, because every graph on 5 vertices is planar",
        "Yes, since the limit is 2V",
        "No, since a simple planar graph with V≥3 has E≤3V−6",
        "No, because planar graphs have no cycles"
      ],
      2,
      "The planar bound is 3×5−6=9. Ten edges exceed it."
    ],
    [
      "A connected planar drawing has 8 vertices and 5 faces including the outer face. How many edges does it have?",
      [
        "9",
        "11",
        "12",
        "13"
      ],
      1,
      "Rearrange Euler's formula to E=V+F−2=8+5−2=11."
    ]
  ],
  [
    "Trees",
    [
      "How many edges does a tree on 9 vertices have?",
      [
        "7",
        "8",
        "9",
        "10"
      ],
      1,
      "Every finite tree has exactly one fewer edge than vertices."
    ],
    [
      "Which property characterizes a finite undirected tree?",
      [
        "It is connected and acyclic.",
        "It is disconnected and acyclic.",
        "It has a cycle through every vertex.",
        "Every vertex has degree two."
      ],
      0,
      "A tree is a connected, acyclic graph, so every pair of vertices is joined by a unique simple path."
    ],
    [
      "What happens when one edge is removed from a tree?",
      [
        "It gains a cycle.",
        "It stays connected.",
        "It splits into two components.",
        "It splits into as many components as it has vertices."
      ],
      2,
      "The removed edge lay on the unique path between its endpoints. Removing it disconnects those two sides."
    ]
  ],
  [
    "Spanning trees",
    [
      "What must a spanning tree of a connected graph with 10 vertices contain?",
      [
        "All 10 vertices and 9 edges",
        "All 10 vertices and 10 edges",
        "9 vertices and 8 edges",
        "Every edge of the original graph"
      ],
      0,
      "It spans all vertices and is a tree, so it needs exactly 10−1=9 edges."
    ],
    [
      "How can a spanning tree be obtained from a connected cycle graph C₅?",
      [
        "Delete one vertex.",
        "Delete any one edge.",
        "Add a diagonal.",
        "Delete any two edges."
      ],
      1,
      "One edge removal breaks the sole cycle while keeping all five vertices connected."
    ],
    [
      "A connected graph has 7 vertices and 11 edges. How many edges must be removed to leave a spanning tree?",
      [
        "3",
        "4",
        "5",
        "6"
      ],
      2,
      "The spanning tree retains 7−1=6 edges, so 11−6=5 edges are removed."
    ]
  ]
];
