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
    ],
    [
      "An induction claim starts at n=4. If the only step proved is P(k) ⇒ P(k+2), what follows from P(4) alone?",
      [
        "P(n) for even n≥4",
        "P(n) for odd n≥5",
        "P(n) only for n=4",
        "P(n) for all n≥4"
      ],
      3,
      "P(4) gives P(6), then P(8), and so on. A separate odd base case would be needed to reach the odd integers."
    ],
    [
      "Suppose 1·1!+⋯+k·k!=(k+1)!−1. Which identity closes the next induction step?",
      [
        "(k+1)!+(k+1)!=(k+2)!",
        "k!+(k+1)!=(k+2)!",
        "(k+1)!−1+(k+1)(k+1)!=(k+2)!−1",
        "(k+1)!−1+(k+2)!=(k+2)!−1"
      ],
      2,
      "The new summand is (k+1)(k+1)!. Factoring (k+1)! leaves (k+2)(k+1)!−1=(k+2)!−1."
    ],
    [
      "Inside a fixed universe, which rule first rewrites (A₁∩⋯∩Aₖ∩Aₖ₊₁)ᶜ in an inductive proof of De Morgan’s law?",
      [
        "(A₁∩⋯∩Aₖ)ᶜ ∩ Aₖ₊₁ᶜ",
        "(A₁∩⋯∩Aₖ)ᶜ ∪ Aₖ₊₁ᶜ",
        "(A₁∪⋯∪Aₖ)ᶜ ∪ Aₖ₊₁ᶜ",
        "(A₁∩⋯∩Aₖ) ∪ Aₖ₊₁ᶜ"
      ],
      1,
      "Apply the two-set law to the intersection of the first k sets and the last set. The induction hypothesis then changes the first complement to a union of complements."
    ],
    [
      "If a recursive sequence starts at a₀=2 and satisfies aₙ₊₁=3aₙ, which step proves aₙ=2·3ⁿ by induction?",
      [
        "aₖ₊₁=3(2·3ᵏ)=2·3ᵏ⁺¹",
        "aₖ₊₁=2·3ᵏ+3",
        "aₖ₊₁=3+2·3ᵏ⁺¹",
        "aₖ₊₁=2·3ᵏ"
      ],
      0,
      "The proposed formula gives 2 at n=0. Assuming it at k and using the recurrence multiplies by 3, yielding the formula at k+1."
    ]
  ],
  [
    "Induction for divisibility and inequalities",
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
      "The added constant is 5−1=4. Adding it to a multiple of 2 preserves divisibility."
    ],
    [
      "To prove 2ⁿ≥n+1 for n≥0 by induction, which chain correctly advances the inequality?",
      [
        "2ᵏ⁺¹≥2(k+1)≥k+2",
        "2ᵏ⁺¹≥k+1≥k+2",
        "2ᵏ⁺¹=2ᵏ+1>k+2",
        "2ᵏ⁺¹≤2(k+1)≤k+2"
      ],
      0,
      "The base is 2⁰=1. Multiply the hypothesis by 2 and use 2k+2≥k+2 because k≥0."
    ],
    [
      "Assume k³−k is divisible by 6. How does (k+1)³−(k+1) differ from k³−k?",
      [
        "By 3k², which is always divisible by 6",
        "By 6k+1, which is divisible by 6",
        "By k(k+1), which is always divisible by 6",
        "By 3k(k+1), which is divisible by 6"
      ],
      3,
      "Subtract the two expressions to get 3k²+3k. One of k and k+1 is even, so 3k(k+1) is divisible by 6."
    ],
    [
      "For x≥−1, why does multiplying the inductive hypothesis (1+x)ᵏ≥1+kx by 1+x help prove (1+x)ᵏ⁺¹≥1+(k+1)x?",
      [
        "The direction reverses and cancels kx²",
        "Expansion gives exactly 1+(k+1)x for every x",
        "The direction stays the same and expansion adds kx²≥0",
        "The direction stays the same because x is always positive"
      ],
      2,
      "Since 1+x≥0, the inequality is preserved. The product is 1+(k+1)x+kx² and the final term is nonnegative. The n=1 case is equality."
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
    ],
    [
      "Which value disproves “if an integer is divisible by 6, it is divisible by 4”?",
      [
        "12",
        "18",
        "24",
        "36"
      ],
      1,
      "18=6·3, but 18 leaves remainder 2 on division by 4. A counterexample must satisfy the hypothesis and violate the conclusion."
    ],
    [
      "How can you directly prove that the difference of two rational numbers is rational?",
      [
        "Write a/b−c/d=(ad−bc)/(bd) with b,d nonzero",
        "Check 1/2−1/3 and generalize",
        "Subtract numerators and denominators separately",
        "Assume the difference is irrational and stop there"
      ],
      0,
      "The numerator and denominator are integers because a,b,c,d are integers, and bd is nonzero. That is the definition of a rational number."
    ],
    [
      "How do you write a direct proof that if d divides a and b, then d divides 3a−2b?",
      [
        "Show a and b are both even.",
        "Assume the desired conclusion holds.",
        "Divide a and b by 3 and 2, respectively.",
        "Set a=dx and b=dy, then factor d from 3a−2b."
      ],
      3,
      "For integers x and y, 3a−2b=d(3x−2y). Since 3x−2y is an integer, the definition of divisibility applies."
    ]
  ],
  [
    "Contradiction and contraposition",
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
    ],
    [
      "What is the contrapositive of “if n² is even, then n is even”?",
      [
        "If n² is odd, then n is odd.",
        "If n is even, then n² is even.",
        "If n is odd, then n² is odd.",
        "If n² is even, then n is odd."
      ],
      2,
      "The contrapositive reverses and negates both clauses. For n=2k+1, n²=2(2k²+2k)+1, so the contrapositive holds."
    ],
    [
      "In the standard contradiction proof for √2, write √2=a/b in lowest terms. If a²=2b² forces a even, what comes next?",
      [
        "Writing a=2k gives b²=k², so b=k.",
        "Writing a=2k gives b²=2k², so b is even too.",
        "a is even, which alone contradicts lowest terms.",
        "a²=2b² makes b odd."
      ],
      1,
      "Substitute a=2k and divide by 2. Both a and b must be even, contradicting the assumption that the fraction is in lowest terms."
    ]
  ],
  [
    "Algorithm correctness and loop invariants",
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
    ],
    [
      "A maximum-finding algorithm starts with best=A[0]. What input condition is needed for this first step?",
      [
        "A is sorted in descending order.",
        "All items are positive.",
        "A contains exactly two items.",
        "A contains at least one item."
      ],
      3,
      "The algorithm must be able to read A[0]. Nonemptiness is a precondition; returning a maximum of A is the postcondition."
    ],
    [
      "An algorithm scans A from left to right and updates best to the larger of best and the next item. What does its invariant imply at termination?",
      [
        "best is the last item even when it is small",
        "best is the original first item",
        "best is the maximum of all of A",
        "best equals the sum of A"
      ],
      2,
      "After each processed prefix, best is its maximum. At termination the processed prefix is the entire list, giving the postcondition."
    ],
    [
      "A loop runs while i<n and increases integer i by 1 each time, starting at i=0 for n≥0. Which quantity proves termination?",
      [
        "i², which increases until n²",
        "n−i, a nonnegative integer that decreases by 1 until zero",
        "n+i, which starts at n",
        "n, which stays constant"
      ],
      1,
      "A loop invariant can give partial correctness. Here n−i strictly decreases while the guard holds, so the loop must terminate."
    ]
  ],
  [
    "Product loops, division and the Euclidean algorithm",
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
    ],
    [
      "Start product=1 and multiply it by each of the first k numbers in 1,2,…,n. What is the loop invariant after k iterations?",
      [
        "product=k!",
        "product=k²",
        "product=n! for every k",
        "product=k(k+1)/2"
      ],
      0,
      "The initial empty product is 0!=1. Multiplying k! by k+1 establishes the invariant for the next iteration."
    ],
    [
      "Use repeated division to find gcd(84,30). What is the last nonzero remainder?",
      [
        "24",
        "12",
        "0",
        "6"
      ],
      3,
      "84=2·30+24, 30=1·24+6, and 24=4·6+0. Replacing a pair by divisor and remainder preserves the common divisors, so the gcd is 6."
    ],
    [
      "A loop computes a·b by starting total=0 and repeatedly adding a while decrementing a counter from b to 0, where b≥0. What stays equal to a·b?",
      [
        "total − a·counter",
        "total + counter",
        "total + a·counter",
        "a·total + counter"
      ],
      2,
      "Each update raises total by a and lowers a·counter by a. Initially the expression is a·b; at termination counter=0, so total=a·b."
    ]
  ],
  [
    "Counting rules",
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
    ],
    [
      "At a fair, a visitor chooses exactly one activity from 5 workshops or 4 separate exhibits. How many choices are there?",
      [
        "20",
        "9",
        "5",
        "1"
      ],
      1,
      "The two cases do not overlap and the visitor chooses one activity. The sum rule gives 5+4=9."
    ],
    [
      "How many three-digit positive integers have distinct digits and end in 0?",
      [
        "72",
        "81",
        "90",
        "56"
      ],
      0,
      "The last digit is fixed. The hundreds digit has 9 choices and the tens digit has 8 remaining nonzero choices. Multiply to get 72."
    ]
  ],
  [
    "Ordered samples and permutations",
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
    ],
    [
      "A spinner has 4 different labels and is spun 3 times. How many ordered results are possible?",
      [
        "24",
        "12",
        "64",
        "4"
      ],
      2,
      "Order matters and labels can recur, so each position has four options and there are 4³=64 outcomes."
    ],
    [
      "Four distinct people line up. In how many orders are Mina and Sara adjacent?",
      [
        "6",
        "12",
        "8",
        "24"
      ],
      1,
      "Treat Mina and Sara as one block, giving 3! orders for the block and the other two people. The block has two internal orders, so 3!·2=12."
    ],
    [
      "How many ordered ways can four places be filled from five distinct objects without replacement?",
      [
        "120",
        "625",
        "20",
        "5"
      ],
      0,
      "The first place has 5 choices, then 4, 3 and 2. Equivalently, the count is P(5,4)=5!/(5−4)!=120."
    ]
  ],
  [
    "Combinations and selections with repetition",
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
    ],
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
    ],
    [
      "How many ways can you choose 4 scoops from 3 flavors if scoops of a given flavor are identical and flavors can repeat?",
      [
        "12",
        "81",
        "4",
        "15"
      ],
      3,
      "Represent the counts with 4 stars and 2 dividers. Choosing positions for the dividers gives C(6,2)=15 unordered selections."
    ],
    [
      "How many ways can you choose 6 pastries from 4 types if order is irrelevant, repetition is allowed, and every type must be chosen?",
      [
        "15",
        "20",
        "10",
        "4"
      ],
      2,
      "First assign one pastry of each type, leaving two. Distribute those two among four types in C(2+4−1,4−1)=C(5,3)=10 ways."
    ],
    [
      "Why is C(9,3) equal to C(9,6)?",
      [
        "Both groups can be ordered in the same number of ways.",
        "Each chosen group of 3 determines a unique complementary group of 6.",
        "Choosing 3 requires taking every person.",
        "Each chosen group of 3 determines two groups of 6."
      ],
      1,
      "Taking the complement gives a bijection and is its own inverse, so both group sizes occur equally often."
    ]
  ],
  [
    "Partitions and permutations with repeated items",
    [
      "Six distinct students form a labeled Group A of 2 and Group B of 4. How many assignments are possible?",
      [
        "15",
        "30",
        "60",
        "720"
      ],
      0,
      "Choose the two members of Group A in C(6,2)=15 ways. The four remaining students automatically form Group B."
    ],
    [
      "How many ways can six distinct people be divided into two unlabeled groups of three?",
      [
        "20",
        "30",
        "40",
        "10"
      ],
      3,
      "C(6,3)=20 counts both orders of every pair of groups. Divide by 2! to get 10 partitions."
    ],
    [
      "How many distinct arrangements are there of the letters in BANANA?",
      [
        "120",
        "180",
        "60",
        "720"
      ],
      2,
      "There are six letters, including three identical As and two identical Ns. Divide 6! by 3!·2! to account for those repeated copies."
    ],
    [
      "Eight distinct students are divided into unlabeled groups of sizes 2, 2 and 4. How many partitions are possible?",
      [
        "420",
        "210",
        "70",
        "105"
      ],
      1,
      "First choose the group of four in 70 ways. The remaining four split into two pairs in C(4,2)/2=3 ways. Multiply 70·3=210."
    ]
  ],
  [
    "Tree diagrams and inclusion–exclusion",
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
    ],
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
    ],
    [
      "A café offers 4 fillings for its toasted sandwich and 3 for its wrap. One of the 4 sandwich fillings is unavailable on Fridays. How many format–filling outcomes are available that day?",
      [
        "7",
        "6",
        "9",
        "12"
      ],
      1,
      "The tree has a toasted branch with 4−1=3 leaves and a wrap branch with 3. The formats are distinct, so total the leaves."
    ],
    [
      "How many integers from 1 to 60 inclusive are divisible by 4 or by 6?",
      [
        "20",
        "25",
        "15",
        "5"
      ],
      0,
      "There are 15 multiples of 4 and 10 of 6. Five multiples of lcm(4,6)=12 appear in both sets, so the union has 15+10−5=20 integers."
    ]
  ],
  [
    "Pigeonhole principle, floor and ceiling",
    [
      "What is the minimum number of people needed to guarantee two were born on the same day of the week?",
      [
        "7",
        "14",
        "8",
        "15"
      ],
      2,
      "With seven people there could be one birthday on each weekday. An eighth person forces two into the same one of the seven days."
    ],
    [
      "Which pair gives ⌊−2.4⌋ and ⌈−2.4⌉, respectively?",
      [
        "(−2,−3)",
        "(−3,−2)",
        "(−2,−2)",
        "(−3,−3)"
      ],
      1,
      "The floor is the greatest integer at most −2.4, which is −3. The ceiling is the least integer at least −2.4, which is −2."
    ],
    [
      "When 29 books are shared among 6 shelves, at least one shelf has how many books at minimum?",
      [
        "5",
        "4",
        "6",
        "7"
      ],
      0,
      "The generalized pigeonhole principle gives ⌈29/6⌉=5. At most 4 per shelf could hold only 24 books, while a distribution of 5,5,5,5,5,4 attains the bound."
    ],
    [
      "What is the smallest number of selections from distinct integers that guarantees at least four selected values have the same remainder modulo 5?",
      [
        "15",
        "20",
        "6",
        "16"
      ],
      3,
      "There are five remainder classes. With 15 distinct integers it is possible to have three in each; selecting 16 forces a fourth in at least one class."
    ]
  ],
  [
    "Sample spaces, events and classical probability",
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
    ],
    [
      "Two distinguishable fair dice are rolled. What is the probability their sum is 9?",
      [
        "1/6",
        "1/12",
        "1/18",
        "1/9"
      ],
      3,
      "There are 36 equally likely ordered outcomes. The four favorable pairs are (3,6), (4,5), (5,4) and (6,3), giving 4/36=1/9."
    ],
    [
      "Two counters are drawn together from a bag of 4 red and 3 blue counters. What is the probability that both are red?",
      [
        "4/7",
        "3/7",
        "2/7",
        "4/9"
      ],
      2,
      "There are C(7,2)=21 equally likely pairs and C(4,2)=6 red pairs. Divide 6 by 21 to get 2/7."
    ],
    [
      "Which assignment of probabilities to three mutually exclusive, exhaustive outcomes is possible?",
      [
        "(−0.1,0.4,0.7)",
        "(0.1,0.3,0.6)",
        "(0.2,0.2,0.5)",
        "(0.4,0.4,0.4)"
      ],
      1,
      "The probabilities of the individual outcomes must be nonnegative and sum to 1. Only (0.1,0.3,0.6) satisfies both conditions."
    ]
  ],
  [
    "Probability laws and inclusion–exclusion",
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
    ],
    [
      "If P(A)=0.55, P(B)=0.45 and P(A∪B)=0.8, what is the chance exactly one occurs?",
      [
        "0.60",
        "0.20",
        "0.80",
        "1.00"
      ],
      0,
      "The overlap is 0.55+0.45−0.8=0.20. Exactly one occurs in the union with the overlap excluded, so subtract 0.20 from 0.80."
    ],
    [
      "For events A, B and C, the single-event probabilities sum to 1.20, the pairwise intersections sum to 0.40 and the triple intersection has probability 0.05. Find P(A∪B∪C).",
      [
        "0.80",
        "0.75",
        "0.95",
        "0.85"
      ],
      3,
      "Add the single-event probabilities, subtract each pair overlap, and add the triple intersection once. The result is 1.20−0.40+0.05=0.85."
    ],
    [
      "On a fair die, let A be the event of getting at least 4 and B the event of getting exactly 5. What is P(B∪A)?",
      [
        "2/3",
        "1/6",
        "1/2",
        "5/6"
      ],
      2,
      "Every outcome in B is already in A, so the union is A. Its three outcomes are 4, 5 and 6, giving 3/6=1/2."
    ]
  ],
  [
    "Conditional probability and independent events",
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
    ],
    [
      "If P(A)=0.5, P(B)=0.4 and P(A∩B)=0.2, what is true?",
      [
        "A and B are disjoint.",
        "A and B are independent.",
        "A requires B.",
        "A and B are complements."
      ],
      1,
      "0.5·0.4=0.20 matches the intersection, so the events are independent. An overlap of 0.20 also rules out disjointness."
    ],
    [
      "A bag contains 5 red and 3 blue counters. What is the probability of drawing red then blue without replacement?",
      [
        "15/56",
        "15/64",
        "3/14",
        "5/14"
      ],
      0,
      "The first draw is red with probability 5/8. Given red first, there are 3 blue among the 7 left, so multiply 5/8 by 3/7."
    ],
    [
      "If A and B are disjoint and both have positive probability, what is P(A|B)?",
      [
        "P(A)",
        "P(B)",
        "1",
        "0"
      ],
      3,
      "Their intersection is empty. P(A|B)=0/P(B)=0, which differs from the positive P(A); the events cannot be independent."
    ]
  ],
  [
    "Random variables, distributions and moments",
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
    ],
    [
      "Let X be the number of heads in two independent fair tosses. Which probabilities correspond to X=0, 1, 2, in that order?",
      [
        "(1/3,1/3,1/3)",
        "(1/2,1/4,1/4)",
        "(1/4,1/2,1/4)",
        "(1/4,1/4,1/2)"
      ],
      2,
      "TT gives zero, HT and TH give one, and HH gives two. Each individual outcome has probability 1/4."
    ],
    [
      "A random variable takes −1, 0 and 3 with probabilities 1/4, p and 1/2. What is p?",
      [
        "1/2",
        "1/4",
        "0",
        "3/4"
      ],
      1,
      "All probabilities are nonnegative and must sum to 1. The two known terms sum to 3/4, leaving p=1/4."
    ],
    [
      "X equals 0, 2 or 4 with probabilities 1/4, 1/2 and 1/4. What is its variance?",
      [
        "2",
        "1",
        "4",
        "6"
      ],
      0,
      "E[X]=2 and E[X²]=0+4/2+16/4=6. Hence Var(X)=6−2²=2."
    ],
    [
      "A game pays a net gain of 5 points with probability 1/4 and a net loss of 2 points with probability 3/4. What is the expected net result per game?",
      [
        "A gain of 1/4 point",
        "A gain of 3 points",
        "A loss of 2 points",
        "A loss of 1/4 point"
      ],
      3,
      "Weight the signed outcomes: 5·(1/4)+(−2)·(3/4)=(5−6)/4=−1/4. Over many games, the average is expected to be negative."
    ]
  ],
  [
    "Graph terminology, degrees and graph types",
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
    ],
    [
      "An undirected graph has a loop at A and two parallel edges from A to B. What is the degree of A?",
      [
        "3",
        "2",
        "5",
        "4"
      ],
      3,
      "The loop contributes two ends at A and each parallel edge contributes one, giving 2+1+1=4."
    ],
    [
      "How many edges does the complete bipartite graph K₃,₄ have?",
      [
        "7",
        "21",
        "12",
        "6"
      ],
      2,
      "Each of three vertices is connected to each of four vertices in the other part. There are no edges within a part."
    ],
    [
      "Which sequence cannot be the degrees of an undirected graph?",
      [
        "3,2,2,1",
        "3,2,2,2",
        "2,2,2,0",
        "1,1,1,1"
      ],
      1,
      "Every edge contributes two to the total degree. The first sum is 9, which is odd; the other sequences can be realized by small simple graphs."
    ],
    [
      "Which pair of vertices in a simple graph with edges AB and BC are adjacent to B?",
      [
        "A and C",
        "A and B",
        "B and C",
        "Only C"
      ],
      0,
      "Two vertices are adjacent when joined by an edge. AB links B to A and BC links B to C."
    ]
  ],
  [
    "Walks, connectivity, Euler and Hamilton circuits",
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
    ],
    [
      "In a triangle ABC with an extra edge AD, how should A–B–C–A–D be classified?",
      [
        "An open trail that is not a simple path",
        "A simple path",
        "A closed circuit",
        "Not a walk"
      ],
      0,
      "All four edges are distinct, so this is a trail. A repeats, making it unsuitable as a simple path, and it ends at D, so it is open."
    ],
    [
      "A graph consists of two disjoint triangles. What stops it from having an Euler circuit through all its edges?",
      [
        "Each vertex has odd degree.",
        "A triangle contains too few edges.",
        "It has too many even vertices.",
        "There is no connection between the two components."
      ],
      3,
      "All degrees are 2, but a single walk cannot cross between disconnected triangles. Even degrees alone do not establish an Euler circuit."
    ],
    [
      "Two triangles ABC and ADE share only A. What kind of circuit can visit the whole graph under the corresponding Euler or Hamilton rules?",
      [
        "A Hamilton circuit only",
        "Both kinds",
        "An Euler circuit only",
        "Neither kind"
      ],
      2,
      "All degrees are even, and A–B–C–A–D–E–A uses every edge once. A Hamilton circuit would have to pass through A again to join the two triangles, which repeats a vertex."
    ],
    [
      "Can a connected graph whose four vertices all have degree 3 have an Euler trail?",
      [
        "Yes, since it is connected.",
        "No, an Euler trail allows at most two odd-degree vertices.",
        "Yes, any starting vertex works.",
        "Yes, every edge can be used once in a closed walk."
      ],
      1,
      "Every visit along an Euler trail pairs an arrival with a departure except possibly at its two endpoints. Four odd-degree vertices cannot be accommodated."
    ]
  ],
  [
    "Adjacency and incidence matrices",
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
    ],
    [
      "For vertices A,B,C and edges e₁=AB, e₂=AC, what is row A of the vertex-by-edge incidence matrix?",
      [
        "[1,0]",
        "[1,1]",
        "[0,1]",
        "[0,0]"
      ],
      1,
      "The row for A records which of the two edges touch A. Both do, so both entries are 1."
    ],
    [
      "In the triangle A–B–C–A, what is entry (A,B) of the square of its adjacency matrix?",
      [
        "1",
        "0",
        "2",
        "3"
      ],
      0,
      "The entry counts two-edge walks from A to B. A–C–B is the only one, since the simple graph has no loops."
    ],
    [
      "In a vertex-by-edge incidence matrix with a loop represented by 1 at its vertex, two columns are both [0,1,1]ᵀ. What do those columns describe?",
      [
        "Two loops at the second vertex",
        "One loop at each of the last two vertices",
        "An edge from the first to the third vertex",
        "Two parallel edges joining the second and third vertices"
      ],
      3,
      "Each column has two nonzero entries, so each joins the same two distinct vertices. Separate columns represent separate edges."
    ]
  ],
  [
    "Graph isomorphism and invariants",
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
    ],
    [
      "Can a 6-cycle be isomorphic to two disjoint triangles if both graphs have six degree-2 vertices?",
      [
        "Yes, equal degree sequences always suffice.",
        "No, because the number of edges differs.",
        "No, because only the 6-cycle is connected.",
        "Yes, since each vertex has two neighbors."
      ],
      2,
      "An isomorphism preserves the existence of paths between vertices. Equal degrees and edge counts do not account for connected components."
    ],
    [
      "Two 6-vertex graphs each consist of a 4-cycle and two attached leaves. In one graph the leaves attach at adjacent cycle vertices, in the other they attach at opposite vertices. Which fact rules out isomorphism?",
      [
        "The two graphs have different vertex counts.",
        "The degree-3 vertices are adjacent in only one graph.",
        "The two graphs have different degree multisets.",
        "Only one graph has a cycle."
      ],
      1,
      "The degree-3 vertices are precisely the attachment points. An isomorphism must send those vertices to each other and preserve their adjacency, which is impossible here."
    ],
    [
      "If f is an isomorphism from G to H and g is an isomorphism from H to J, what gives an isomorphism from G to J?",
      [
        "g ∘ f",
        "f ∘ g",
        "f⁻¹ alone",
        "g⁻¹ alone"
      ],
      0,
      "First f maps vertices from G to H, then g maps them to J. The composition is a bijection preserving adjacency in both directions. This proves transitivity."
    ]
  ],
  [
    "Planarity and graph coloring",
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
    ],
    [
      "What is the smallest number of colors needed to color the vertices of cycle C₅ so neighbors have different colors?",
      [
        "1",
        "2",
        "5",
        "3"
      ],
      3,
      "Alternating two colors around an odd cycle leaves the first and last vertices with the same color. Color four consecutive vertices alternately and use a third color on the fifth."
    ],
    [
      "Why can K₃,₃ not have a planar drawing?",
      [
        "Its 9 edges exceed the general planar bound 3·6−6=12.",
        "It has an odd cycle.",
        "Its 9 edges exceed the bipartite planar bound 2·6−4=8.",
        "Its vertices have unequal degrees."
      ],
      2,
      "In a planar drawing of K₃,₃, each face would have length at least 4 because the graph is simple, bipartite and has no bridges. So 4F≤2E. Combining with Euler’s formula gives E≤2V−4, violated by 9 edges."
    ],
    [
      "Five regions must be colored so that regions sharing a border have different colors. Four regions are pairwise adjacent and the fifth touches only one of those four. What is the minimum number of colors?",
      [
        "3",
        "4",
        "5",
        "2"
      ],
      1,
      "Model regions as vertices and shared borders as edges. The four pairwise adjacent regions require four distinct colors. The fifth can reuse any color different from its sole neighbor."
    ],
    [
      "If a graph contains a 4-clique and you exhibit a proper 4-coloring, what is its chromatic number?",
      [
        "4",
        "3",
        "5",
        "It cannot be determined"
      ],
      0,
      "A 4-clique forces at least four colors. A valid four-coloring shows that four suffice."
    ],
    [
      "What does the four-color theorem guarantee about the chromatic number of a simple planar graph?",
      [
        "It is exactly 4.",
        "It is always at most 3.",
        "It is at least 4.",
        "It is at most 4."
      ],
      3,
      "A planar graph can be properly vertex-colored with at most four colors. A triangle uses three, while planar K₄ requires all four."
    ]
  ],
  [
    "Forests, rooted trees and binary trees",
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
    ],
    [
      "An acyclic graph has 12 vertices and 9 edges. How many connected components does this forest have?",
      [
        "3",
        "2",
        "4",
        "9"
      ],
      0,
      "Each tree component has one fewer edge than vertices. Summing gives E=V−components, so the number of components is 12−9=3."
    ],
    [
      "In a rooted tree with edges RA, RB, AC and CD, what is its height if root R is at level 0?",
      [
        "2",
        "4",
        "5",
        "3"
      ],
      3,
      "Vertex D lies on the deepest root path R–A–C–D. The path length is three edges, so the height is 3."
    ],
    [
      "A full binary tree has 6 internal vertices. How many leaves does it have?",
      [
        "6",
        "12",
        "7",
        "13"
      ],
      2,
      "Each internal vertex has two children, so there are 12 edges. The tree has 13 vertices altogether, of which 13−6=7 are leaves."
    ],
    [
      "In the binary expression tree for (a+b)·(c−d), what are the root and the two child operators, in order?",
      [
        "+, ·, −",
        "·, +, −",
        "−, +, ·",
        "·, −, +"
      ],
      1,
      "The final operation is multiplication, so it labels the root. Its left subtree represents a+b and its right subtree represents c−d."
    ],
    [
      "A full binary tree has 8 leaves. How many edges does it have?",
      [
        "14",
        "7",
        "15",
        "16"
      ],
      0,
      "With 8 leaves, there are 8−1=7 internal vertices. Each internal vertex contributes exactly two edges to its children, for 14 edges in total."
    ]
  ],
  [
    "Spanning trees and minimum spanning tree algorithms",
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
    ],
    [
      "The edges AB, BC, AC and CD have weights 1, 2, 3 and 4, respectively. After Kruskal’s algorithm accepts AB and BC, which edge does it accept next?",
      [
        "AC",
        "CD",
        "AB",
        "No further edge"
      ],
      1,
      "AC would close the cycle A–B–C–A, so Kruskal skips it. CD brings in D and produces a spanning tree of weight 1+2+4=7."
    ],
    [
      "Edge weights are AB=4, AC=7, BC=1, BD=3 and CD=2. Starting at A, in what order does Prim’s algorithm add edges?",
      [
        "AB, BC, CD",
        "BC, CD, AB",
        "AB, BD, CD",
        "AC, BC, AB"
      ],
      0,
      "First AB is the cheaper edge leaving A. Then BC is cheapest across the new cut, and CD is cheapest from the tree to the remaining vertex D."
    ],
    [
      "For the cycle C₄, a Laplacian cofactor is det([[2,−1,0],[−1,2,−1],[0,−1,2]]). How many spanning trees does it give?",
      [
        "2",
        "0",
        "8",
        "4"
      ],
      3,
      "Expanding along the first row gives 2(4−1)−2=4. The matrix-tree theorem identifies the cofactor with the spanning tree count. Equivalently, remove any one of the four cycle edges."
    ],
    [
      "A graph contains two connected groups joined by a single bridge of weight 12. All other edges have weight under 12. What must any minimum spanning tree do?",
      [
        "Exclude the bridge because it is heaviest",
        "Replace the bridge with two internal edges",
        "Include the weight-12 bridge",
        "Include every internal edge"
      ],
      2,
      "Every spanning tree must reach both groups. The bridge is the only edge across the cut, so it is mandatory regardless of weight."
    ],
    [
      "What is the result of removing an edge from a cycle in a connected graph?",
      [
        "The graph always separates into two components.",
        "The graph remains connected.",
        "One endpoint is deleted.",
        "Every other cycle is destroyed."
      ],
      1,
      "The rest of that cycle still provides a path between the removed edge’s endpoints. Any route using the removed edge can use the alternate path instead, so connectivity is preserved."
    ]
  ]
];
