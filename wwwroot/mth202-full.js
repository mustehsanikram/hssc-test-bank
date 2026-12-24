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

// Draw one written question from each pool, in increasing difficulty.
globalThis.mth202FinalWritten = [
  [3, "Proof and induction · Lectures 23–26", [
    ["Prove that the sum of three odd integers is odd. Give one counterexample to the statement that the sum of three integers is always odd.","Write the three odd integers as 2a+1, 2b+1 and 2c+1 for integers a,b,c (1 mark).\nTheir sum is 2(a+b+c+1)+1, so it is odd (1 mark).\nAs a counterexample to the broader claim, 2+4+6=12 is even (1 mark)."],
    ["Prove that the product of an even integer and any integer is even. Give a counterexample to the claim that the product of any two integers is even.","Write the even factor as 2k for some integer k, and call the other factor m (1 mark).\nThen (2k)m=2(km); km is an integer, so the product is even (1 mark).\nFor the broader claim take 3·5=15, which is odd (1 mark)."],
    ["Prove that the difference of two odd integers is even. Give a counterexample to the claim that the difference of any two integers is even.","Write the odd integers as 2a+1 and 2b+1 (1 mark).\nTheir difference is 2(a−b), an integer multiple of 2 (1 mark).\nFor the broader claim take 5−2=3, which is odd (1 mark)."],
    [
      "A student wants to prove 1+3+⋯+(2n−1)=n² for n≥1. Verify the base case n=1. Assuming the formula at n=k, identify the term added to reach n=k+1 and simplify the new sum.",
      "At n=1, the left side is 1 and the right side is 1²=1 (1 mark).\n" +
      "The new term is 2(k+1)−1=2k+1 (1 mark).\n" +
      "Add it to the assumed sum k². The result is k²+2k+1=(k+1)², the required next case (1 mark)."
    ],
    [
      "Let a₀=4 and aₙ₊₁=aₙ+3 for n≥0. Check the proposed formula aₙ=4+3n at n=0 and a₁. Then show how the case at k implies the case at k+1.",
      "The formula gives a₀=4 and a₁=7, matching the starting value and first update (1 mark).\n" +
      "Assume aₖ=4+3k and use aₖ₊₁=aₖ+3 (1 mark).\n" +
      "Then aₖ₊₁=4+3k+3=4+3(k+1), so the formula holds at k+1 (1 mark)."
    ],
    [
      "A proof verifies P(2) and proves P(k) implies P(k+2) for every k≥2. Which indices does that reach? What extra base case would let the proof cover every integer n≥2? Explain.",
      "Starting at 2, the proof reaches 2, 4, 6, and every subsequent even integer (1 mark).\n" +
      "Verify P(3) as a separate base case for the odd integers (1 mark).\n" +
      "The same step then reaches 3, 5, 7, and all later odd integers. Together the two chains cover every n≥2 (1 mark)."
    ],
    [
      "To prove that 5 divides 6ⁿ−1 for every integer n≥1, check the base case and express 6ᵏ⁺¹−1 in terms of 6ᵏ−1. Finish the induction step.",
      "At n=1, 6−1=5, which is divisible by 5 (1 mark).\n" +
      "Assume 5 divides 6ᵏ−1 for an arbitrary k≥1. Rewrite 6ᵏ⁺¹−1=6(6ᵏ−1)+5 (1 mark).\n" +
      "The first term is a multiple of 5 by the hypothesis, and the second is 5. Their sum is divisible by 5, completing the step (1 mark)."
    ],
    [
      "Show by induction that n²≥2n for every integer n≥2. In the step, compare the amount added to the two sides when n increases from k to k+1.",
      "At n=2, both sides are 4 (1 mark).\n" +
      "Assume k²≥2k for an arbitrary k≥2. The square increases by 2k+1 and the right side increases by 2 (1 mark).\n" +
      "Since 2k+1≥2, (k+1)²=k²+2k+1≥2k+2=2(k+1). This proves the next case (1 mark)."
    ],
    [
      "Let a₀=2 and aₙ₊₁=aₙ+2(n+1). Check aₙ=2+n(n+1) at n=0, then prove the step from k to k+1.",
      "The formula gives a₀=2+0·1=2 as required (1 mark).\n" +
      "Assume aₖ=2+k(k+1). The recurrence adds 2(k+1), so aₖ₊₁=2+k(k+1)+2(k+1) (1 mark).\n" +
      "Factor to obtain 2+(k+1)(k+2), exactly the formula at k+1 (1 mark)."
    ],
    [
      "For n≥1, let Sₙ=3+9+15+⋯+(6n−3). Prove by induction that Sₙ=3n² and use the formula to state a divisor of every Sₙ.",
      "For n=1, S₁=3=3·1² (1 mark).\n" +
      "If Sₖ=3k², add the next term 6(k+1)−3=6k+3. Then Sₖ₊₁=3k²+6k+3=3(k+1)² (1 mark).\n" +
      "Induction gives Sₙ=3n² for all n≥1, so every Sₙ is divisible by 3 (1 mark)."
    ],
    [
      "Give a direct proof that if integers a and b are both divisible by 4, then a+b is divisible by 4.",
      "Write a=4r and b=4s for integers r and s (1 mark).\n" +
      "Then a+b=4r+4s=4(r+s) (1 mark).\n" +
      "Since r+s is an integer, a+b is a multiple of 4 (1 mark)."
    ],
    [
      "Use contradiction to show that two consecutive integers cannot both be even.",
      "Suppose n and n+1 are both even. Then n=2r and n+1=2s for integers r and s (1 mark).\n" +
      "Subtract the equations to get 1=2(s−r) (1 mark).\n" +
      "The right side is even but 1 is odd. The contradiction rules out two consecutive even integers (1 mark)."
    ],
    [
      "Prove by contraposition that if n² is odd, then the integer n is odd. State the contrapositive before proving it.",
      "The contrapositive is: if n is even, then n² is even (1 mark).\n" +
      "Write n=2k for an integer k. Then n²=4k²=2(2k²), which is even (1 mark).\n" +
      "An implication and its contrapositive are logically equivalent, so the original claim follows (1 mark)."
    ],
    [
      "Disprove the claim that n²+n+3 is prime for every positive integer n. Show that your example meets the hypothesis and fails the conclusion.",
      "Choose n=2, which is a positive integer (1 mark).\n" +
      "Then n²+n+3=2²+2+3=9 (1 mark).\n" +
      "Since 9=3·3, the result is composite. This one admissible value disproves the universal claim (1 mark)."
    ]
  ]],
  [3, "Algorithms, counting, probability and graphs · Lectures 27–45", [
    ["A class can choose one of 4 workshops and then one of 3 time slots. How many workshop–slot pairs exist? If 13 learners each choose one pair, what repetition is guaranteed?","By the product rule there are 4·3=12 pairs (1 mark).\nUse the 12 pairs as pigeonholes and the 13 learners as pigeons (1 mark).\nAt least two learners choose the same pair because 13 exceeds 12 (1 mark)."],
    ["A badge uses one of 5 shapes and one of 4 colors. How many distinct badges exist? What is the minimum number of badges needed to guarantee at least two identical badges? Justify the minimum.","There are 5·4=20 distinct badges (1 mark).\nWith 20 badges it is possible to choose each type once (1 mark).\nWith 21 badges, the pigeonhole principle forces a repeated type (1 mark)."],
    ["Eight students can each choose one of 3 project topics. What is the largest number of students that the count alone guarantees have chosen the same topic? Show that your guarantee cannot be improved.","If at most two students chose each topic, there would be at most 3·2=6 students (1 mark).\nThus some topic has at least ⌈8/3⌉=3 students (1 mark).\nA distribution of 3,3,2 attains that bound, so four are not guaranteed (1 mark)."],
    [
      "A study group has five topics to choose from. A student must select two distinct topics and may present the two topics in either order. How many selections are possible? How many ordered presentations are possible? Explain the difference.",
      "There are 5·4=20 ordered presentations (1 mark).\n" +
      "Each unordered selection is counted twice, once in each order, so there are 20/2=10 selections (1 mark).\n" +
      "A selection records only the two topics; a presentation records which comes first (1 mark)."
    ],
    [
      "In a club, 16 students play chess, 11 play badminton, and 5 play both. If the club has 30 students, find how many play at least one of the two games and how many play neither. Explain why you subtract the overlap.",
      "Adding 16+11 counts each of the 5 students in both games twice (1 mark).\n" +
      "The union contains 16+11−5=22 students (1 mark).\n" +
      "Of the 30 club members, 30−22=8 play neither (1 mark)."
    ],
    [
      "A fair die is rolled once and a fair coin is tossed once. Count the sample space, then find the probability of an even number and a head occurring together.",
      "Each of six die results can be paired with either coin result, giving 6·2=12 equally likely outcomes (1 mark).\n" +
      "The favorable outcomes are (2,H), (4,H) and (6,H), so there are three (1 mark).\n" +
      "The probability is 3/12=1/4 (1 mark)."
    ],
    [
      "In a simple undirected graph, all five vertices are joined to every other vertex. How many edges are there? What is the degree of each vertex? Use the sum of degrees to check the edge count.",
      "An edge is an unordered pair of distinct vertices, giving C(5,2)=10 edges (1 mark).\n" +
      "Each vertex has degree 4 because it neighbors all four other vertices (1 mark).\n" +
      "The degree sum is 5·4=20. Each edge contributes twice, so the degree sum confirms 20/2=10 edges (1 mark)."
    ],
    [
      "An undirected graph has edges AB, BC, CD, DE, EA, and AC. Find its odd-degree vertices, give an Euler trail, and give a Hamilton path.",
      "A and C each have degree 3. B, D, and E have degree 2, so A and C are the two odd-degree vertices (1 mark).\n" +
      "A–B–C–D–E–A–C uses every edge once. It is an Euler trail from A to C (1 mark).\n" +
      "A–B–C–D–E visits every vertex once, so it is a Hamilton path (1 mark)."
    ],
    [
      "Draw a pentagon ABCDE and add diagonals AC and AD inside it. Explain why this drawing is planar. Find the number of faces, including the outside face, and the number of bounded faces.",
      "Draw a convex pentagon. The two diagonals share endpoint A and have no interior crossing, so the drawing is planar (1 mark).\n" +
      "With V=5 and E=7, Euler’s formula V−E+F=2 gives F=4 (1 mark).\n" +
      "One face is outside the pentagon. The remaining three are bounded (1 mark)."
    ],
    [
      "Vertices A,B,C,D,E,F form a six-cycle in that order. Add vertex G with a single edge BG. Give a proper coloring using the fewest colors and justify the minimum.",
      "Color A,C,E,G with color 1 and B,D,F with color 2 (1 mark).\n" +
      "Every cycle edge joins opposite colors, and BG also joins opposite colors. Thus the coloring is proper (1 mark).\n" +
      "The endpoints of any edge, such as AB, require distinct colors, so two is the minimum (1 mark)."
    ],
    [
      "The graph has edges AB, BC, CA, and CD. Give a spanning tree, name the edge that must occur in every spanning tree, and find how many spanning trees the graph has.",
      "One spanning tree uses AB, BC, and CD. It reaches all four vertices without a cycle (1 mark).\n" +
      "CD is the only edge incident to D, so every spanning tree must include it (1 mark).\n" +
      "Exactly one of the three triangle edges must be removed. Each choice leaves a spanning tree, giving three in total (1 mark)."
    ],
    [
      "A fair die is rolled once. Given that its result is greater than 2, find the probability the result is even.",
      "The condition restricts the sample space to {3,4,5,6} (1 mark).\n" +
      "Two of these equally likely results, 4 and 6, are even (1 mark).\n" +
      "The conditional probability is 2/4=1/2 (1 mark)."
    ],
    [
      "A fair coin is tossed and a fair die is rolled independently. Let A be getting heads and B be getting at least 5 on the die. Find P(A), P(B), and P(A∩B). Verify the independence using your results.",
      "There are two equally likely coin outcomes, so P(A)=1/2. The favorable die results for B are 5 and 6, so P(B)=2/6=1/3 (1 mark).\n" +
      "Of 12 equally likely pairs, only (H,5) and (H,6) satisfy both events. Thus P(A∩B)=2/12=1/6 (1 mark).\n" +
      "The product P(A)P(B)=(1/2)(1/3)=1/6 equals P(A∩B), confirming independence (1 mark)."
    ],
    [
      "A spinner awards 0 points with probability 1/2, 2 points with probability 1/4, and 6 points with probability 1/4. Find the expected score per spin.",
      "Multiply each score by its probability (1 mark).\n" +
      "The three contributions are 0·(1/2)=0, 2·(1/4)=1/2, and 6·(1/4)=3/2 (1 mark).\n" +
      "Add the contributions to obtain E[X]=2 points (1 mark)."
    ],
    [
      "A variable X takes values 2 and 6 with probability 1/2 each. Find its mean and its variance using squared deviations from the mean.",
      "The mean is E[X]=(2+6)/2=4 (1 mark).\n" +
      "The squared deviations from 4 are (2−4)²=4 and (6−4)²=4 (1 mark).\n" +
      "Their probability-weighted average is Var(X)=(1/2)·4+(1/2)·4=4 (1 mark)."
    ],
    [
      "Eight runners finish a race with no ties. How many different orders are possible for the first three places? Explain why the same three runners can give more than one outcome.",
      "Choose the first-place runner in 8 ways, the second in 7 ways, and the third in 6 ways (1 mark).\n" +
      "The product rule gives 8·7·6=336 finishing orders (1 mark).\n" +
      "Swapping the places of two runners changes who receives each place, so order matters (1 mark)."
    ],
    [
      "A committee of three is chosen from seven students, with no roles assigned. Find the number of committees by starting with the ordered count.",
      "There are 7·6·5=210 ordered lists of three distinct students (1 mark).\n" +
      "Each committee appears in 3!=6 orders, because its members have no assigned roles (1 mark).\n" +
      "The number of committees is 210/6=35 (1 mark)."
    ],
    [
      "Between 1 and 30 inclusive, how many integers are divisible by 3 or 5? Explain how you handle integers that meet both conditions.",
      "There are ⌊30/3⌋=10 multiples of 3 and ⌊30/5⌋=6 multiples of 5 (1 mark).\n" +
      "Integers divisible by both are multiples of 15. There are two, 15 and 30 (1 mark).\n" +
      "They were counted twice in 10+6, so subtract them once to get 14 (1 mark)."
    ],
    [
      "A class has 25 students. What is the largest number of students you can guarantee share a birth month? Give a distribution showing why you cannot guarantee more.",
      "With at most two students per month, 12 months could hold at most 24 students (1 mark).\n" +
      "So at least one birth month has three or more students (1 mark).\n" +
      "A distribution of three students in one month and two in each of the other eleven has 25 students and no month with four, so the guarantee is exactly three (1 mark)."
    ],
    [
      "Start with i=0 and total=0. Repeat three times: increase i by 1, then add 4 to total. List the state after each iteration and state a loop invariant relating total to i.",
      "The states (i,total) after the iterations are (1,4), (2,8), and (3,12) (1 mark).\n" +
      "At the start and after every iteration, total=4i (1 mark).\n" +
      "It holds initially because 0=4·0. Increasing i by 1 and total by 4 preserves the equality (1 mark)."
    ],
    [
      "Use the division algorithm to write 58=9q+r with 0≤r<9. Find q and r and explain why increasing q by one would fail.",
      "The largest multiple of 9 at most 58 is 9·6=54, so q=6 (1 mark).\n" +
      "The remainder is 58−54=4, and 0≤4<9 (1 mark).\n" +
      "Using q=7 gives 58−63=−5, which is outside the required range (1 mark)."
    ],
    [
      "Use the Euclidean algorithm to find gcd(52,20). Show every division and identify which remainder gives the answer.",
      "52=2·20+12 (1 mark).\n" +
      "20=1·12+8 and 12=1·8+4 (1 mark).\n" +
      "The final division is 8=2·4+0. The last nonzero remainder is 4, so gcd(52,20)=4 (1 mark)."
    ],
    [
      "Start with x=14 and q=0. While x≥4, replace x by x−4 and q by q+1. Give the final pair (q,x) and explain what stays constant.",
      "The successive x values after subtraction are 10, 6, and 2. The loop stops at (q,x)=(3,2) (1 mark).\n" +
      "The value 4q+x stays equal to 14. Each step adds 4 to 4q and subtracts 4 from x (1 mark).\n" +
      "At termination 0≤x<4, so 14=4·3+2 is the quotient–remainder form (1 mark)."
    ],
    [
      "A simple undirected graph has vertices A,B,C and edges AB and BC. Write its adjacency matrix in order A,B,C and use row B to list B’s neighbors.",
      "The diagonal entries are zero because there are no loops (1 mark).\n" +
      "The rows are [0,1,0], [1,0,1], and [0,1,0]. Each edge gives a 1 in both directions (1 mark).\n" +
      "The 1s in row B are in columns A and C, so its neighbors are A and C (1 mark)."
    ],
    [
      "A triangle has vertices A,B,C and edges e1=AB, e2=BC, e3=CA. Write its incidence matrix with vertices as rows and edges as columns. Explain column e2.",
      "An entry is 1 when the row vertex is an endpoint of the column edge, and 0 otherwise (1 mark).\n" +
      "The rows for A,B,C are [1,0,1], [1,1,0], and [0,1,1] (1 mark).\n" +
      "Column e2 is [0,1,1] from top to bottom because e2 joins B to C (1 mark)."
    ],
    [
      "Graph G has edges AB and BC. Graph H has edges 1–3 and 2–3. Give an isomorphism and explain why the middle vertex of G must map to a specific vertex of H.",
      "B has degree 2. Only vertex 3 in H has degree 2, so B must map to 3 (1 mark).\n" +
      "One bijection is A→1, B→3, C→2 (1 mark).\n" +
      "It sends AB to 1–3 and BC to 3–2, and the nonedge AC to the nonedge 1–2 (1 mark)."
    ],
    [
      "An adjacency matrix of a simple undirected graph has rows [0,1,1], [1,0,0], and [1,0,0] in order P,Q,R. List the edges and find every vertex’s degree.",
      "The first row joins P to Q and R, and the entry for Q,R is zero (1 mark).\n" +
      "The edges are PQ and PR. The matching entries below the diagonal describe the same edges (1 mark).\n" +
      "The row sums yield degree 2 for P and degree 1 each for Q and R (1 mark)."
    ],
    [
      "A forest has 10 vertices and 7 edges. Find its number of connected components. Explain why a forest with c components has c fewer edges than vertices.",
      "Each component is a tree, so a component with v vertices has v−1 edges, including a one-vertex component (1 mark).\n" +
      "Adding the edge counts subtracts 1 for each component, so E=V−c (1 mark).\n" +
      "Therefore c=10−7=3 (1 mark)."
    ],
    [
      "A tree has edges RA, RB, AC, AD, and BE and is rooted at R. Find the parent of E, the leaves, and the height. Use the number of edges from the root as the depth.",
      "The route from R to E is R–B–E, so E’s parent is B (1 mark).\n" +
      "The vertices with no children are C, D, and E (1 mark).\n" +
      "These leaves are all at depth 2, and no vertex is deeper. The height is 2 (1 mark)."
    ],
    [
      "A full binary tree has four internal vertices. Every internal vertex has exactly two children. Use the edge count to find the total number of vertices and the number of leaves.",
      "The four internal vertices contribute two child edges each, giving E=8 (1 mark).\n" +
      "A tree has one more vertex than edge, so V=9 (1 mark).\n" +
      "Subtract the four internal vertices to get 9−4=5 leaves (1 mark)."
    ],
    [
      "Describe the expression tree for 8−(2×3) using the root and the ordered children of each operator. Evaluate the expression by working up from the leaves.",
      "The root is −, with left child 8 and a right subtree rooted at × (1 mark).\n" +
      "The × node has left child 2 and right child 3, giving 6 (1 mark).\n" +
      "The root subtracts its right result from its left result: 8−6=2 (1 mark)."
    ]
  ]],
  [3, "Algorithms, counting, probability and graphs · Lectures 27–45", [
    ["Find gcd(78,30) by repeated division. Identify the last nonzero remainder and explain why it gives the gcd.","78=2·30+18 and 30=1·18+12 (1 mark).\n18=1·12+6 and 12=2·6+0 (1 mark).\nReplacing a pair by its divisor and remainder preserves common divisors, so the last nonzero remainder, 6, is the gcd (1 mark)."],
    ["Write −41=6q+r with 0≤r<6. Then use repeated division to find gcd(41,6).","−41=6(−7)+1, so q=−7 and r=1 (1 mark).\nFor the positive inputs, 41=6·6+5 and 6=1·5+1 (1 mark).\nThen 5=5·1+0, so the last nonzero remainder and gcd is 1 (1 mark)."],
    ["Find gcd(105,45) by repeated division. Explain why replacing 105 by the first remainder leaves the common divisors unchanged.","105=2·45+15 (1 mark).\n45=3·15+0, so gcd(105,45)=15 (1 mark).\nA common divisor of 105 and 45 divides 15=105−2·45. Conversely, a common divisor of 45 and 15 divides 105=2·45+15 (1 mark)."],
    [
      "A loop starts with total=0 and processes i=1,2,3,4 in order, adding 2i. State a loop invariant after k iterations, explain how the update preserves it, and give the final total.",
      "After k iterations, total=2+4+⋯+2k=k(k+1); at k=0 the empty sum is 0 (1 mark).\n" +
      "The next update adds 2(k+1), giving k(k+1)+2(k+1)=(k+1)(k+2), so the statement is preserved (1 mark).\n" +
      "At termination k=4, so total=4·5=20 (1 mark)."
    ],
    [
      "Six distinct volunteers must form three unlabeled pairs. Count the possible groupings and explain your adjustment for the order of the pairs.",
      "Temporarily label the pairs. Their members can be chosen in C(6,2)·C(4,2)·C(2,2)=15·6·1=90 ways (1 mark).\n" +
      "For any unlabeled grouping, the three pairs can carry the labels in 3!=6 orders (1 mark).\n" +
      "Divide by that repeated count to get 90/6=15 unlabeled groupings (1 mark)."
    ],
    [
      "What is the smallest number of distinct integers needed to guarantee that at least five have the same remainder when divided by 6? Justify the guarantee and give a case showing that one fewer does not suffice.",
      "There are six remainder classes. Four per class can account for at most 6·4=24 integers (1 mark).\n" +
      "A set of 25 therefore forces at least five in one class (1 mark).\n" +
      "The integers 0 through 23 give exactly four in every class, so 24 do not suffice (1 mark)."
    ],
    [
      "Two four-cycles A–B–C–D–A and A–E–F–G–A share only A. Give an Euler circuit and a Hamilton path. Explain why there is no Hamilton circuit.",
      "A–B–C–D–A–E–F–G–A traverses each of the eight edges exactly once and returns to A (1 mark).\n" +
      "D–C–B–A–E–F–G traverses distinct vertices and visits all seven, so it is a Hamilton path (1 mark).\n" +
      "Removing A separates the cycles into two components. Removing A from any Hamilton circuit would leave a path through all six other vertices, which is impossible across the two components (1 mark)."
    ],
    [
      "A connected simple bipartite graph has 7 vertices and 11 edges, and every edge belongs to a cycle. If the graph were planar, how many faces would it have? Use the possible face lengths to decide whether a planar drawing exists.",
      "Euler’s formula would give F=2−7+11=6 (1 mark).\n" +
      "Each face would have boundary length at least four. A bipartite graph has no odd cycle, and the graph has neither parallel edges nor bridges that could give a face boundary of length two (1 mark).\n" +
      "Six faces would need at least 4·6=24 edge incidences, but counting each edge on its two sides gives only 2·11=22. The graph is nonplanar (1 mark)."
    ],
    [
      "A wheel consists of the four-cycle A–B–C–D–A and a hub O adjacent to the four rim vertices. Find its chromatic number. Give a coloring and explain why two colors cannot work.",
      "A and C can share color 1, while B and D share color 2 (1 mark).\n" +
      "Use color 3 on O. Every rim edge joins different colors, and O differs from every rim vertex (1 mark).\n" +
      "The triangle O–A–B–O needs three colors, so the chromatic number is exactly three (1 mark)."
    ],
    [
      "Let T be a spanning tree of a connected simple graph. Explain how adding an edge xy outside T can produce a different spanning tree, and state what this implies when the original graph is itself a tree.",
      "T has a unique path from x to y. Adding xy closes exactly one cycle with that path (1 mark).\n" +
      "Delete any other edge of that cycle. The remaining cycle edges still connect the removed edge’s endpoints, so the new subgraph stays connected. The only cycle is gone, giving a different spanning tree (1 mark).\n" +
      "If the original graph is a tree, every edge is needed for connectivity, so the graph itself is its unique spanning tree (1 mark)."
    ],
    [
      "A bag contains four red and two blue counters. Two are drawn in order without replacement. Find the probability both are red, and then find the probability the first was red given that the second was red.",
      "The probability of two reds is (4/6)(3/5)=2/5 (1 mark).\n" +
      "The second position is equally likely to hold any original counter, so the probability it is red is 4/6=2/3 (1 mark).\n" +
      "Divide the joint probability by the probability of the condition: (2/5)/(2/3)=3/5 (1 mark)."
    ],
    [
      "Events A and B are independent with P(A)=0.6 and P(B)=0.25. Find the probability that exactly one of A and B occurs. Show how you handle their overlap.",
      "Independence gives P(A∩B)=0.6·0.25=0.15 (1 mark).\n" +
      "The probability of A only is 0.6−0.15=0.45 and the probability of B only is 0.25−0.15=0.10 (1 mark).\n" +
      "The two one-event cases are disjoint, so their probabilities add to 0.55 (1 mark)."
    ],
    [
      "X is the number of heads in two independent tosses of a coin with P(H)=1/4. Use the outcome probabilities to find E[X].",
      "The probability of two heads is (1/4)²=1/16, and the probability of exactly one is 2(1/4)(3/4)=6/16 (1 mark).\n" +
      "The probability of no heads is (3/4)²=9/16, which contributes zero to the mean (1 mark).\n" +
      "The weighted sum is 0·9/16+1·6/16+2·1/16=1/2 (1 mark)."
    ],
    [
      "X takes −1, 1, and 3 with probabilities 1/4, 1/2, and 1/4. Find Var(X) using E[X²]−(E[X])².",
      "Compute E[X]=−1/4+1/2+3/4=1 (1 mark).\n" +
      "Compute E[X²]=1/4+1/2+9/4=3 (1 mark).\n" +
      "Subtract the square of the mean: Var(X)=3−1²=2 (1 mark)."
    ],
    [
      "Six distinct books are arranged in a row. Two specified books must be adjacent. Count the arrangements and explain how you account for the order of the adjacent books.",
      "Treat the two specified books as one block. The block and the four other books give five objects (1 mark).\n" +
      "Arrange these objects in 5!=120 ways (1 mark).\n" +
      "There are two orders within the block, giving 2·120=240 valid arrangements (1 mark)."
    ],
    [
      "Choose a four-person team from five beginners and four experienced players. How many teams have at least one experienced player? Show why subtracting the unwanted case works.",
      "There are C(9,4)=126 teams when experience is unrestricted (1 mark).\n" +
      "The only unwanted teams have no experienced player, so their four members are chosen from the five beginners in C(5,4)=5 ways (1 mark).\n" +
      "Subtract the unwanted teams to get 126−5=121 valid teams (1 mark)."
    ],
    [
      "Of 48 students, 21 take art, 19 take music and 16 take drama. There are 8 in art and music, 7 in art and drama, 6 in music and drama, and 3 in all three. Each pairwise count includes the three-way overlap. How many take at least one course, and how many take none?",
      "Add the single-course counts: 21+19+16=56 (1 mark).\n" +
      "Subtract the pairwise counts and add back the triple overlap, which otherwise has net count zero. The union is 56−8−7−6+3=38 (1 mark).\n" +
      "The other 48−38=10 students take none of the courses (1 mark)."
    ],
    [
      "What is the smallest number of integers selected from {1,2,…,20} that guarantees a pair with sum 21? Prove that one fewer can fail.",
      "Partition the integers into ten disjoint pairs (1,20),(2,19),…, (10,11), each with sum 21 (1 mark).\n" +
      "With 11 choices and ten pairs, the pigeonhole principle forces two choices into the same pair (1 mark).\n" +
      "Choosing all of 1 through 10 gives ten integers whose distinct pairs sum to at most 19. So 11 is the minimum (1 mark)."
    ],
    [
      "To count positive entries in a list, start with i=0 and count=0. At each iteration inspect the next entry, increase count if the entry is positive, and advance i by one. State the invariant and explain why it holds at the start, after an iteration, and at the end.",
      "The invariant is that count equals the number of positive entries among the first i elements. With i=0, the empty prefix has zero positive entries (1 mark).\n" +
      "The next entry adds either one or zero to that number. The update adds exactly the same amount to count and then increases i (1 mark).\n" +
      "When i equals the length of the list, the prefix is the whole list, so count is the required answer (1 mark)."
    ],
    [
      "Find q and r with −74=9q+r and 0≤r<9. Explain why truncating −74/9 toward zero gives the wrong quotient for this form.",
      "Truncation gives q=−8, so r=−74−9(−8)=−2, which is negative (1 mark).\n" +
      "Using the next lower integer q=−9 gives r=−74+81=7 (1 mark).\n" +
      "The equation −74=9(−9)+7 and the bound 0≤7<9 verify the result (1 mark)."
    ],
    [
      "Use the Euclidean algorithm to find gcd(138,54). Explain why the first replacement of (138,54) by (54,30) preserves the common divisors.",
      "138=2·54+30 (1 mark).\n" +
      "A common divisor of 138 and 54 divides 30=138−2·54. Conversely, a common divisor of 54 and 30 divides 138=2·54+30 (1 mark).\n" +
      "Continue with 54=1·30+24, 30=1·24+6, and 24=4·6+0. The gcd is 6 (1 mark)."
    ],
    [
      "An algorithm for finding the maximum starts with best=0 and scans the list [−7,−2,−5], keeping the larger of best and the current entry. Trace the result, fix the initialization for any nonempty list, and state the corrected loop invariant.",
      "All entries are negative, so best stays 0, even though the list’s maximum is −2 (1 mark).\n" +
      "Set best to the first entry and scan from the second entry. On this list best goes from −7 to −2 and stays −2 (1 mark).\n" +
      "After any processed prefix, best equals the largest value in that prefix. Each update takes the larger of the old prefix maximum and the new entry, preserving the invariant (1 mark)."
    ],
    [
      "The path A–B–C–D has adjacency matrix M in that vertex order. Find the A-row of M² by listing the two-edge walks that start at A. Can a two-edge walk from A reach D?",
      "The first step must be from A to B. The second can return to A or go to C (1 mark).\n" +
      "The two walks are A–B–A and A–B–C, so the A-row of M² is [1,0,1,0] (1 mark).\n" +
      "No two-edge walk reaches D because the D-entry is zero (1 mark)."
    ],
    [
      "The vertex-by-edge incidence matrix of a simple graph has rows A:[1,0,0], B:[1,1,0], C:[0,1,1], D:[0,0,1]. Recover the edges in column order. Then write row C of its adjacency matrix in order A,B,C,D.",
      "Column 1 has 1s at A and B, so it represents AB (1 mark).\n" +
      "Columns 2 and 3 represent BC and CD respectively (1 mark).\n" +
      "C has neighbors B and D, so its adjacency row is [0,1,0,1] (1 mark)."
    ],
    [
      "Graph G is a six-cycle. Graph H consists of two disjoint triangles. Verify that their degree sequences agree, then decide whether the graphs are isomorphic.",
      "Every vertex has degree 2 in both graphs, so both degree sequences are six copies of 2 (1 mark).\n" +
      "G has one connected component and H has two (1 mark).\n" +
      "An isomorphism preserves paths and therefore connected components. The graphs are not isomorphic (1 mark)."
    ],
    [
      "A path X–Y–Z has an adjacency matrix in order X,Y,Z. Rewrite the matrix in order Z,X,Y. Explain why the same permutation must be applied to rows and columns.",
      "The new indices refer to Z, X, and Y in both dimensions because each entry describes a pair of vertices (1 mark).\n" +
      "Z and X are both adjacent to Y, while Z and X are not adjacent to each other (1 mark).\n" +
      "The reordered rows are [0,0,1], [0,0,1], and [1,1,0] (1 mark)."
    ],
    [
      "A forest has three tree components of sizes 2, 4, and 5. Find the edge count, then determine the minimum number of edges to add to create a single tree. Explain how to add them without a cycle.",
      "The components have 1, 3, and 4 edges, for a total of 8 (1 mark).\n" +
      "Each edge between two different components reduces the component count by one, so at least 3−1=2 new edges are needed (1 mark).\n" +
      "Connect the first component to the second, then connect the third to the merged component. Each edge joins vertices with no previous path between them, so the result is connected and acyclic (1 mark)."
    ],
    [
      "Root the tree with edges RA, RB, AC, AD, CE, and BF at R. List the ancestors of E excluding E. Find the deepest common ancestor of E and D and give the distance between them in edges.",
      "The root-to-E path is R–A–C–E, so E’s ancestors are R, A, and C (1 mark).\n" +
      "The root-to-D path is R–A–D. The farthest common vertex from R on the two paths is A (1 mark).\n" +
      "The unique path between E and D is E–C–A–D, which has length 3 (1 mark)."
    ],
    [
      "A rooted binary tree has root R with left child A and right child B. A has children C and D, and B has only right child E. List the leaves, then decide whether the tree is full now and after removing E. A full binary tree has zero or two children at every vertex.",
      "The leaves before the removal are C, D, and E (1 mark).\n" +
      "The original tree is binary but not full, because B has exactly one child (1 mark).\n" +
      "After removal, B has no children. R and A still have two children each, and B, C, and D have zero, so the new tree is full (1 mark)."
    ],
    [
      "An expression tree has root ÷. Its left subtree has root + with children 6 and 2 in that order. Its right subtree has root − with children 5 and 3. Write the fully parenthesized expression, evaluate it, and state what happens if the root’s two subtrees are swapped.",
      "The expression is (6+2)÷(5−3), because the left subtree supplies the numerator and the right subtree the denominator (1 mark).\n" +
      "The subtrees give 8 and 2, so the value is 8÷2=4 (1 mark).\n" +
      "Swapping the subtrees changes the value to 2÷8=1/4. Division depends on the operand order (1 mark)."
    ]
  ]],
  [6, "Induction and other proof methods · Lectures 23–26", [
    ["Use mathematical induction to prove 4+8+12+⋯+4n=2n(n+1) for every integer n≥1. Identify the base case, the hypothesis and the next term.","At n=1 the left side is 4 and the right side is 2·1·2=4 (1 mark).\nAssume the identity holds at an arbitrary integer k≥1 (1 mark).\nThe next term is 4(k+1), giving 2k(k+1)+4(k+1) (2 marks).\nFactor to get 2(k+1)(k+2), the required formula at k+1 (1 mark). Induction completes the proof (1 mark)."],
    ["Use mathematical induction to show that 8 divides 9ⁿ−1 for every integer n≥1. Show the algebra in the induction step.","At n=1, 9−1=8 (1 mark).\nAssume 9ᵏ−1=8m for an integer m and some k≥1 (1 mark).\nRewrite 9ᵏ⁺¹−1=9(9ᵏ−1)+8 (2 marks).\nThis equals 8(9m+1), a multiple of 8 (1 mark). Hence the claim follows by induction (1 mark)."],
    ["Use mathematical induction to prove 3ⁿ≥2n+1 for every integer n≥0.","At n=0, 3⁰=1=2·0+1 (1 mark).\nAssume 3ᵏ≥2k+1 for an arbitrary integer k≥0 (1 mark).\nThen 3ᵏ⁺¹=3·3ᵏ≥6k+3 (2 marks).\nSince 6k+3≥2k+3=2(k+1)+1 for k≥0, the next case holds (1 mark). Induction completes the proof (1 mark)."],
    [
      "Use mathematical induction to prove that 7 divides 8ⁿ−1 for every integer n≥1. State the hypothesis as an equation and use it to exhibit an integer multiple of 7 at the next step.",
      "For n=1, 8−1=7 (1 mark).\n" +
      "Assume 8ᵏ−1=7m for an arbitrary k≥1 and some integer m (1 mark).\n" +
      "Write 8ᵏ⁺¹−1=8(8ᵏ−1)+7 (2 marks).\n" +
      "Substitution gives 7(8m+1), a multiple of 7 (1 mark). Induction proves the claim (1 mark)."
    ],
    [
      "Use mathematical induction to show that 2ⁿ≥n² for every integer n≥4. In the step, explain why 2k²≥(k+1)² for k≥4.",
      "At n=4, 2⁴=16=4² (1 mark).\n" +
      "Assume 2ᵏ≥k² for an arbitrary k≥4 (1 mark).\n" +
      "Then 2ᵏ⁺¹=2·2ᵏ≥2k² (1 mark).\n" +
      "The difference 2k²−(k+1)² equals (k−1)²−2. For k≥4 it is at least 9−2=7, so 2k²≥(k+1)² (2 marks).\n" +
      "Thus the next case holds and induction gives the result (1 mark)."
    ],
    [
      "Prove by induction that 3+7+11+⋯+(4n−1)=n(2n+1) for every integer n≥1.",
      "At n=1, the left side is 3 and the right side is 1(2+1)=3 (1 mark).\n" +
      "Assume the sum through term k equals k(2k+1) for some arbitrary k≥1 (1 mark).\n" +
      "Add the next term, 4(k+1)−1=4k+3, giving k(2k+1)+4k+3 (2 marks).\n" +
      "This is 2k²+5k+3=(k+1)(2k+3), which is the required formula at k+1 (1 mark). Conclude by induction (1 mark)."
    ],
    [
      "Let a₀=1 and aₙ₊₁=2aₙ+3 for n≥0. Prove by induction that aₙ=4·2ⁿ−3.",
      "The formula gives 4·2⁰−3=1, the required initial value (1 mark).\n" +
      "Assume aₖ=4·2ᵏ−3 for an arbitrary integer k≥0 (1 mark).\n" +
      "By the recurrence, aₖ₊₁=2(4·2ᵏ−3)+3 (2 marks).\n" +
      "Simplifying gives 4·2ᵏ⁺¹−3, the claim at k+1 (1 mark). Induction completes the proof (1 mark)."
    ],
    [
      "Prove by induction on k≥0 that 7 divides 8²ᵏ⁺¹+6²ᵏ⁺¹. Explain how the induction step accounts for advancing the odd exponent by two.",
      "At k=0, the sum is 8+6=14 (1 mark).\n" +
      "Assume 8²ᵏ⁺¹+6²ᵏ⁺¹=7m for some integer m (1 mark).\n" +
      "Increasing k by one multiplies the two terms by 64 and 36 respectively (1 mark).\n" +
      "The next sum is 64(8²ᵏ⁺¹+6²ᵏ⁺¹)−28·6²ᵏ⁺¹ (2 marks).\n" +
      "Substituting the hypothesis gives 7(64m−4·6²ᵏ⁺¹), a multiple of 7 (1 mark)."
    ],
    [
      "Prove by induction that n!≥2ⁿ⁻¹ for every integer n≥1. Identify exactly when equality holds.",
      "At n=1, 1!=1=2⁰ (1 mark).\n" +
      "Assume k!≥2ᵏ⁻¹ for an arbitrary k≥1 (1 mark).\n" +
      "Then (k+1)!=(k+1)k!≥(k+1)2ᵏ⁻¹≥2·2ᵏ⁻¹=2ᵏ, since k+1≥2 (2 marks).\n" +
      "For k≥2 the multiplier k+1 exceeds 2, so the inequality is strict from n=3 onward (1 mark).\n" +
      "At n=2, 2!=2=2¹. Thus equality holds only at n=1 and n=2 (1 mark)."
    ],
    [
      "A sequence satisfies a₁=3 and aₙ₊₁=3aₙ−2 for n≥1. Prove by induction that aₙ=1+2·3ⁿ⁻¹. Show where the constant term arises in the step.",
      "At n=1, the formula gives 1+2·3⁰=3 (1 mark).\n" +
      "Assume aₖ=1+2·3ᵏ⁻¹ for an arbitrary k≥1 (1 mark).\n" +
      "Substitute into the recurrence: aₖ₊₁=3(1+2·3ᵏ⁻¹)−2 (2 marks).\n" +
      "The constant is 3−2=1 and the power term is 2·3ᵏ (1 mark).\n" +
      "This is the formula at k+1, so induction completes the proof (1 mark)."
    ],
    [
      "Let b₀=1, b₁=3, and bₙ₊₂=2bₙ₊₁−bₙ. Prove by a two-step induction that bₙ=2n+1 for all n≥0. Explain why the recurrence requires two initial values.",
      "At n=0 and n=1, the formula gives 1 and 3 respectively, matching both initial values (2 marks).\n" +
      "Assume bₖ=2k+1 and bₖ₊₁=2k+3 (1 mark).\n" +
      "Then bₖ₊₂=2(2k+3)−(2k+1)=2k+5=2(k+2)+1 (2 marks).\n" +
      "Both previous terms are needed to obtain the next one. The two checked bases start the overlapping pairs used in the induction (1 mark)."
    ],
    [
      "Use a direct proof to show that any two rational numbers x<y have a rational number strictly between them. Exhibit one number and prove both strict inequalities.",
      "Set m=(x+y)/2 (1 mark).\n" +
      "Writing x=a/b and y=c/d gives m=(ad+bc)/(2bd), with integer numerator and nonzero integer denominator (2 marks).\n" +
      "Since m−x=(y−x)/2>0, we have x<m (1 mark).\n" +
      "Since y−m=(y−x)/2>0, we also have m<y (1 mark).\n" +
      "Thus m is rational and lies strictly between x and y (1 mark)."
    ],
    [
      "Prove by contradiction that √3 is irrational. Justify the step from divisibility of a square by 3 to divisibility of its base by 3.",
      "Suppose √3=a/b with integers a,b, b>0, and no common factor greater than 1 (1 mark).\n" +
      "Squaring gives a²=3b² (1 mark).\n" +
      "A number with remainder 1 or 2 modulo 3 has square remainder 1. So 3 dividing a² forces 3 to divide a (2 marks).\n" +
      "Write a=3k. Then 9k²=3b² and b²=3k². The same remainder argument gives 3 dividing b (1 mark).\n" +
      "Both numerator and denominator are divisible by 3, contradicting the choice of a reduced fraction (1 mark)."
    ],
    [
      "Prove by contraposition that if 4 divides n² for an integer n, then n is even. Then decide whether the converse is true and justify your answer.",
      "The contrapositive is: if n is odd, then 4 does not divide n² (1 mark).\n" +
      "Write n=2k+1 for an integer k (1 mark).\n" +
      "Then n²=4k²+4k+1=4(k²+k)+1, leaving remainder 1 upon division by 4 (2 marks).\n" +
      "This proves the contrapositive and hence the original implication (1 mark).\n" +
      "The converse is true: for even n=2k, n²=4k² is divisible by 4 (1 mark)."
    ],
    [
      "The claim “if a divides bc, then a divides b or a divides c” is asserted for integers a≥2 and positive integers b,c. Find a counterexample with the smallest possible a. Prove that no smaller a works.",
      "Take a=4 and b=c=2. The product is 4, so 4 divides bc, but 4 divides neither factor (2 marks).\n" +
      "For a=2, if neither factor is divisible by 2, both are odd and their product is odd. Thus a=2 cannot give a counterexample (2 marks).\n" +
      "For a=3, nonzero remainders modulo 3 are 1 and 2. Their pairwise products have remainder 1 or 2, so the product is not divisible by 3 when neither factor is (2 marks)."
    ]
  ]],
  [6, "Proof methods, algorithms, counting and probability · Lectures 23–38", [
    ["A bag contains three red and two blue counters. Draw two without replacement and let X count the red counters. Find P(X=0), P(X=1), P(X=2), E[X] and P(X=2 | X≥1).","The ten unordered pairs are equally likely (1 mark).\nP(X=0)=1/10, P(X=1)=6/10 and P(X=2)=3/10, using blue pairs, mixed pairs and red pairs respectively (3 marks).\nE[X]=0·1/10+1·6/10+2·3/10=6/5 (1 mark).\nP(X=2 | X≥1)=(3/10)/(9/10)=1/3 (1 mark)."],
    ["A bag contains two green and four yellow counters. Draw two without replacement and let X count the green counters. Find the distribution of X, E[X] and P(X=2 | X≥1).","There are C(6,2)=15 equally likely pairs (1 mark).\nP(X=0)=6/15, P(X=1)=8/15 and P(X=2)=1/15, using C(4,2), 2·4 and C(2,2) (3 marks).\nE[X]=8/15+2/15=2/3 (1 mark).\nP(X=2 | X≥1)=(1/15)/(9/15)=1/9 (1 mark)."],
    ["Toss a fair coin three times independently. Let X count the heads. Find the distribution of X, E[X] and P(X≥2 | X≥1).","There are 8 equally likely ordered outcomes (1 mark).\nThe counts for X=0,1,2,3 are 1,3,3,1. Divide by 8 for the distribution (3 marks).\nE[X]=(0+3+6+3)/8=3/2 (1 mark).\nP(X≥2 | X≥1)=(4/8)/(7/8)=4/7 (1 mark)."],
    [
      "Two distinguishable fair six-sided dice are rolled. Given that the sum is even, find the chance the dice show the same number and the chance their sum is 8. Are the events “same number” and “sum is 8” independent within that restricted sample space?",
      "An even total comes from two odd or two even faces, giving 3·3+3·3=18 equally likely outcomes (2 marks).\n" +
      "All six doubles are in that space, so the first chance is 6/18=1/3 (1 mark).\n" +
      "The ordered pairs with sum 8 are (2,6), (3,5), (4,4), (5,3) and (6,2). Their chance is 5/18 (1 mark).\n" +
      "Only (4,4) is in both events, so the restricted intersection has probability 1/18. This differs from (1/3)(5/18)=5/54; the events are not independent under the condition (2 marks)."
    ],
    [
      "A box contains two blue cards, two red cards, and one green card. Draw two cards without replacement. Let X be the number of blue cards drawn. Find the distribution of X, E[X], Var(X), and P(X=1 | X≥1).",
      "There are C(5,2)=10 equally likely pairs (1 mark).\n" +
      "The counts for X=0,1,2 are C(3,2)=3, 2·3=6, and C(2,2)=1. The probabilities are 3/10, 6/10, and 1/10 (2 marks).\n" +
      "E[X]=6/10+2/10=4/5 (1 mark).\n" +
      "E[X²]=6/10+4/10=1, so Var(X)=1−(4/5)²=9/25 (1 mark).\n" +
      "P(X=1 | X≥1)=(6/10)/(7/10)=6/7 (1 mark)."
    ],
    [
      "Two independent tosses of a biased coin have P(H)=1/3 each. A game returns +5 points for two heads, +1 for exactly one head, and −2 for no heads. Find the score distribution, its expected value, and the probability of scoring 5 given that the score is positive.",
      "Independence gives P(HH)=1/9 and P(TT)=4/9 (2 marks).\n" +
      "HT and TH each have probability 2/9, so the distribution for scores 5, 1, −2 is 1/9, 4/9, 4/9 (1 mark).\n" +
      "The expected score is 5/9+4/9−8/9=1/9 point per game (2 marks).\n" +
      "A positive score occurs on HH, HT, or TH with probability 5/9. Thus the conditional chance is (1/9)/(5/9)=1/5 (1 mark)."
    ],
    [
      "A fair coin chooses bag A or bag B. A has three red and one blue counter. B has one red and three blue counters. Draw one counter. Find the chance of a red result, the chance bag A was chosen given red, and whether choosing A is independent of drawing red.",
      "The two branches have probabilities P(A and red)=(1/2)(3/4)=3/8 and P(B and red)=(1/2)(1/4)=1/8 (2 marks).\n" +
      "Add the disjoint branches to get P(red)=1/2 (1 mark).\n" +
      "Conditioning on red gives P(A | red)=(3/8)/(1/2)=3/4 (2 marks).\n" +
      "This differs from P(A)=1/2, so the events are dependent (1 mark)."
    ],
    [
      "A fair coin chooses box A or B. Box A has three white counters and one black; box B has one white and three black. Draw two counters without replacement. Given that both are white, find the chance box A was chosen. Also find the overall probability of drawing exactly one white counter.",
      "Given A, the chance of two white counters is (3/4)(2/3)=1/2. Given B, it is zero because B has only one white counter (2 marks).\n" +
      "The event of two whites therefore has probability (1/2)(1/2)=1/4, all from A. Conditioning gives P(A | two whites)=1 (1 mark).\n" +
      "Given A, exactly one white has probability (3/4)(1/3)+(1/4)(3/3)=1/2 (1 mark).\n" +
      "Given B, exactly one white has probability (1/4)(3/3)+(3/4)(1/3)=1/2 (1 mark).\n" +
      "Weight both cases by their box probabilities: (1/2)(1/2)+(1/2)(1/2)=1/2 (1 mark)."
    ],
    [
      "Roll a fair die twice independently. Let A mean the first result is even, B mean the second result is even, and C mean their sum is even. Show all three pairs of events are independent, then decide whether the three events are mutually independent.",
      "The two results give four equally likely parity pairs: EE, EO, OE, and OO. Therefore P(A)=P(B)=P(C)=1/2 (2 marks).\n" +
      "Each pairwise intersection A∩B, A∩C, and B∩C occurs only at EE. Each has probability 1/4, the product of the corresponding marginal probabilities (2 marks).\n" +
      "All three events together occur at EE with probability 1/4 (1 mark).\n" +
      "For mutual independence, that probability would be (1/2)³=1/8. Since 1/4≠1/8, the events are pairwise independent but not mutually independent (1 mark)."
    ],
    [
      "Two distinguishable fair dice are rolled. Let X be the number of dice showing a 6. Given that at least one die shows a 6, find the conditional distribution of X, its conditional mean, and its conditional variance.",
      "The condition leaves 11 equally likely pairs: ten with exactly one 6 and one with two 6s (2 marks).\n" +
      "So X=1 has conditional probability 10/11 and X=2 has conditional probability 1/11 (1 mark).\n" +
      "The conditional mean is (10+2)/11=12/11 (1 mark).\n" +
      "The conditional second moment is (10+4)/11=14/11 (1 mark).\n" +
      "The conditional variance is 14/11−(12/11)²=10/121 (1 mark)."
    ],
    [
      "Toss a fair coin three times independently. Let X count heads and define the net score Y=2X−1. Find the distribution of Y, E[Y], and Var(Y).",
      "Among eight equally likely toss sequences, the counts for X=0,1,2,3 are 1,3,3,1 (1 mark).\n" +
      "Thus Y=−1,1,3,5 has probabilities 1/8,3/8,3/8,1/8 respectively (1 mark).\n" +
      "Compute E[Y]=(−1+3+9+5)/8=2 (2 marks).\n" +
      "Compute E[Y²]=(1+3+27+25)/8=7 (1 mark).\n" +
      "Subtract the square of the mean: Var(Y)=7−2²=3 (1 mark)."
    ],
    [
      "Game A pays 0 or 8 points with equal probability. Game B pays 2 or 6 points with equal probability. Find the mean and variance of each game. If a fair coin chooses which game to play, find the variance of the resulting payout.",
      "Both means are 4: (0+8)/2=4 and (2+6)/2=4 (1 mark).\n" +
      "The squared deviations for A are both 16 and for B both 4, so their variances are 16 and 4 respectively (2 marks).\n" +
      "After the coin chooses a game, each of 0,8,2,6 occurs with probability 1/4, so the overall mean is still 4 (1 mark).\n" +
      "Average the four squared deviations from 4: (16+16+4+4)/4=10 (2 marks)."
    ],
    [
      "A spinner returns X=0 with probability p, X=2 with probability 1/2, and X=4 with probability 1/2−p. If E[X]=2, find p, Var(X), and P(X=4 | X>0).",
      "The mean is 0·p+2·(1/2)+4·(1/2−p)=3−4p (1 mark).\n" +
      "Set 3−4p=2 to obtain p=1/4. The resulting probabilities are 1/4,1/2,1/4 (1 mark).\n" +
      "The second moment is 0+4·(1/2)+16·(1/4)=6 (1 mark).\n" +
      "The variance is 6−2²=2 (1 mark).\n" +
      "Since P(X>0)=3/4 and P(X=4)=1/4, the conditional probability is (1/4)/(3/4)=1/3 (2 marks)."
    ],
    [
      "Two independent trials succeed with probabilities 1/2 and 3/4, respectively. Let X count the successes. Find the distribution of X, E[X], Var(X), and the probability of two successes given at least one success.",
      "The probability of no successes is (1/2)(1/4)=1/8 and that of two is (1/2)(3/4)=3/8 (2 marks).\n" +
      "The remaining probability is P(X=1)=1−1/8−3/8=1/2 (1 mark).\n" +
      "The mean is E[X]=1/2+2·3/8=5/4 (1 mark).\n" +
      "Since E[X²]=1/2+4·3/8=2, the variance is 2−(5/4)²=7/16 (1 mark).\n" +
      "The conditional chance of two successes is (3/8)/(7/8)=3/7 (1 mark)."
    ],
    [
      "Draw two cards without replacement from four distinct cards labelled 1, 2, 3, and 4. Let X be the larger label. Derive the distribution, mean, and variance of X. Given that X≥3, what is the probability that X=4?",
      "The six unordered pairs are equally likely. The larger label is 2 for one pair, 3 for two pairs, and 4 for three pairs, so the probabilities are 1/6,2/6,3/6 (2 marks).\n" +
      "The mean is (2·1+3·2+4·3)/6=10/3 (1 mark).\n" +
      "The second moment is (4·1+9·2+16·3)/6=35/3 (1 mark).\n" +
      "The variance is 35/3−(10/3)²=5/9 (1 mark).\n" +
      "Given X≥3, five pairs are possible and three have X=4, so the conditional probability is 3/5 (1 mark)."
    ],
    [
      "The seven tiles in BALLOON are shuffled uniformly. Count the distinct letter arrangements, then count the arrangements in which the two Ls are adjacent. Find the probability the Ls are adjacent.",
      "The seven positions contain two identical Ls and two identical Os. The number of distinct arrangements is 7!/(2!·2!)=1260 (2 marks).\n" +
      "If the Ls are adjacent, combine them into one LL object. There are six objects and the two Os are still identical, so the count is 6!/2!=360 (2 marks).\n" +
      "Every distinct arrangement has the same probability, since each comes from 2!·2! permutations of labelled tiles (1 mark).\n" +
      "The probability is 360/1260=2/7 (1 mark)."
    ],
    [
      "Seven distinct people are seated uniformly in a row. Count the arrangements in which Mira and Noor are adjacent but neither sits next to Sami. Find the probability of this event.",
      "Treat Mira and Noor as a block. With five other people, there are six objects and two internal orders, giving 2·6!=1440 arrangements with the pair adjacent (2 marks).\n" +
      "The unwanted arrangements have Sami immediately before or after the block. Merge Sami and the block, giving five objects. Sami can be at either end and the pair has two orders, for 2·2·5!=480 arrangements (2 marks).\n" +
      "The desired count is 1440−480=960 (1 mark).\n" +
      "Out of 7! equally likely orders the probability is 960/5040=4/21 (1 mark)."
    ],
    [
      "A four-person team is selected uniformly from five programmers and four designers. Given that the team has at least one person from each group, find the probability that it has exactly two programmers.",
      "There are C(9,4)=126 equally likely teams before conditioning (1 mark).\n" +
      "Remove C(5,4)=5 all-programmer teams and C(4,4)=1 all-designer team. This leaves 120 mixed teams (2 marks).\n" +
      "Exactly two programmers requires two designers. The count is C(5,2)·C(4,2)=10·6=60 (2 marks).\n" +
      "Among mixed teams, the probability is 60/120=1/2 (1 mark)."
    ],
    [
      "A box contains six red, four blue, and three green counters. Four are drawn together without replacement. Count the selections containing every color, and find the probability that red is the color drawn twice given that every color appears.",
      "With four draws and all three colors represented, the counts must be 2,1,1 in some order (1 mark).\n" +
      "Double red gives C(6,2)·4·3=180 selections (1 mark).\n" +
      "Double blue gives 6·C(4,2)·3=108, and double green gives 6·4·C(3,2)=72 (2 marks).\n" +
      "The cases are disjoint and total 180+108+72=360 (1 mark).\n" +
      "The conditional probability is 180/360=1/2 because each set of four counters is equally likely (1 mark)."
    ],
    [
      "Choose one integer uniformly from 1 to 120. Count those divisible by at least one of 2, 3, and 5. Then find the conditional probability that the chosen integer is divisible by exactly one of those numbers, given that it is divisible by at least one.",
      "The single counts are 60,40,24. The pairwise overlaps count multiples of 6,10,15, giving 20,12,8. The triple overlap has ⌊120/30⌋=4 (2 marks).\n" +
      "Inclusion–exclusion gives 60+40+24−20−12−8+4=88 integers in the union (1 mark).\n" +
      "Exactly two divisors occur for 20+12+8−3·4=28 integers. Subtract the four triple cases and the 28 double cases from the union to get 56 with exactly one divisor from the list (2 marks).\n" +
      "The conditional probability is 56/88=7/11 (1 mark)."
    ],
    [
      "Five students return to the classroom and sit uniformly at random in their five assigned seats, one student per seat. How many seatings leave nobody in their own seat? Use inclusion–exclusion and give the probability.",
      "Let Aᵢ be the event that student i sits in their own seat. Fixing a chosen set of k students leaves (5−k)! seatings of the other students (2 marks).\n" +
      "For no fixed seats, subtract the single-event counts from 5!, add the pair intersections, and continue with alternating signs (1 mark).\n" +
      "The count is 5!−5·4!+10·3!−10·2!+5·1!−1·0!=120−120+60−20+5−1=44 (2 marks).\n" +
      "There are 120 equally likely seatings, so the probability is 44/120=11/30 (1 mark)."
    ],
    [
      "Six distinct integers are selected from {1,2,…,15}. Is a pair with the same remainder modulo 4 guaranteed? Determine the minimum number of selections that guarantees at least three with the same remainder, and find the probability that a uniformly selected two-element subset already has a repeated remainder.",
      "There are four remainder classes, so six integers guarantee two in the same class by the pigeonhole principle (1 mark).\n" +
      "Nine selections guarantee at least three in a class, since four classes can contain at most eight integers if each holds at most two (1 mark).\n" +
      "Eight can fail by choosing two integers in each class, for example 1 through 8, so nine is minimal (1 mark).\n" +
      "The class sizes are 3,4,4,4, giving C(3,2)+3C(4,2)=21 same-remainder pairs (2 marks).\n" +
      "There are C(15,2)=105 pairs in total, so the probability is 21/105=1/5 (1 mark)."
    ],
    [
      "Six balls are placed uniformly and independently into three labelled boxes. Find the minimum number of balls that must share a box, and prove the minimum is sharp. Then count the assignments in which no box contains more than that minimum, and give their probability.",
      "If every box held at most one ball, there would be at most three balls. More generally, ⌈6/3⌉=2 balls are guaranteed in some box (1 mark).\n" +
      "The distribution (2,2,2) is possible and has no box with three, so the guarantee is exact (1 mark).\n" +
      "If no box exceeds two, all three boxes must hold exactly two. Choose the two balls for the first box, then two for the second, leaving the third box fixed (1 mark).\n" +
      "The count is C(6,2)·C(4,2)·C(2,2)=15·6·1=90 (2 marks).\n" +
      "Each of six balls has three independent choices. The probability is 90/3⁶=10/81 (1 mark)."
    ],
    [
      "Use induction to prove that 5 divides n⁵−n for every integer n≥0. In the inductive step, expand the difference between consecutive expressions and identify the factor of 5.",
      "At n=0, 0⁵−0=0 is divisible by 5 (1 mark).\n" +
      "Assume 5 divides k⁵−k for some arbitrary k≥0 (1 mark).\n" +
      "Subtract: [(k+1)⁵−(k+1)]−[k⁵−k]=5k⁴+10k³+10k²+5k, using the binomial expansion (2 marks).\n" +
      "This is 5(k⁴+2k³+2k²+k), a multiple of 5 (1 mark).\n" +
      "The next expression is the sum of k⁵−k and that multiple, so the inductive step holds (1 mark)."
    ],
    [
      "Let P(n)=n(n+1)(n+2)(n+3). Use induction to prove that 24 divides P(n) for every integer n≥1. Factor P(k+1)−P(k) before applying the hypothesis.",
      "P(1)=1·2·3·4=24 (1 mark).\n" +
      "Assume 24 divides P(k) for an arbitrary k≥1 (1 mark).\n" +
      "The difference factors as (k+1)(k+2)(k+3)[(k+4)−k]=4(k+1)(k+2)(k+3) (2 marks).\n" +
      "The three consecutive factors include a multiple of 3 and an even number, so their product is divisible by 6 (1 mark).\n" +
      "The difference is therefore divisible by 24. Adding it to P(k) gives a multiple of 24 at k+1 (1 mark)."
    ],
    [
      "For x≥0, prove by induction on the integer n≥1 that (1+x)ⁿ≥1+nx. Explain for which x and n equality holds.",
      "At n=1, both sides are 1+x (1 mark).\n" +
      "Assume (1+x)ᵏ≥1+kx and multiply by the positive number 1+x (1 mark).\n" +
      "Then (1+x)ᵏ⁺¹≥(1+kx)(1+x)=1+(k+1)x+kx² (2 marks).\n" +
      "Discard the nonnegative term kx² to get the desired bound at k+1 (1 mark).\n" +
      "If x>0 and k≥1, kx²>0, so the bound is strict for n≥2. It is equality when n=1 or x=0 (1 mark)."
    ],
    [
      "Prove by induction that 2ⁿ≥n³ for every integer n≥10. Show explicitly how the ratio (k+1)³/k³ can be bounded in the inductive step.",
      "At n=10, 2¹⁰=1024≥1000=10³ (1 mark).\n" +
      "Assume 2ᵏ≥k³ for an arbitrary k≥10, so 2ᵏ⁺¹≥2k³ (1 mark).\n" +
      "Because k≥10, (k+1)³/k³=(1+1/k)³≤(11/10)³=1331/1000 (2 marks).\n" +
      "Since 1331/1000<2, (k+1)³<2k³ (1 mark).\n" +
      "Combine the inequalities to obtain 2ᵏ⁺¹≥(k+1)³ and conclude by induction (1 mark)."
    ],
    [
      "Let a₀=2, a₁=5, and aₙ₊₂=5aₙ₊₁−6aₙ. Use two-step induction to prove aₙ=2ⁿ+3ⁿ for every n≥0.",
      "At n=0 and n=1, the formula gives 1+1=2 and 2+3=5 respectively (2 marks).\n" +
      "Assume the formula at both k and k+1. Substitute both into the recurrence (1 mark).\n" +
      "This gives 5(2ᵏ⁺¹+3ᵏ⁺¹)−6(2ᵏ+3ᵏ)=(10−6)2ᵏ+(15−6)3ᵏ (2 marks).\n" +
      "The result is 4·2ᵏ+9·3ᵏ=2ᵏ⁺²+3ᵏ⁺², proving the next case (1 mark)."
    ],
    [
      "Let aₙ count binary strings of length n with no consecutive 1s. Derive a recurrence and prove by two-step induction that aₙ≥(3/2)ⁿ for n≥0. Give the corresponding lower bound on the probability for a uniformly chosen length-n string.",
      "There is one empty string and there are two one-bit strings, so a₀=1 and a₁=2. Both satisfy the bound (1 mark).\n" +
      "For n≥2, a valid string ends in 0 or in 01. Removing the final 0 or 01 gives a valid shorter string with an arbitrary valid prefix, so aₙ=aₙ₋₁+aₙ₋₂ (2 marks).\n" +
      "Using the two previous bounds, aₖ₊₂≥(3/2)ᵏ⁺¹+(3/2)ᵏ=(5/2)(3/2)ᵏ≥(3/2)ᵏ⁺² because 5/2≥9/4 (2 marks).\n" +
      "There are 2ⁿ equally likely strings, so the probability is aₙ/2ⁿ≥(3/4)ⁿ (1 mark)."
    ],
    [
      "Let eₙ count length-n strings over {0,1,2} with an even number of 1s. Derive a recurrence by considering the last digit. Then prove by induction that eₙ=(3ⁿ+1)/2 and give the probability of an even count for a uniformly chosen string.",
      "The empty string has zero 1s, so e₀=1=(3⁰+1)/2 (1 mark).\n" +
      "Appending 0 or 2 to an even-count string preserves parity. Appending 1 to an odd-count string makes it even. Hence eₖ₊₁=2eₖ+(3ᵏ−eₖ)=eₖ+3ᵏ (2 marks).\n" +
      "Substitute the inductive claim to get eₖ₊₁=(3ᵏ+1)/2+3ᵏ=(3ᵏ⁺¹+1)/2 (2 marks).\n" +
      "Divide by all 3ⁿ equally likely strings. The probability is (3ⁿ+1)/(2·3ⁿ) (1 mark)."
    ],
    [
      "Let a₀=0 and aₙ₊₁=4aₙ+6. Prove by induction that aₙ=2(4ⁿ−1). Then give a separate induction using only the recurrence to show that every aₙ is divisible by 6.",
      "At n=0, 2(4⁰−1)=0, as required (1 mark).\n" +
      "Assume aₖ=2(4ᵏ−1). Then aₖ₊₁=4·2(4ᵏ−1)+6=8·4ᵏ−2=2(4ᵏ⁺¹−1), completing the first induction (2 marks).\n" +
      "For divisibility, a₀=0 is a multiple of 6 (1 mark).\n" +
      "If aₖ=6m for an integer m, the recurrence gives aₖ₊₁=4·6m+6=6(4m+1). Thus the next term is a multiple of 6 (2 marks)."
    ],
    [
      "Use a direct proof that √(ab)≤(a+b)/2 for nonnegative real numbers a,b. Then apply it to show (abcd)^(1/4)≤(a+b+c+d)/4 for nonnegative a,b,c,d.",
      "Expanding (√a−√b)²≥0 gives a+b≥2√(ab) (2 marks).\n" +
      "Apply the two-number bound to a,b and to c,d to obtain √(ab)≤(a+b)/2 and √(cd)≤(c+d)/2 (2 marks).\n" +
      "Apply it once more to the nonnegative numbers √(ab) and √(cd). It gives (abcd)^(1/4)≤[√(ab)+√(cd)]/2 (1 mark).\n" +
      "The two previous bounds give [√(ab)+√(cd)]/2≤(a+b+c+d)/4, completing the proof (1 mark)."
    ],
    [
      "Prove directly that if 6 divides a−b for integers a,b, then 18 divides a³−b³. Give a counterexample to the stronger conclusion that 36 always divides a³−b³.",
      "Write a=b+6k for an integer k (1 mark).\n" +
      "Expand (b+6k)³−b³ to get 18kb²+108k²b+216k³ (2 marks).\n" +
      "This is 18(kb²+6k²b+12k³), a multiple of 18 (1 mark).\n" +
      "Take a=7 and b=1, so a−b=6 satisfies the hypothesis (1 mark).\n" +
      "Their cube difference is 342=18·19. Since 19 is odd, 342 is not divisible by 36 (1 mark)."
    ],
    [
      "Let r be rational and x irrational. Use contradiction to prove that r+x is irrational and that rx is irrational when r≠0. Give a counterexample to the product claim when r=0.",
      "Suppose r+x is rational (1 mark).\n" +
      "Then x=(r+x)−r is the difference of two rational numbers, so x would be rational. This contradicts the hypothesis (2 marks).\n" +
      "For the product, suppose rx is rational and r≠0. Then x=(rx)/r is a quotient of rational numbers with nonzero divisor, again contradicting irrationality (2 marks).\n" +
      "For r=0 and x=√2, the product is 0, which is rational (1 mark)."
    ],
    [
      "Prove by contradiction that for every positive integer n, neither n(n+1) nor n(n+2) is a perfect square. Use two consecutive integer squares to bound both products.",
      "For n≥1, n²<n(n+1)<n(n+2), since the increases are n>0 (2 marks).\n" +
      "Also n(n+2)=n²+2n=(n+1)²−1, so both products are strictly between n² and (n+1)² (2 marks).\n" +
      "Suppose either equals m² for a nonnegative integer m. Strict increase of squares on nonnegative integers would force n<m<n+1 (1 mark).\n" +
      "There is no integer strictly between consecutive integers, giving the required contradiction for both products (1 mark)."
    ],
    [
      "Use contraposition to prove that if 3 divides a²+b² for integers a,b, then 3 divides both a and b. Treat the two possible cases in which the desired conclusion fails.",
      "The contrapositive states that if at least one of a,b is not divisible by 3, then 3 does not divide a²+b² (1 mark).\n" +
      "An integer divisible by 3 has square remainder 0. For either nonzero remainder 1 or 2, the square has remainder 1 (2 marks).\n" +
      "If exactly one integer is not divisible by 3, the sum of squares has remainder 1 (1 mark).\n" +
      "If neither is divisible by 3, the sum has remainder 2 (1 mark).\n" +
      "Neither remainder is zero, proving the contrapositive and hence the original claim (1 mark)."
    ],
    [
      "Use contraposition to prove that if a²−b² is odd for integers a,b, then both a+b and a−b are odd. Prove the converse as well.",
      "The negation of the conclusion is that at least one of a+b and a−b is even (2 marks).\n" +
      "Factor a²−b²=(a+b)(a−b) (1 mark).\n" +
      "An even factor makes the product even, so a²−b² is not odd. This proves the contrapositive (1 mark).\n" +
      "For the converse, write the two odd factors as 2r+1 and 2s+1 (1 mark).\n" +
      "Their product is 2(2rs+r+s)+1, so a²−b² is odd (1 mark)."
    ],
    [
      "Disprove “for all real x,y, x²≤y² implies x≤y” with a counterexample where both numbers are negative. Replace the conclusion with a true statement involving absolute values and prove it.",
      "Take x=−2 and y=−3. Their squares are 4 and 9, so x²≤y², but −2>−3 (2 marks).\n" +
      "A correct conclusion is |x|≤|y| (1 mark).\n" +
      "If |x|>|y|, then |x|−|y|>0 and |x|+|y|>0 (1 mark).\n" +
      "Their product is x²−y²>0, contradicting x²≤y². Hence |x|≤|y| follows (2 marks)."
    ],
    [
      "Disprove the claim “n²+n+41 is prime for every positive integer n” by choosing n so that the expression is visibly a multiple of 41 greater than 41. Then give an infinite family of counterexamples and prove it works.",
      "Choose n=41, a positive integer. Then 41²+41+41=41·43, so the expression is composite (2 marks).\n" +
      "More generally choose n=41k for any positive integer k (1 mark).\n" +
      "Substitution gives (41k)²+41k+41=41(41k²+k+1) (2 marks).\n" +
      "Both factors exceed 1 for every k≥1, and distinct k give distinct n. This produces infinitely many counterexamples (1 mark)."
    ],
    [
      "Given an integer n≥0, start with i=0 and s=0. While i<n, first set s←s+2i+1 and then set i←i+1. Prove that the loop terminates and that it returns s=n². State and prove the invariant.",
      "At the start of every iteration, and at termination, the invariant is 0≤i≤n and s=i² (1 mark).\n" +
      "Initially i=0 and s=0, so the invariant holds (1 mark).\n" +
      "If it holds for the old i, then the new s is i²+2i+1=(i+1)². The new i is i+1, still at most n because the loop guard was true (2 marks).\n" +
      "The nonnegative integer n−i decreases by one in each iteration, so the loop terminates (1 mark).\n" +
      "At termination i≥n and the invariant gives i≤n, hence i=n and s=n² (1 mark)."
    ],
    [
      "For an integer a and positive integer d, prove the uniqueness of q,r in a=dq+r with 0≤r<d. Then find the quotient and remainder for −83 divided by 7 and for −83+3·7 divided by 7, using the first result to obtain the second.",
      "Suppose a=dq+r=dq′+r′ with both remainders in [0,d). Then d(q−q′)=r′−r (1 mark).\n" +
      "The integer r′−r has absolute value less than d, and it is a multiple of d. It must be zero (2 marks).\n" +
      "Thus r=r′ and q=q′ because d>0 (1 mark).\n" +
      "Since −83=7(−12)+1, the first pair is (−12,1) (1 mark).\n" +
      "Adding three divisors increases the quotient by 3 and leaves the valid remainder unchanged. The second pair is (−9,1) (1 mark)."
    ],
    [
      "The Euclidean algorithm updates (a,b) to (b,r), where a=qb+r and 0≤r<b, until b=0. Prove that the gcd stays constant and that the algorithm terminates for positive initial integers. Then find gcd(252,198).",
      "Any common divisor of a and b divides r=a−qb (1 mark).\n" +
      "Any common divisor of b and r divides a=qb+r, so the common divisors and gcd are invariant under the update (1 mark).\n" +
      "At each step the second entry decreases from b to r≥0. It reaches zero, and gcd(a,0)=a gives the answer from the last nonzero entry (2 marks).\n" +
      "The divisions are 252=1·198+54, 198=3·54+36, and 54=1·36+18 (1 mark).\n" +
      "Finally 36=2·18+0, so gcd(252,198)=18 (1 mark)."
    ],
    [
      "For an integer dividend a and positive integer divisor d, initialize q=0,r=a. While r<0, set (q,r)←(q−1,r+d). Then while r≥d, set (q,r)←(q+1,r−d). Give a common invariant, justify termination and the final remainder bounds, and trace a=−19,d=4.",
      "The common invariant is a=dq+r. It holds at initialization since q=0 and r=a (1 mark).\n" +
      "In the first loop, dq falls by d and r rises by d. In the second, dq rises by d and r falls by d. Each update preserves the total (2 marks).\n" +
      "The first loop increases a negative r by a positive integer until r≥0. The second decreases r by d while r≥d, so it stops without making r negative (1 mark).\n" +
      "The result therefore satisfies 0≤r<d as well as a=dq+r (1 mark).\n" +
      "For −19 and 4, the first loop visits remainders −15, −11, −7, −3, and 1. The second loop does not run, and (q,r)=(−5,1) (1 mark)."
    ]
  ]]
];

globalThis.mth202FinalWritten.push(
  [6, "Graph theory and spanning trees · Lectures 39–45", [
    ["An undirected graph has AB=1, BC=2, AC=3, CD=4 and BD=6 as its only weighted edges. Run Kruskal’s algorithm. Give the edges in order, explain the first rejection, and find the total weight.","The weight order is AB, BC, AC, CD, BD (1 mark).\nAccept AB and BC, reject AC because it closes A–B–C–A, then accept CD (3 marks).\nThe three accepted edges reach all four vertices without a cycle (1 mark).\nTotal weight is 1+2+4=7 (1 mark)."],
    ["A graph has weighted edges AB=2, AC=6, BC=3, BD=7, CD=4 and AD=8. Use Prim’s algorithm from A. List the cuts you consider, the edges added, and the total weight.","From {A}, the cheapest outgoing edge is AB of weight 2 (1 mark).\nFrom {A,B}, compare AC=6, AD=8, BC=3 and BD=7: select BC (2 marks).\nFrom {A,B,C}, compare AD=8, BD=7 and CD=4: select CD (2 marks).\nThe resulting spanning tree has weight 2+3+4=9 (1 mark)."],
    ["A connected graph has weighted edges AB=1, BC=3, AC=4, BD=5, CD=6, DE=7 and CE=8. Use Kruskal’s algorithm to find a minimum spanning tree. Explain why two edges are skipped before the tree is complete.","Accept AB (1) and BC (3); AC (4) closes the cycle A–B–C–A, so skip it (2 marks).\nAccept BD (5); skip CD (6) because it closes B–C–D–B (2 marks).\nAccept DE (7), which brings in E, and stop after four accepted edges for five vertices (1 mark).\nThe total weight is 1+3+5+7=16 (1 mark)."],
    [
      "A simple undirected graph has vertices A,B,C,D and edges AB, BC, CD, DA, and AC. Give its adjacency matrix in that vertex order. Count the two-edge walks from B to D. State whether it has an Euler circuit and exhibit a Hamilton circuit if one exists.",
      "The rows in order A,B,C,D are [0,1,1,1], [1,0,1,0], [1,1,0,1], and [1,0,1,0] (2 marks).\n" +
      "The two-edge walks B–A–D and B–C–D give entry (B,D)=2 in the square of the adjacency matrix (2 marks).\n" +
      "A and C both have odd degree 3, so there is no Euler circuit (1 mark).\n" +
      "A–B–C–D–A is a Hamilton circuit (1 mark)."
    ],
    [
      "A simple graph has square ABCD plus diagonal AC. For its connected planar drawing, find the number of faces including the outside. Find and justify its chromatic number, then write a spanning tree with A as the starting vertex of a path.",
      "There are four vertices and five edges. Euler’s formula gives F=2−4+5=3 faces (2 marks).\n" +
      "Triangle ABC needs three colors. Assign distinct colors to A, B and C, and give D the color of B since B and D are not adjacent. Thus the chromatic number is exactly 3 (3 marks).\n" +
      "For example, A–B–C–D uses AB, BC, and CD, connects every vertex, and has no cycle (1 mark)."
    ],
    [
      "Use the matrix-tree theorem for the triangle graph on A,B,C. Give its Laplacian, compute a diagonal cofactor, and explain the same spanning-tree count by deleting edges.",
      "All three vertices have degree 2 and each pair is adjacent, giving Laplacian rows [2,−1,−1], [−1,2,−1], [−1,−1,2] (2 marks).\n" +
      "Deleting row and column C leaves [[2,−1],[−1,2]]. Its determinant is 4−1=3, the number of spanning trees (2 marks).\n" +
      "Deleting any one of the three edges leaves a connected path on three vertices. A spanning tree needs exactly two edges, so these are precisely the three possibilities (2 marks)."
    ],
    [
      "A weighted graph has edges AB=1, AC=1, BC=1, CD=3, AD=5 and BD=6. Give two different minimum spanning trees. Explain why each has minimum total weight and why including all three weight-1 edges fails.",
      "For example, {AB, AC, CD} and {AB, BC, CD} both reach all vertices with three edges and no cycle (2 marks).\n" +
      "A spanning tree must attach D using an edge costing at least 3, and its other two edges each cost at least 1. The lower bound is 5 and each proposed tree attains it (3 marks).\n" +
      "AB, AC and BC together close the triangle A–B–C–A, so they cannot all belong to a spanning tree (1 mark)."
    ],
    [
      "In K₂,₄ the two parts are {A,B} and {1,2,3,4}. Does the graph have an Euler circuit? Give one if possible. Decide whether it has a Hamilton path or a Hamilton circuit, and justify your answer from the part sizes.",
      "A and B each have degree 4, and each of 1,2,3,4 has degree 2. All degrees are even and the graph is connected (1 mark).\n" +
      "A–1–B–2–A–3–B–4–A traverses the eight edges exactly once and returns to A (2 marks).\n" +
      "Every path alternates between the two parts, so the numbers of vertices used from the two parts can differ by at most one (1 mark).\n" +
      "A Hamilton path would have counts 2 and 4, which differ by two. Thus there is no Hamilton path, and consequently no Hamilton circuit (2 marks)."
    ],
    [
      "A connected undirected graph has edges AB, BC, CD, DE, EA, BD, and CF. Decide whether it has an Euler trail, a Hamilton path, and a Hamilton circuit. Give an example of any such path or circuit that exists.",
      "A and E have degree 2, B,C,D each have degree 3, and F has degree 1 (1 mark).\n" +
      "There are four odd-degree vertices. An Euler trail permits at most two, so none exists (2 marks).\n" +
      "F–C–B–A–E–D uses only listed edges and visits all six vertices once, so it is a Hamilton path (2 marks).\n" +
      "F has only one incident edge, whereas a Hamilton circuit requires two distinct incident edges at each vertex. Thus there is no Hamilton circuit (1 mark)."
    ],
    [
      "Take K₅ and remove edge DE. Describe a planar drawing using triangle ABC and the positions of D and E. Compute the face count, including the outside face, and show that every face is triangular.",
      "Draw triangle ABC and place D inside with three noncrossing edges to A,B,C (1 mark).\n" +
      "Put E outside and draw its three edges to A,B,C in the exterior without crossings. For example, put E below side AB, connect it directly to A and B, and route EC around one side of the triangle (2 marks).\n" +
      "V=5 and E=9, so Euler’s formula gives F=2−5+9=6 (1 mark).\n" +
      "Every face has length at least three because the graph is simple and has no bridges. The face lengths sum to 2·9=18, exactly 3·6, so every face has length three (2 marks)."
    ],
    [
      "A connected planar drawing of a simple graph has 12 vertices, all of degree three. Every face has boundary length four or six, including the outer face. Find the number of faces of each length.",
      "The degree sum is 12·3=36. Each edge is counted at both endpoints, so E=18 (1 mark).\n" +
      "Euler’s formula gives F=2−12+18=8 (1 mark).\n" +
      "Let x count the length-four faces and y the length-six faces. Then x+y=8 and 4x+6y=2·18=36 (2 marks).\n" +
      "Subtract 4(x+y)=32 from the second equation to get 2y=4, so y=2 (1 mark).\n" +
      "Then x=8−2=6. There are six length-four faces and two length-six faces (1 mark)."
    ],
    [
      "A wheel has rim A–B–C–D–E–A and a hub O adjacent to every rim vertex. Prove its chromatic number and give an explicit coloring that attains it.",
      "Alternating two colors along A,B,C,D,E would make A and E the same color even though EA is an edge. Hence the odd rim needs at least three colors (2 marks).\n" +
      "O is adjacent to every rim vertex, so it cannot reuse any color present on the rim. At least four colors are needed (2 marks).\n" +
      "Use colors 1,2,1,2,3 on A,B,C,D,E respectively and color 4 on O. All adjacent vertices then have different colors, so the minimum is four (2 marks)."
    ],
    [
      "Start from K₃,₃ with parts {A,B,C} and {X,Y,Z}, then add the edge AB. Find the new graph’s chromatic number. Can deleting any single original cross-edge restore bipartiteness? Explain.",
      "A–B–X–A is a triangle, so at least three colors are necessary (1 mark).\n" +
      "Assign colors 1,2,1 to A,B,C and color 3 to X,Y,Z. All cross-edges and the new edge AB are properly colored, giving exactly three colors (2 marks).\n" +
      "Before deletion, AB forms a triangle with each of X,Y,Z. Any one cross-edge can disrupt at most one of these triangles (2 marks).\n" +
      "At least one odd cycle remains after any such deletion, so bipartiteness cannot be restored by deleting one cross-edge (1 mark)."
    ],
    [
      "The only edges of a weighted undirected graph are AB=2, BC=3, AC=4, CE=5, DE=6, BD=7, AE=8, and CD=9. Run Kruskal’s algorithm and Prim’s algorithm starting at D. Give both edge orders and the common total weight.",
      "Kruskal accepts AB, then BC. It skips AC because A–B–C already connects A to C (2 marks).\n" +
      "Kruskal then accepts CE and DE, completing the four-edge spanning tree (1 mark).\n" +
      "Prim starts with DE, the lightest edge leaving D. From {D,E} it takes EC, then from {D,E,C} it takes CB, and finally BA to reach A (2 marks).\n" +
      "Both runs use the same four edges and the weight is 2+3+5+6=16 (1 mark)."
    ],
    [
      "Take K₄ on vertices A,B,C,D and delete CD. Write the Laplacian and use the matrix-tree theorem to count spanning trees by deleting row and column D. Show the determinant calculation.",
      "In order A,B,C,D the degrees are 3,3,2,2. Put these on the diagonal and −1 at adjacent off-diagonal entries. The rows are [3,−1,−1,−1], [−1,3,−1,−1], [−1,−1,2,0], and [−1,−1,0,2] (2 marks).\n" +
      "Deleting row and column D leaves [[3,−1,−1],[−1,3,−1],[−1,−1,2]] (1 mark).\n" +
      "Expanding along its first row gives 3(6−1)+(−2−1)−(1+3)=15−3−4=8 (2 marks).\n" +
      "The diagonal cofactor equals the number of spanning trees by the matrix-tree theorem, so the graph has eight spanning trees (1 mark)."
    ],
    [
      "A simple graph has edges AB, BC, CA, and BD. Let M be its adjacency matrix in order A,B,C,D. Compute row A of M², and use it to find entries (A,A) and (A,D) of M³. Explain what the entries count.",
      "A can walk first to B or C. From B a second step can reach A,C,D, and from C it can reach A,B (2 marks).\n" +
      "Thus row A of M² is [2,1,1,1] (1 mark).\n" +
      "Column A of M has 1s at B and C, so (M³)AA=1+1=2 (1 mark).\n" +
      "Column D of M has a 1 only at B, so (M³)AD=1 (1 mark).\n" +
      "These count three-edge walks. The closed walks are A–B–C–A and A–C–B–A, and the walk to D is A–C–B–D (1 mark)."
    ],
    [
      "A simple undirected graph on A,B,C,D,E has edges AB, BC, CD, DE, EA, AC, and AD. Find all diagonal entries of M³ for its adjacency matrix M and use them to count triangles. Explain the counting factor.",
      "A closed three-edge walk in a loopless simple graph must trace a triangle through its starting vertex (1 mark).\n" +
      "The triangles are ABC, ACD, and ADE. Equivalently, at each vertex count pairs of neighbors joined by an edge (2 marks).\n" +
      "Each incident triangle gives two directed traversals from that vertex, so the diagonal entries are [6,2,4,4,2] (2 marks).\n" +
      "Their sum is 18. Each triangle contributes two walks at each of three vertices, so there are 18/6=3 triangles (1 mark)."
    ],
    [
      "A multigraph on A,B,C has edges e1 and e2 joining A to B, e3 joining B to C, and e4 a loop at C. Use the incidence convention that an entry is 1 when a vertex touches an edge, including a loop. Write the matrix and show how to recover the degrees and recognize parallel edges.",
      "With rows A,B,C and columns e1,e2,e3,e4, the rows are [1,1,0,0], [1,1,1,0], and [0,0,1,1] (2 marks).\n" +
      "The first two columns agree. They are distinct edges joining the same endpoints, so they are parallel (1 mark).\n" +
      "Column e4 has one 1 at C. A loop contributes twice to degree even though its incidence entry is 1 (1 mark).\n" +
      "The degrees are therefore 2,3,3. Their sum 8 equals twice the four edges (2 marks)."
    ],
    [
      "A simple graph has the incidence rows A:[1,1,0,0,0], B:[1,0,1,0,0], C:[0,1,0,1,0], D:[0,0,1,1,1], E:[0,0,0,0,1]. Let N be the incidence matrix. Recover the edges, explain how to obtain the adjacency matrix from NNᵀ, and give its rows B and D in order A,B,C,D,E.",
      "Reading pairs of 1s in each column gives AB, AC, BD, CD, and DE (2 marks).\n" +
      "A diagonal entry of NNᵀ counts the edges at the row vertex and is its degree (1 mark).\n" +
      "An off-diagonal entry counts shared incident edges. In a simple graph it is 1 precisely when the two vertices are adjacent, so set the diagonal to zero to get adjacency (1 mark).\n" +
      "The adjacency rows are B:[1,0,0,1,0] and D:[0,1,1,0,1] (2 marks)."
    ],
    [
      "Graph G has edges AB, BC, CA, AD, DE, and BF. Graph H has edges 2–4, 4–6, 6–2, 4–1, 1–5, and 2–3. Use the triangle and its attachments to give an isomorphism, and verify all edge images.",
      "The triangle in G is ABC and the triangle in H is 2,4,6 (1 mark).\n" +
      "The two-edge attachment A–D–E matches 4–1–5, while the one-edge attachment B–F matches 2–3 (2 marks).\n" +
      "The bijection is A→4, B→2, C→6, D→1, E→5, F→3 (1 mark).\n" +
      "The images of AB, BC, CA, AD, DE, BF are respectively 4–2, 2–6, 6–4, 4–1, 1–5, and 2–3. These exhaust the edges of H, so the bijection is an isomorphism (2 marks)."
    ],
    [
      "The triangular prism graph has two disjoint triangles with a matching edge joining each vertex on one triangle to its counterpart on the other. Compare it to the complete bipartite graph K₃,₃. Verify that both are connected with the same degree sequence, then give an invariant that rules out isomorphism.",
      "The matching between the triangles makes the prism connected. Each vertex has two neighbors on its triangle and one matching neighbor, giving degree 3 (2 marks).\n" +
      "K₃,₃ is connected because every vertex is adjacent to all three vertices in the other part. Its six vertices also all have degree 3 (2 marks).\n" +
      "The prism contains a triangle, while a bipartite graph has no odd cycles and hence no triangles (1 mark).\n" +
      "An isomorphism takes triangles to triangles, so the graphs are not isomorphic (1 mark)."
    ],
    [
      "Two trees have the following edges. G: AB, BC, CD, AE, AF, DG, DH. H: AB, AC, CE, AF, BD, DG, BH. Verify that they have the same degree multiset, then use distances between specific vertices to show they are not isomorphic.",
      "In G, A and D have degree 3, B and C have degree 2, and E,F,G,H have degree 1 (1 mark).\n" +
      "In H, A and B have degree 3, C and D have degree 2, and E,F,G,H have degree 1, so the degree multisets agree (1 mark).\n" +
      "The distance between the two degree-3 vertices in G is 3 along A–B–C–D (1 mark).\n" +
      "In H, the two degree-3 vertices are A and B and they are adjacent, so their distance is 1 (1 mark).\n" +
      "Any isomorphism must pair degree-3 vertices and preserve their shortest-path distance. Since 3≠1, no isomorphism exists (2 marks)."
    ],
    [
      "Let G be the path A–B–C–D and M its adjacency matrix in that order. Explain why J−I−M is the adjacency matrix of the complement, where J is all ones and I is the identity. List the complement’s edges and exhibit an isomorphism from G to its complement.",
      "On the diagonal, 1−1−0=0, so there are no loops (1 mark).\n" +
      "Off the diagonal, the expression is 1−Mij. It gives a 1 exactly where G has no edge (1 mark).\n" +
      "The complement edges are AC, AD, and BD, forming the path C–A–D–B (2 marks).\n" +
      "Map A→C, B→A, C→D, D→B. The edges AB, BC, CD map to CA, AD, and DB, respectively, so the bijection preserves adjacency in both directions (2 marks)."
    ],
    [
      "Prove by induction on the number of edges that every finite forest with V vertices, E edges, and c components satisfies E=V−c. Explain what happens to the component count when you remove an edge.",
      "If E=0, each vertex is its own component, so c=V and E=V−c (1 mark).\n" +
      "For E>0, remove an edge uv. If u and v still had a path between them, restoring uv would give a cycle, contradicting that the graph was a forest (2 marks).\n" +
      "The component containing uv therefore splits into two, while the others are unaffected. The smaller forest has E−1 edges and c+1 components (1 mark).\n" +
      "Apply the induction hypothesis to it: E−1=V−(c+1) (1 mark).\n" +
      "Adding one to both sides gives E=V−c, as required (1 mark)."
    ],
    [
      "A forest has four components. Every vertex has degree 1 or 3, and exactly seven vertices have degree 3. Find the number of degree-1 vertices and the total edge count. Explain how the component count enters your calculation.",
      "Let L be the number of degree-1 vertices, so V=L+7 (1 mark).\n" +
      "Since this is a forest with four components, E=V−4=L+3 (1 mark).\n" +
      "The degree sum is L+3·7=L+21. Counting the two endpoints of each edge gives L+21=2E=2(L+3) (2 marks).\n" +
      "Solving gives L=15 degree-1 vertices (1 mark).\n" +
      "Then V=22 and E=22−4=18 (1 mark)."
    ],
    [
      "A tree has edges AB, AC, BD, BE, CF, FG, and GH. When rooted at A, find its height and the deepest common ancestor of D and E. Root the same tree at G and give the new height and the parent of C. Justify both heights with paths.",
      "With root A, the path A–C–F–G–H gives H depth 4. The other branch from A ends at D and E at depth 2, and the C-branch has no vertex deeper than H, so the height is 4 (2 marks).\n" +
      "The paths A–B–D and A–B–E last share B. Therefore B is their deepest common ancestor (1 mark).\n" +
      "With root G, the paths G–F–C–A–B–D and G–F–C–A–B–E each have length 5. The only other branch from G leads directly to H, so the new height is 5 (2 marks).\n" +
      "The route from G to C is G–F–C, so C’s parent is F (1 mark)."
    ],
    [
      "A full binary tree has nine leaves. What is the smallest possible height, measured in edges? Prove the lower bound and describe a full binary tree attaining that height.",
      "A binary tree of height h has at most 2ʰ leaves. For height 0 there is one leaf. For greater height, each of the at most two child subtrees has height at most h−1 and hence at most 2ʰ⁻¹ leaves (2 marks).\n" +
      "A height-3 tree can have at most 8 leaves, so nine leaves require height at least 4 (1 mark).\n" +
      "Start with the full tree in which every leaf is at depth 3. It has eight leaves (1 mark).\n" +
      "Replace one depth-3 leaf by an internal node with two leaf children. This changes the leaf count to 8−1+2=9 and creates depth 4 without any one-child vertex (2 marks)."
    ],
    [
      "A finite rooted binary tree has five vertices with one child and six with two children. Use two ways of counting edges to find the number of leaves, the total number of vertices, and the number of edges.",
      "Let L count leaves. The vertex count is V=L+5+6=L+11 (1 mark).\n" +
      "Counting child edges gives E=5·1+6·2=17 (2 marks).\n" +
      "Every nonroot vertex has exactly one edge to its parent, so E=V−1=L+10 (2 marks).\n" +
      "Thus L=7 and V=18, with 17 edges (1 mark)."
    ],
    [
      "Build and evaluate the binary expression tree from the postfix tokens 18 6 3 − ÷ 2 4 + ×. For each operator, the most recent subtree is its right child and the preceding subtree is its left child. Show the merges and the final expression.",
      "On reading −, merge leaves 6 and 3 in that order to form (6−3) (1 mark).\n" +
      "On reading ÷, its right subtree is (6−3) and its left leaf is 18, forming 18÷(6−3) (1 mark).\n" +
      "Reading + merges leaves 2 and 4 into (2+4) (1 mark).\n" +
      "The final × combines those two subtrees, giving (18÷(6−3))×(2+4) (2 marks).\n" +
      "Evaluate upward: 6−3=3, 18÷3=6, and 2+4=6, so the product is 36 (1 mark)."
    ],
    [
      "Compare the expression trees for (a−b)−(c−d) and a−(b−(c−d)). In each tree describe the left and right subtrees of the root. Evaluate both when a=15, b=8, c=4, and d=1. Explain why the results differ.",
      "In the first tree, the root − has the left subtree (a−b) and the right subtree (c−d) (1 mark).\n" +
      "In the second, the root − has left leaf a and right subtree (b−(c−d)) (1 mark).\n" +
      "The first value is (15−8)−(4−1)=7−3=4 (1 mark).\n" +
      "The second value is 15−(8−(4−1))=15−5=10 (1 mark).\n" +
      "Both trees read the leaves in the same left-to-right order but group the subtraction operators differently. Subtraction is not associative, so changing grouping can change the value (2 marks)."
    ],
    [
      "Describe the expression tree for ((a+b)×(a+b))−c. Count leaves, internal vertices, and edges when each occurrence of a subexpression has its own nodes. Then evaluate it at a=2,b=3,c=4.",
      "The root − has a multiplication subtree on the left and leaf c on the right (1 mark).\n" +
      "The multiplication has two separate + children. Each + has leaves a and b, giving five leaf occurrences in all, including c (2 marks).\n" +
      "The four operator occurrences −, ×, +, + are the internal vertices. The tree has 9 vertices and 8 edges (2 marks).\n" +
      "At the given values each addition gives 5, so the result is 5·5−4=21 (1 mark)."
    ]
  ]]
);
