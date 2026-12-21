globalThis.mth202Sequences = {
  "objective": {
    "18": [
      [
        "Find the common difference of 12, 8, 4, 0, …",
        [
          "−4",
          "4",
          "½",
          "−½"
        ],
        0,
        "Subtract one term from the next: 8−12=−4. It stays the same throughout."
      ],
      [
        "For the geometric sequence 5, −10, 20, …, what is the sixth term?",
        [
          "160",
          "−80",
          "−160",
          "320"
        ],
        2,
        "The common ratio is −2. With indexing from 1, a₆=5(−2)⁵=−160."
      ],
      [
        "In an arithmetic sequence, a₄=15 and a₉=35. Find a₁.",
        [
          "0",
          "3",
          "7",
          "11"
        ],
        1,
        "Five increments give 35−15=20, so d=4. Step back three times from a₄: 15−12=3."
      ]
    ],
    "19": [
      [
        "Sum the first eight terms of 7, 10, 13, …",
        [
          "119",
          "136",
          "140",
          "224"
        ],
        2,
        "The eighth term is 7+7×3=28. The sum is 8(7+28)/2=140."
      ],
      [
        "What is 2 + 6 + 18 + 54?",
        [
          "54",
          "72",
          "78",
          "80"
        ],
        3,
        "This is a geometric series with ratio 3, so S₄=2(3⁴−1)/(3−1)=80."
      ],
      [
        "Find the sum of the first seven terms of an arithmetic sequence with a₁=−2 and d=3.",
        [
          "49",
          "42",
          "56",
          "98"
        ],
        0,
        "The seventh term is −2+6×3=16. Seven terms average (−2+16)/2=7, so the sum is 49."
      ]
    ],
    "20": [
      [
        "An arithmetic sequence has first term 9 and common difference −2. Which rule generates it?",
        [
          "a₁=9, aₙ=2aₙ₋₁",
          "a₁=9, aₙ=aₙ₋₁−2",
          "a₁=−2, aₙ=aₙ₋₁+9",
          "a₁=9, aₙ=aₙ₋₁+2"
        ],
        1,
        "Start at 9 and subtract 2 once for each subsequent index n≥2."
      ],
      [
        "With a₀=3 and aₙ=2aₙ₋₁−1, what is a₃?",
        [
          "11",
          "15",
          "17",
          "23"
        ],
        2,
        "The rule gives a₁=5, a₂=9, and a₃=17."
      ],
      [
        "With a₀=2 and aₙ=aₙ₋₁+3n, what is a₄?",
        [
          "29",
          "30",
          "31",
          "32"
        ],
        3,
        "Add the four increments to 2: 2+3+6+9+12=32."
      ]
    ],
    "21": [
      [
        "Suppose a₀=0, a₁=2 and aₙ=aₙ₋₁+aₙ₋₂ for n≥2. Find a₄.",
        [
          "6",
          "4",
          "8",
          "10"
        ],
        0,
        "The next terms are a₂=2, a₃=4, and a₄=6."
      ],
      [
        "If b₀=2, b₁=3 and bₙ=2bₙ₋₁−bₙ₋₂, what is b₄?",
        [
          "4",
          "5",
          "6",
          "7"
        ],
        2,
        "The terms progress 2, 3, 4, 5, 6. The rule preserves the previous first difference."
      ],
      [
        "For c₀=1, c₁=1 and cₙ=cₙ₋₁+2cₙ₋₂ for n≥2, find c₅.",
        [
          "11",
          "21",
          "23",
          "43"
        ],
        1,
        "Successive values are c₂=3, c₃=5, c₄=11, and c₅=21."
      ]
    ],
    "26": [
      [
        "If a₀=2 and aₙ=3aₙ₋₁+4, which is a closed form?",
        [
          "2·3ⁿ+4",
          "4·3ⁿ−2",
          "4·3ⁿ+2",
          "2·3ⁿ−2"
        ],
        1,
        "Shift by 2: aₙ+2=3(aₙ₋₁+2). Since a₀+2=4, aₙ=4·3ⁿ−2."
      ],
      [
        "If a₀=1 and aₙ=2aₙ₋₁−3, which gives aₙ?",
        [
          "2ⁿ−3",
          "3−2ⁿ",
          "3−2·2ⁿ",
          "2·2ⁿ−3"
        ],
        2,
        "Shift by −3: aₙ−3=2(aₙ₋₁−3). Since a₀−3=−2, aₙ=3−2·2ⁿ."
      ],
      [
        "Let Sₙ=2+6+18+…+2·3ⁿ⁻¹ for n≥1. Which equals Sₙ?",
        [
          "3ⁿ−1",
          "2(3ⁿ−1)",
          "3ⁿ+1",
          "2·3ⁿ−1"
        ],
        0,
        "Multiply by 3 and subtract Sₙ. The shared terms cancel, leaving 2Sₙ=2·3ⁿ−2. Divide by 2."
      ]
    ]
  },
  "subjective": {
    "2": [
      [
        "Arithmetic terms and sum",
        "An arithmetic sequence has a₃=11 and a₇=27. Find the common difference, the first term, and the sum of its first ten terms.",
        "Four increments total 16, so d=4 (1 mark). a₁=11−2×4=3 (1 mark). a₁₀=39 and S₁₀=10(3+39)/2=210 (1 mark)."
      ],
      [
        "A geometric sum with a negative ratio",
        "A geometric sequence starts 8, −4, 2, …. Find the common ratio, the fifth term, and the sum of the first five terms.",
        "r=−4/8=−½ (1 mark). a₅=8(−½)⁴=½ (1 mark). S₅=8−4+2−1+½=11/2 (1 mark)."
      ]
    ],
    "5": [
      [
        "From a recurrence to its series",
        "Let a₀=2 and aₙ=3aₙ₋₁+4 for n≥1. Find a₁ and a₂, obtain a closed form by shifting the recurrence, and calculate a₀+a₁+a₂+a₃.",
        "a₁=10 and a₂=34 (1 mark). Add 2 to both sides to obtain aₙ+2=3(aₙ₋₁+2) (1 mark). Since a₀+2=4, aₙ=4·3ⁿ−2 (1 mark). The sum of 3⁰ through 3³ is 40 (1 mark), so the requested sum is 4×40−2×4=152 (1 mark)."
      ],
      [
        "Find a recurrence from an arithmetic series",
        "The partial sums of a sequence are S₀=0 and Sₙ=2n²+n for n≥1. Use aₙ=Sₙ−Sₙ₋₁ to find a formula for aₙ, give a first-order recurrence for its terms, and check the sum of the first five terms in two ways.",
        "Write 2n²+n−[2(n−1)²+(n−1)] (1 mark) to get aₙ=4n−1 (1 mark). The recurrence is a₁=3 and aₙ=aₙ₋₁+4 for n≥2 (1 mark). Add 3+7+11+15+19=55 (1 mark). The partial sum also gives S₅=2·25+5=55 (1 mark)."
      ]
    ]
  }
};
