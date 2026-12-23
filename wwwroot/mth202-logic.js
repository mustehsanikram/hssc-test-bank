const objectiveBase = [
  ["Propositions","Which is a proposition?",["Open the door.","Is 17 prime?","17 is prime.","x + 2 = 7 with x unspecified."],2,"A proposition has a definite truth value. The third option is a true declarative statement."],
  ["Truth tables","In row order TT, TF, FT, FF, what is the column for p → q?",["T, F, F, T","F, T, T, F","T, F, T, T","T, T, F, F"],2,"An implication is false only when p is true and q is false."],
  ["Laws of logic","Which expression equals ¬(p ∨ q)?",["¬p ∧ ¬q","¬p ∨ ¬q","p ∧ q","p → q"],0,"By De Morgan’s law a negated disjunction is the conjunction of the two negations."],
  ["Biconditional","When is p ↔ q true?",["Only when p is true","Exactly when p and q differ","Only when q is true","Exactly when p and q agree"],3,"Both implications must hold. That occurs in the TT and FF rows."],
  ["Arguments","From p → q and ¬q, what follows by modus tollens?",["p","¬p","q","¬p ∧ q"],1,"If p held, q would hold. Since q is false, p must be false."],
  ["Switch circuits","Switches p and q are in parallel, and that pair is in series with r. Which formula describes when current flows?",["(p ∨ q) ∧ r","(p ∧ q) ∨ r","p ∨ q ∨ r","p ∧ q ∧ r"],0,"Parallel requires at least one closed switch. The series switch r must also be closed."],
  ["Set theory","How many elements does the power set of {a, b, c} have?",["3","6","8","9"],2,"Each of three elements may be included or excluded independently, giving 2³ = 8 subsets."],
  ["Venn diagrams","If A = {1, 2, 4} and B = {2, 3, 4}, what is A − B?",["{2, 4}","{3}","{1, 3}","{1}"],3,"Only 1 belongs to A and does not belong to B."],
  ["Set identities","Which set equals A ∩ (A ∪ B)?",["A ∪ B","A","B","A ∩ B"],1,"Every member of A is in A ∪ B. Intersecting with A keeps exactly A."],
  ["Venn applications","In a class of 40, 23 study French, 18 study German and 9 study both. How many study neither?",["8","9","14","17"],0,"The union is 23 + 18 − 9 = 32. Subtracting from 40 gives 8."],
  ["Relations","If A has 3 elements and B has 2, how many ordered pairs are in A × B?",["2","3","5","6"],3,"Each of 3 first coordinates pairs with 2 second coordinates, giving 3 × 2 = 6."],
  ["Types of relations","On the integers, aRb means a − b is even. Which description is correct?",["Reflexive only","Symmetric only","Equivalence relation","Neither reflexive nor transitive"],2,"Differences with oneself are zero, negating an even number preserves evenness, and sums of even differences are even."],
  ["Relation matrices","In the matrix of R on {1, 2}, what does the entry 1 in row 2, column 1 mean?",["(1, 2) belongs to R","(2, 1) belongs to R","(2, 2) belongs to R","1 and 2 are unrelated"],1,"The row is the first coordinate and the column is the second."],
  ["Inverse of a relation","What is the inverse of R = {(1, a), (2, a), (2, b)}?",["{(a, 1), (a, 2), (b, 2)}","{(a, 2), (b, 1)}","{(1, a), (2, a), (2, b)}","{(a, 1), (b, 2)}"],0,"Reverse each ordered pair, retaining every pair, including the two pairs whose first coordinate becomes a."],
  ["Functions","Which relation from {1, 2} to {a, b} is a function?",["{(1,a), (1,b)}","{(2,a)}","{(1,a), (2,b), (2,a)}","{(1,a), (2,a)}"],3,"Each domain element must have exactly one output. Different inputs may share an output."],
  ["Types of functions","How is f: ℝ → ℝ given by f(x) = x² classified?",["Injective only","Surjective only","Neither injective nor surjective","Bijective"],2,"Inputs 1 and −1 share image 1, so f is not injective. No negative real number is an output, so it is not surjective."],
  ["Inverse functions","If f: ℝ → ℝ is f(x) = 2x − 3, what is f⁻¹(x)?",["(x + 3)/2","2x + 3","(x − 3)/2","1/(2x − 3)"],0,"Solve y = 2x − 3 for x, obtaining x = (y + 3)/2."],
  ["Composition","If f(x) = x + 2 and g(x) = 3x, what is (g ∘ f)(4)?",["14","18","20","24"],1,"Apply f first, so f(4) = 6, then g(6) = 18."],
  ["Sequences","For the arithmetic sequence 4, 7, 10, … with a₁ = 4, what is a₈?",["21","24","28","25"],3,"There are seven increments of 3 after the first term. a₈ = 4 + 7 × 3 = 25."],
  ["Series","What is the sum of the first five terms of 3, 6, 12, …?",["90","96","93","45"],2,"3 + 6 + 12 + 24 + 48 = 93. The finite geometric sum gives 3(2⁵ − 1) = 93."],
  ["Recursion I","If a₀ = 2 and aₙ = 2aₙ₋₁ + 1, what is a₃?",["17","23","11","31"],1,"Apply the rule in order: a₁ = 5, a₂ = 11, and a₃ = 23."],
  ["Recursion II","If F₀ = 0, F₁ = 1 and Fₙ = Fₙ₋₁ + Fₙ₋₂, what is F₆?",["8","5","13","21"],0,"The sequence from F₀ is 0, 1, 1, 2, 3, 5, 8."],
  ["Argument counterexamples","Which row disproves p → q, q, therefore p?",["p=T, q=T","p=T, q=F","p=F, q=F","p=F, q=T"],3,"At p=F and q=T, the implication and q are true, but the conclusion p is false."],
  ["Three-set counting","Given |A|=18, |B|=16, |C|=14, pairwise intersections 6, 5 and 4, and triple intersection 2, what is |A ∪ B ∪ C|?",["31","33","35","39"],2,"Add the three totals, subtract the three pairwise intersections, then add the triple intersection back: 48 − 15 + 2 = 35."],
  ["Transitivity and relation composition","On {1, 2, 3}, R contains only (1,2) and (2,3). Which single pair must be added to make R transitive?",["(1,3)","(3,1)","(2,2)","(3,3)"],0,"The pairs (1,2) and (2,3) form a two-step chain, so transitivity requires (1,3). That addition creates no new two-step chain."],
  ["Scalar multiplication of functions","Let f(x) = x² + 1 for real x and c = 2. What is (cf)(x)?",["2x² − 1","2","2x² + 2","x² + 1"],2,"Multiply the output of f by c. Then (cf)(x) = c·f(x) = 2(x² + 1) = 2x² + 2. The 2 multiplies both x² and 1."],
  ["Recursive sequences","Given a₀ = 2 and aₙ = aₙ₋₁ + 2n for n ≥ 1, which gives aₙ?",["2n + 2","n² + 2","n(n−1)+2","n(n+1)+2"],3,"Unroll the recurrence: aₙ = 2 + 2(1 + 2 + … + n) = 2 + n(n+1)."]
];

const subjectiveBase = [
  [3,"Logical equivalence","Simplify ¬(p → q) ∨ (p ∧ q). Name the laws you use.","Replace p → q by ¬p ∨ q (1 mark). De Morgan’s law and double negation give (p ∧ ¬q) ∨ (p ∧ q) (1 mark). Factor p to get p ∧ (¬q ∨ q) = p ∧ T = p (1 mark)."],
  [3,"Venn diagram","Of 50 students, 28 study sets, 24 study functions, and 13 study both. Find the numbers who study exactly one topic and neither topic. Show your working.","Only sets = 28 − 13 = 15 and only functions = 24 − 13 = 11 (1 mark). Exactly one = 26 (1 mark). The union is 28 + 24 − 13 = 39, so neither = 50 − 39 = 11 (1 mark)."],
  [3,"Inverse and composition","Let f(x)=2x+1 and g(x)=x−4 on ℝ. Find f ∘ g and its inverse. Verify the inverse by composing it with f ∘ g in one order.","(f ∘ g)(x)=2(x−4)+1=2x−7 (1 mark). Its inverse is (x+7)/2 (1 mark). Evaluating the original at the inverse gives 2((x+7)/2)−7=x (1 mark)."],
  [5,"Argument validity","Determine whether p ∨ s, p → q, s → q, and q → r entail r. Then test whether the argument stays valid if s → q is removed.","With all premises, p ∨ s guarantees at least one case (1 mark). Either case gives q using its implication (1 mark). Then q → r gives r (1 mark). Without s → q, take p=F, s=T, q=F, r=F (1 mark). All remaining premises are true but r is false, proving invalidity (1 mark)."],
  [5,"Equivalence relations","On A={0,1,2,3}, let aRb mean that a−b is even. Prove R is an equivalence relation and give its classes and relation matrix in the stated order.","Reflexive since a−a=0 (1 mark); symmetric because the negative of an even difference is even (1 mark); transitive because even differences add (1 mark). Classes are {0,2} and {1,3} (1 mark). Matrix rows are [1,0,1,0], [0,1,0,1], [1,0,1,0], [0,1,0,1] (1 mark)."],
  [5,"Recursion and finite series","Let a₀=1 and aₙ=2aₙ₋₁+3 for n≥1. Calculate a₁ and a₂, find a closed form by shifting the recurrence, and use it to calculate a₀+a₁+…+a₄.","a₁=5 and a₂=13 (1 mark). Add 3 to get aₙ+3=2(aₙ₋₁+3) (1 mark); a₀+3=4, hence aₙ=4·2ⁿ−3 (1 mark). The geometric sum from n=0 to 4 is 31 (1 mark). The required sum is 4×31−3×5=109 (1 mark)."]
];

const objectiveVariants = [
  [["Which sentence has a definite truth value?",["Please listen.","Where is 3?","4 is an odd number.","x is odd, with x unspecified."],2,"The third is declarative and false. A proposition can be false."],["Which sentence is not a proposition?",["2 is even.","5 is composite.","0 is an integer.","Close the door."],3,"A command has no truth value. The other sentences are all declarative."]],
  [["At p=F and q=T, what is ¬p ∧ q?",["True","False","Undefined","Equal to p"],0,"Both ¬p and q are true, so their conjunction is true."],["When is p → q false?",["p=F, q=F","p=T, q=F","p=F, q=T","p=T, q=T"],1,"Only a true antecedent and a false consequent violate the implication."]],
  [["Which expression equals ¬(p ∧ q)?",["¬p ∧ ¬q","p ∨ q","¬p ∨ ¬q","¬p ∧ q"],2,"By De Morgan’s law, a negated conjunction changes to an OR of negations."],["Which expression equals p ∨ (p ∧ q)?",["q","p","p ∧ q","p ∨ q"],1,"The absorption law gives p because p already includes every case in p ∧ q."]],
  [["Which is false when p=F and q=T?",["¬p","q","p ∨ q","p ↔ q"],3,"The biconditional is false because the truth values differ."],["Which is equivalent to ¬(p ↔ q)?",["p ∧ q","(p ∧ ¬q) ∨ (¬p ∧ q)","¬p ∧ ¬q","p ↔ q"],1,"Negating a biconditional selects exactly the rows with different truth values."]],
  [["From p and p → q, which conclusion follows by modus ponens?",["q","¬q","¬p","p ↔ q"],0,"The first premise supplies the antecedent, so q follows."],["Which argument is hypothetical syllogism?",["p → q, q, so p","p → q, ¬p, so ¬q","p → q, q → r, so p → r","p ∨ q, p, so ¬q"],2,"Under p, the first implication gives q, and the second then gives r."]],
  [["Which expression describes switches p and q in series, in parallel with r?",["(p ∧ q) ∨ r","p ∧ q ∧ r","(p ∨ q) ∧ r","p ∨ q ∨ r"],0,"The series path needs both p and q. The alternative r path is sufficient by itself."],["Which circuit is closed exactly when both p and q are closed?",["A single switch p","Two switches in parallel","A single switch q","Two switches in series"],3,"In series, either open switch breaks the single conducting path."]],
  [["How many subsets does a four-element set have?",["8","12","16","24"],2,"Each of four elements can be included or excluded, giving 2⁴ subsets."],["How many subsets does the empty set have?",["0","1","2","Infinitely many"],1,"Its only subset is the empty set itself."]],
  [["If A={2,4,6} and B={4,6,8}, what is A∩B?",["{2,8}","{2,4,6,8}","{4,6}","{2}"],2,"The elements present in both sets are 4 and 6."],["If A={1,3,5} and B={3,7}, what is B−A?",["{7}","{1,5}","{3}","{1,3,5,7}"],0,"The set difference keeps members of B that do not belong to A."]],
  [["Which expression equals A ∪ (A ∩ B)?",["B","A ∩ B","A ∪ B","A"],3,"The absorption law applies because A already contains A ∩ B."],["For subsets of U, what is (A ∩ B)ᶜ?",["Aᶜ ∪ Bᶜ","Aᶜ ∩ Bᶜ","A ∪ B","A ∩ B"],0,"Outside the intersection means outside at least one of the two sets."]],
  [["Of 45 students, 25 study A, 20 study B and 10 study both. How many study exactly one?",["15","25","30","35"],1,"Subtract the overlap from each count: (25−10)+(20−10)=25."],["Of 60 students, 32 study A, 25 study B and 12 study both. How many study neither?",["12","13","15","17"],2,"The union has 32+25−12=45 students, so 60−45=15 study neither."]],
  [["If |A|=4 and |B|=3, how many pairs are in B × A?",["7","12","16","24"],1,"There are 3 choices for the first coordinate and 4 for the second."],["How many subsets of A × B are there when |A|=2 and |B|=2?",["4","8","12","16"],3,"The Cartesian product has four pairs. Each pair may be included or excluded, giving 2⁴ relations."]],
  [["On integers, aRb means a≤b. Which property fails?",["Reflexivity","Transitivity","Symmetry","Antisymmetry"],2,"1≤2 is true, but 2≤1 is false."],["Which relation on integers is reflexive, symmetric and transitive?",["a<b","a=b","a≤b","a=b+1"],1,"Equality relates each integer to itself, works in both directions, and chains transitively."]],
  [["For R={(1,2),(2,2)} on {1,2}, what is its matrix in that order?",["[[0,1],[0,1]]","[[0,0],[1,1]]","[[1,0],[1,0]]","[[1,1],[0,0]]"],0,"Place ones at row 1 column 2 and row 2 column 2."],["What does a main diagonal of all ones in a relation matrix show?",["Symmetry","Transitivity","Reflexivity","The relation is empty"],2,"A diagonal one records a self-pair. Reflexivity requires all self-pairs."]],
  [["Find R⁻¹ if R={(1,b),(2,c)}.",["{(1,b),(2,c)}","{(b,2),(c,1)}","{(b,1),(c,2)}","{(b,1),(b,2)}"],2,"Swap the coordinates of each original pair."],["If (a,2) and (a,3) are in R, which pairs must be in R⁻¹?",["(2,a) and (3,a)","(a,2) and (a,3)","(2,3) and (3,2)","Only (2,a)"],0,"The inverse reverses every ordered pair independently."]],
  [["Which relation from {a,b} to {1,2} is a function?",["{(a,1),(a,2)}","{(a,2),(b,1)}","{(a,1)}","{(a,1),(b,1),(b,2)}"],1,"Each of a and b must appear exactly once as a first coordinate."],["For f(x)=x²−1 on the domain {−1,0,1}, what is the range?",["{−1,0,1}","{0,1}","{−1,1}","{−1,0}"],3,"The outputs are 0, −1, and 0. The range lists the distinct outputs."],["For f: {1,2,3} → {0,1,2,3}, with f(x)=x−1, what is its range?",["{1,2,3}","{0,1,2}","{0,1,2,3}","{0,1}"],1,"Substitute the three allowed inputs. The outputs are 0, 1, and 2. The codomain includes 3, but the range does not."],["What is the real domain of f(x)=1/(x−4)?",["ℝ","(4,∞)","ℝ except 4","[4,∞)"],2,"The denominator is zero at 4. Every other real input gives a defined output."],["What is the range of f(x)=√(x−2)+3 on its full real domain?",["[2,∞)","(3,∞)","(−∞,3]","[3,∞)"],3,"The square root takes every value from 0 upward, so adding 3 gives every value from 3 upward."]],
  [["How is f: ℝ→ℝ, f(x)=x+7, classified?",["Injective only","Surjective only","Bijective","Neither"],2,"Every real target y has the unique preimage y−7."],["How is f: ℤ→ℤ, f(n)=2n, classified?",["Injective only","Surjective only","Bijective","Neither"],0,"Equal outputs imply equal inputs, but odd integers are never outputs."],["Let f: {1,2,3} → {a,b,c}, with f(1)=a, f(2)=a, and f(3)=b. How is f classified?",["Injective only","Surjective only","Bijective","Neither"],3,"Inputs 1 and 2 share output a, so f is not injective. No input maps to c, so f is not onto."],["How is f: ℝ → [0,∞), f(x)=x², classified?",["Injective only","Surjective only","Bijective","Neither"],1,"Every y≥0 has a preimage √y, so f is onto. The inputs 1 and −1 share output 1, so it is not one-to-one."],["How is f: ℤ → ℤ, f(n)=n+1, classified?",["Neither","Injective only","Bijective","Surjective only"],2,"For every integer y, exactly one integer, y−1, maps to y. This proves both one-to-one and onto."]],
  [["What is the inverse of f(x)=3x+6 over ℝ?",["3x−6","(x+6)/3","x/3+6","(x−6)/3"],3,"Solving y=3x+6 for x gives (y−6)/3."],["What is the inverse of f(x)=5−x over ℝ?",["x−5","5−x","x+5","1/(5−x)"],1,"Applying f twice gives 5−(5−x)=x."],["For f(x)=4x−5 over ℝ, what is f⁻¹(7)?",["3","½","23","7"],0,"Solve f(x)=7: 4x−5=7 gives x=3. The inverse returns this input."],["For f:[0,∞) → [3,∞), f(x)=x²+3, what is f⁻¹(y)?",["√y−3","±√(y−3)","√(y−3)","(y−3)²"],2,"Solve x²=y−3. Because the original inputs satisfy x≥0, take only the nonnegative root."],["If f maps [2,5] bijectively onto [7,13], which is the domain of f⁻¹?",["[2,5]","[2,13]","(7,13)","[7,13]"],3,"The inverse takes the outputs of f as inputs. Its domain is the range of f, including both endpoints."]],
  [["If f(x)=x² and g(x)=x+1, find (f∘g)(2).",["5","6","8","9"],3,"Apply g first: g(2)=3. Then f(3)=9."],["If f(x)=2x and g(x)=x−3, find (g∘f)(5).",["4","5","7","10"],2,"f(5)=10 and g(10)=7."],["If f(x)=x+4 and g(x)=3x, what is (g ∘ f)⁻¹(18)?",["6","2","10","14"],1,"Undo g first: 18/3 = 6. Then undo f: 6 − 4 = 2."],["For f(x)=x−2 and g(x)=4x, what is (g∘f)⁻¹(20)?",["3","5","7","22"],2,"Undo g first: 20/4=5. Undo f by adding 2, giving 7."],["If f(x)=2x and g(x)=x+5, solve (g∘f)(x)=19.",["5","7","9","12"],1,"The composition gives 2x+5=19, so x=7."],["Let f: X → Y and g: Y → Z. Which function takes x ∈ X to g(f(x))?",["g ∘ f","f ∘ g","g⁻¹ ∘ f","f⁻¹ ∘ g"],0,"Apply f first to send x from X to Y, then apply g to send f(x) from Y to Z. The composition is g ∘ f: X → Z, with (g ∘ f)(x) = g(f(x))."],["Let h: A → B and k: C → A. Which function is defined on C by applying k first and h second?",["k ∘ h: C → B","h ∘ k: C → B","h ∘ k: B → C","h ∘ k: A → C"],1,"The inner function k takes an input from C and returns a value in A. The outer function h then returns a value in B. Thus (h ∘ k)(x) = h(k(x)) and h ∘ k maps C to B."],["Let f(x)=x² and g(x)=x+3 on ℝ. Which pair gives (g ∘ f)(2) and (f ∘ g)(2), in that order?",["25 and 7","7 and 25","7 and 7","25 and 25"],1,"For g ∘ f, square 2 first and then add 3 to get 7. For f ∘ g, add 3 first and then square 5 to get 25."],["Let f: ℝ → ℝ be f(x)=x−4, and let g:[0,∞) → ℝ be g(t)=√t. What is the domain of g ∘ f?",["ℝ","[0,∞)","(4,∞)","[4,∞)"],3,"The output of the inner function must lie in the domain of g. Require x−4 ≥ 0, so x ≥ 4. At x=4 the square root of 0 is defined."]],
  [["Find the seventh term of 2,6,10,… with first term 2.",["24","26","28","30"],1,"Add six increments of 4: 2+24=26."],["Find term 5 of 3,9,27,… with first term 3.",["81","162","243","729"],2,"Four multiplications by 3 give 3·3⁴=243."]],
  [["Sum the first five terms of 2,4,8,…",["30","60","62","64"],2,"The sum is 2(2⁵−1)=62."],["Sum the first six terms of 1,4,7,…",["45","48","50","51"],3,"The sixth term is 16, so six terms average (1+16)/2 and sum to 51."]],
  [["If a₀=3 and aₙ=aₙ₋₁+4, find a₄.",["15","16","19","23"],2,"Apply four increments of 4 to 3, giving 19."],["If a₀=1 and aₙ=3aₙ₋₁, find a₃.",["9","18","27","81"],2,"Three successive multiplications by 3 give 27."]],
  [["If b₀=1, b₁=2 and bₙ=bₙ₋₁+bₙ₋₂, find b₄.",["5","8","11","13"],1,"The next terms are b₂=3, b₃=5 and b₄=8."],["If c₀=1, c₁=3 and cₙ=cₙ₋₁+2cₙ₋₂, find c₃.",["7","9","11","13"],2,"c₂=3+2=5 and c₃=5+6=11."]],
  [["Which row disproves p→q, ¬p, therefore ¬q?",["p=T,q=T","p=F,q=T","p=T,q=F","p=F,q=F"],1,"The implication and ¬p are true, while ¬q is false. This is denying the antecedent."],["Which row disproves p∨q, p, therefore ¬q?",["p=T,q=T","p=T,q=F","p=F,q=T","p=F,q=F"],0,"Inclusive OR allows both premises true while ¬q is false."]],
  [["If the set sizes are 20, 15, 10, pair overlaps 4, 3, 2 and triple overlap 1, what is the union size?",["34","35","36","37"],3,"Use inclusion–exclusion: 45−9+1=37."],["In a group of 70, |A|=30, |B|=24, |C|=18, pair overlaps are 6, 5, 4, and the triple overlap is 3. How many are in none?",["7","10","12","15"],1,"The union has 72−15+3=60, leaving 10 outside."]],
  [["If R={(2,1),(1,3)}, which missing pair is required for transitivity?",["(1,2)","(2,3)","(3,2)","(2,2)"],1,"The chain from 2 through 1 to 3 requires (2,3)."],["If R={(1,2),(2,1)}, which extra pairs are required for transitivity?",["Only (1,1)","Only (2,2)","Both (1,1) and (2,2)","No pairs"],2,"The two-step cycles require both self-pairs."]],
  [["Let f(x) = x² − 4 and c = −3. What is (cf)(x)?",["−3x² − 12","−3x² + 12","−3x² − 4","9x² − 4"],1,"Multiply each term by −3: (cf)(x) = (−3)(x² − 4) = −3x² + 12. The constant becomes positive because (−3)(−4) = 12."],["Let f(x) = 6x + 8 and c = ½. What is (cf)(x)?",["3x + 8","6x + 4","3x + 2","3x + 4"],3,"Multiply both terms by ½: (cf)(x) = ½(6x + 8) = 3x + 4. Multiplying the output by ½ is different from replacing x with x/2."],["Let f(x)=x²+1 and c=3. What are (cf)(2) and f(c·2), respectively?",["15 and 37","37 and 15","15 and 15","37 and 37"],0,"First compute f(2)=5 and multiply its output by 3 to get 15. In the second expression the input is 3·2=6, so f(6)=37."],["Let f(x)=x²−2 and suppose (cf)(3)=−14. Find c.",["2","−7","−2","7"],2,"f(3)=9−2=7. Since (cf)(3)=c·7=−14, dividing by 7 gives c=−2."],["Let f(x)=x+1 and g(x)=x². For c=2, what is (g ∘ (cf))(x)?",["2(x+1)²","4(x+1)²","x²+2","(x+2)²"],1,"First form (cf)(x)=2(x+1). The outer function squares this whole output, so g(2(x+1))=[2(x+1)]²=4(x+1)²."]],
  [["With a₀=3 and aₙ=aₙ₋₁+3n, which is aₙ?",["3+3n(n+1)/2","3+3n","3n²","3+3n(n−1)/2"],0,"Unroll and use the sum of 1 through n."],["If a₀=4 and aₙ=aₙ₋₁+2n−1, which is aₙ?",["4+n","4+2n","4+n(n+1)","4+n²"],3,"The increments are the first n positive odd numbers, whose sum is n²."]]
];

const subjectiveVariants = [
  [["Equivalence by substitution","Simplify (p → q) ∧ p using logical laws.","Replace p → q by ¬p ∨ q (1). Distribute p to obtain (p ∧ ¬p) ∨ (p ∧ q) (1). The contradiction is false, leaving p ∧ q (1)."],["Biconditional counterexample","Decide if p ↔ q and p ∨ q are equivalent. Give a counterexample row if needed.","They are not equivalent (1). Take p=T, q=F (1). Then the biconditional is false and the disjunction is true (1)."]],
  [["Counting a union","Of 60 students, 34 take A, 29 take B and 15 take both. Find exactly one and neither.","Only A=19 and only B=14 (1). Exactly one=33 (1). The union is 48, so neither=12 (1)."],["Recover the overlap","Of 52 students, 30 take A, 26 take B and 8 take neither. Find both and exactly one.","Union=52−8=44 (1). Both=30+26−44=12 (1). Exactly one=44−12=32 (1)."]],
  [["Compose and invert","For f(x)=3x+2 and g(x)=x−1 over ℝ, find f∘g and its inverse. Verify by composition.","(f∘g)(x)=3x−1 (1). The inverse is (x+1)/3 (1). Substitution into 3x−1 gives x (1)."],["Invert a composition","For f(x)=x+4 and g(x)=2x−3 over ℝ, find g∘f and its inverse. Verify by composition.","(g∘f)(x)=2x+5 (1), inverse (x−5)/2 (1), and substituting gives 2((x−5)/2)+5=x (1)."],["Compare a scaled output with a scaled input","Let f(x)=x²+1. Find (3f)(x) and f(3x). Explain why the expressions differ.","(3f)(x)=3(x²+1)=3x²+3 (1 mark). f(3x)=(3x)²+1=9x²+1 (1 mark). Output scaling applies after f, while input scaling changes the argument before applying f (1 mark)."],["Find a domain and range","Find the real domain and range of f(x)=√(x−4)−2. Explain why the lower endpoints are included.","Require x−4≥0, so the domain is [4,∞) (1). The square root takes every value in [0,∞), so the range is [−2,∞) (1). At x=4 the root is zero and f(4)=−2, so both lower endpoints are included (1)."]],
  [["Validity and a missing premise","Prove p→q, q→r, p ⊨ r. Then give a counterexample after removing q→r.","Use p and p→q to get q (1+1). Apply q→r to get r (1). Without q→r take p=T, q=T, r=F (1). The retained premises are true while r is false (1)."],["Proof by cases","Prove p∨q, p→r, q→r ⊨ r. Then show what happens if q→r is removed.","The disjunction gives p or q (1). In each case use the matching implication (2). After removing q→r, p=F, q=T, r=F makes all retained premises true and r false (2)."],["Compose with a scaled function","Let f(x)=x−2 on ℝ and g(t)=√t on [0,∞). Define h=−2f. Find h(x), simplify (g ∘ h)(x), state its domain, and solve (g ∘ h)(x)=4. Explain what changes if you scale the output of g ∘ f by −2 instead.","h(x)=−2(x−2)=4−2x (1 mark). (g ∘ h)(x)=√(4−2x) (1 mark). Require 4−2x≥0, so its domain is (−∞,2] (1 mark). Squaring gives 4−2x=16, so x=−6, which checks in the original equation (1 mark). Scaling the other output gives −2√(x−2), with domain [2,∞) (1 mark)."],["Compare two orders of scaling and composition","Let f(x)=x+1 and g(x)=x². Define A=g ∘ (2f) and B=2(g ∘ f). Find A(x), B(x), and all x where A(x)=B(x). Explain why they differ at other x.","(2f)(x)=2(x+1) (1 mark), so A(x)=4(x+1)² (1 mark). B(x)=2(x+1)² (1 mark). Equality gives 2(x+1)²=0, so x=−1 only (1 mark). Scaling the input to g by 2 squares the factor, while scaling the output gives just a factor of 2 (1 mark)."],["Prove a restricted function is bijective","Let f:[2,∞)→[1,∞) be f(x)=(x−2)²+1. Prove it is one-to-one and onto. Find its inverse and state the inverse domain and range.","Because x−2≥0, equal outputs imply equal nonnegative values of x−2 and hence equal inputs (1). For any y≥1, x=2+√(y−1) belongs to [2,∞) (1) and f(x)=y (1). Thus f⁻¹(y)=2+√(y−1) (1), with domain [1,∞) and range [2,∞) (1)."],["Separate injectivity from surjectivity","Let f:ℤ→ℤ be f(n)=3n+1. Prove it is one-to-one, show why it is not onto, give its range, and find the inverse when the codomain is restricted to that range.","If 3a+1=3b+1, then a=b (1). The target 0 has no integer preimage (1). The range is the integers congruent to 1 modulo 3 (1). With that codomain, the map is onto by definition of its range (1) and f⁻¹(y)=(y−1)/3 is an integer for every y in that range (1)."]],
  [["Classes modulo three","On {0,1,2,3}, define aRb when 3 divides a−b. Prove it is an equivalence relation, then list the classes and its matrix.","Zero is divisible by 3 (1); negate a divisible difference (1); add two such differences (1). Classes are {0,3}, {1}, {2} (1). Matrix rows are [1,0,0,1], [0,1,0,0], [0,0,1,0], [1,0,0,1] (1)."],["Classes on consecutive integers","On {1,2,3,4}, define aRb when a+b is even. Prove it is an equivalence relation. Give the classes and matrix.","Each a+a is even (1); addition is commutative (1); a+b and b+c even imply a+c even after subtracting 2b (1). Classes {1,3}, {2,4} (1). Rows [1,0,1,0], [0,1,0,1], [1,0,1,0], [0,1,0,1] (1)."]],
  [["Shift a recurrence","Let a₀=2 and aₙ=2aₙ₋₁+1. Find a₁,a₂, a closed form, and the sum from a₀ to a₃.","a₁=5,a₂=11 (1). Shift by 1 so aₙ+1=2(aₙ₋₁+1) (1), hence aₙ=3·2ⁿ−1 (1). Sum the four powers of 2 to get 15 (1). Total 45−4=41 (1)."],["Recursion and geometric sums","Let a₀=1 and aₙ=3aₙ₋₁+2. Find a₁,a₂, a closed form, and the sum from a₀ to a₃.","a₁=5,a₂=17 (1). Shift by 1 so aₙ+1=3(aₙ₋₁+1) (1), hence aₙ=2·3ⁿ−1 (1). The sum of four powers of 3 is 40 (1), giving 80−4=76 (1)."]]
];

// Draw one written question from each pool, in increasing difficulty.
const finalWritten = [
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
    ]
  ]],
  [3, "Counting, sample spaces and graphs · Lectures 29–35 and 39–45", [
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
    ]
  ]],
  [3, "Algorithms, counting and graphs · Lectures 27–34 and 39–45", [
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
    ]
  ]],
  [6, "Induction proof · Lectures 23–24", [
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
    ]
  ]],
  [6, "Probability and random variables · Lectures 35–38", [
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
    ]
  ]],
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
    ]
  ]]
];

// Lecture number followed by the zero-based question variants at that difficulty.
const finalObjectiveGroups = [
  ['Easy', [
    [23, 0, 1, 2], [25, 0, 1, 3], [29, 0, 1, 3], [30, 0, 2, 3],
    [34, 0, 1, 2], [35, 0, 1, 2], [39, 0, 1, 6], [44, 0, 1, 2]
  ]],
  ['Intermediate', [
    [26, 2, 3, 4], [27, 1, 4, 5], [33, 3, 5, 7], [36, 0, 3, 4],
    [37, 3, 4, 5], [38, 1, 3, 5], [41, 2, 3, 4], [42, 2, 3, 5]
  ]],
  ['Hardest', [
    [24, 3, 4, 5], [28, 3, 4, 5], [31, 5, 6, 7], [32, 1, 2, 3],
    [40, 3, 4, 5], [43, 3, 4, 5], [45, 3, 4, 5]
  ]]
];
const finalWrittenGroups = ['Easy', 'Intermediate', 'Hardest'];

const scope = new URLSearchParams(location.search).get('scope');
const fullMode = scope === 'full';
const finalMode = scope === 'final';
const lateTerm = fullMode || finalMode;
const fullLectures = globalThis.mth202FullLectures;
const finalWrittenMarks = finalWritten.reduce((total, [marks]) => total + marks, 0);
const objectiveLimit = lateTerm ? 23 : 22;
const attemptsPerCategory = 2;
const testDuration = (lateTerm ? 90 : 60) * 60 * 1000;
const form = document.querySelector('#logic-test');
const intro = document.querySelector('#midterm-intro');
const start = document.querySelector('#midterm-start');
const timer = document.querySelector('#midterm-timer');
const review = document.querySelector('#logic-review');
const solutions = document.querySelector('#logic-solutions');
const objectiveList = document.querySelector('#objective-questions');
const subjectiveList = document.querySelector('#subjective-questions');
let deadline;
let clock;

function add(parent, tag, value, className) {
  const element = document.createElement(tag);
  if (value !== undefined) element.textContent = value;
  if (className) element.className = className;
  parent.append(element);
  return element;
}

let objective;
let subjective;
let lastVersions = [];
let cycleVersions = [];
const versionStorageKey = finalMode ? 'mth202-final-mock-versions'
  : fullMode ? 'mth202-full-term-last-versions' : 'mth202-midterm-last-versions';

try {
  const saved = JSON.parse(localStorage.getItem(versionStorageKey));
  if (Array.isArray(saved)) {
    lastVersions = saved;
  } else if (lateTerm && Array.isArray(saved?.last) && Array.isArray(saved?.cycle)) {
    lastVersions = saved.last;
    cycleVersions = saved.cycle;
  }
} catch {
  // Private browsing or blocked storage can leave selection in memory only.
}

function getObjectivePools() {
  if (finalMode) {
    return finalObjectiveGroups.flatMap(([difficulty, lectures]) => lectures.map(([lecture, ...indices]) => {
      const [topic, ...variants] = fullLectures[lecture - 23];
      return indices.map(index => [topic, ...variants[index], lecture, difficulty]);
    }));
  }
  if (fullMode) {
    return fullLectures.map(([topic, ...variants]) => variants.map(version => [topic, ...version]));
  }
  return objectiveBase.map((question, index) => [
    question,
    ...objectiveVariants[index].concat(
      globalThis.mth202Relations?.objective[index] ?? [],
      globalThis.mth202Sets?.objective[index] ?? [],
      globalThis.mth202Sequences?.objective[index] ?? [],
      globalThis.mth202LogicExtras?.objective[index] ?? []
    ).map(version => [question[0], ...version])
  ]);
}

function chooseQuestions() {
  const objectivePools = getObjectivePools();
  const pools = [...objectivePools];
  if (finalMode) {
    pools.push(...finalWritten.map(([marks, topic, variants]) =>
      variants.map(([prompt, solution]) => [marks, topic, prompt, solution])));
  } else if (!fullMode) {
    pools.push(...subjectiveBase.map((question, index) => [
      question,
      ...subjectiveVariants[index].concat(
        globalThis.mth202Relations?.subjective[index] ?? [],
        globalThis.mth202Sets?.subjective[index] ?? [],
        globalThis.mth202Sequences?.subjective[index] ?? [],
        globalThis.mth202LogicExtras?.subjective[index] ?? []
      ).map(version => [question[0], ...version])
    ]));
  }
  const versions = pools.map((pool, index) => {
    const allVersions = pool.map((_, version) => version);
    if (!lateTerm) {
      const alternatives = allVersions.filter(version => version !== lastVersions[index]);
      return alternatives[Math.floor(Math.random() * alternatives.length)];
    }

    let seen = Array.isArray(cycleVersions[index]) ? cycleVersions[index] : [];
    let remaining = allVersions.filter(version => !seen.includes(version));
    if (remaining.length === 0) {
      seen = [];
      remaining = allVersions;
    }
    const alternatives = remaining.filter(version => version !== lastVersions[index]);
    const choices = alternatives.length ? alternatives : remaining;
    const selected = choices[Math.floor(Math.random() * choices.length)];
    cycleVersions[index] = [...seen, selected];
    return selected;
  });
  lastVersions = versions;
  try {
    const saved = lateTerm ? { last: versions, cycle: cycleVersions } : versions;
    localStorage.setItem(versionStorageKey, JSON.stringify(saved));
  } catch {
    // The next attempt in this tab still uses the in-memory selection.
  }
  const selected = pools.map((pool, index) => pool[versions[index]]);
  objective = selected.slice(0, objectivePools.length);
  subjective = selected.slice(objectivePools.length);
}

function objectiveTitle(topic, index, lecture) {
  if (finalMode) return (index + 1) + '. ' + topic + ' · Lecture ' + lecture;
  return fullMode ? 'Lecture ' + (index + 23) + '. ' + topic : (index + 1) + '. ' + topic;
}

function addFinalWrittenQuestions() {
  subjective.forEach(([marks, topic, prompt], index) => {
    if (index % 2 === 0) add(subjectiveList, 'h3', finalWrittenGroups[index / 2]);
    const card = add(subjectiveList, 'article', undefined, 'panel question');
    const heading = add(card, 'h4', (index + 1) + '. ' + topic + ' · ' + marks + ' marks');
    const promptElement = add(card, 'p', prompt);
    const field = add(card, 'textarea');
    field.name = 'final-written-' + index;
    field.rows = 5;
    field.maxLength = 4000;
    heading.id = field.name + '-heading';
    promptElement.id = field.name + '-prompt';
    field.setAttribute('aria-labelledby', heading.id);
    field.setAttribute('aria-describedby', promptElement.id);
  });
}

function renderQuestions() {
  objectiveList.replaceChildren();
  subjectiveList.replaceChildren();
  let currentDifficulty;
  objective.forEach(([topic, prompt, options, , , lecture, difficulty], index) => {
    if (finalMode && difficulty !== currentDifficulty) {
      add(objectiveList, 'h3', difficulty);
      currentDifficulty = difficulty;
    }
    const card = add(objectiveList, 'article', undefined, 'panel question');
    const heading = add(card, finalMode ? 'h4' : 'h3', objectiveTitle(topic, index, lecture));
    heading.id = 'objective-' + (index + (fullMode ? 23 : 1));
    add(card, 'p', prompt);
    const choices = add(card, 'div', undefined, 'options');
    choices.setAttribute('role', 'radiogroup');
    choices.setAttribute('aria-labelledby', heading.id);
    options.forEach((option, choice) => {
      const label = add(choices, 'label', undefined, 'option');
      const input = add(label, 'input');
      input.type = 'radio';
      input.name = 'objective-' + index;
      input.value = String(choice);
      add(label, 'span', option);
    });
  });

  if (finalMode) {
    addFinalWrittenQuestions();
    return;
  }
  if (fullMode) return;

  for (const marks of [3, 5]) {
    const category = add(subjectiveList, 'section', undefined, 'questions');
    add(category, 'h3', marks + ' marks per question');
    const status = add(category, 'p', '', 'save-status');
    status.setAttribute('role', 'status');
    const choices = subjective.filter(question => question[0] === marks).map((question, index) => {
      const [, topic, prompt] = question;
      const card = add(category, 'article', undefined, 'panel question');
      const name = 'written-' + marks + '-' + index;
      const heading = add(card, 'h4', (index + 1) + '. ' + topic);
      heading.id = name;
      add(card, 'p', prompt);
      const label = add(card, 'label');
      const choice = add(label, 'input');
      choice.type = 'checkbox';
      add(label, 'span', ' Attempt this question');
      const field = add(card, 'textarea');
      field.name = name;
      field.rows = 5;
      field.maxLength = 4000;
      field.setAttribute('aria-labelledby', name);
      return { choice, field };
    });
    function updateChoices() {
      const selected = choices.filter(({ choice }) => choice.checked).length;
      status.textContent = selected + ' of ' + attemptsPerCategory + ' selected.';
      choices.forEach(({ choice, field }) => {
        choice.disabled = selected >= attemptsPerCategory && !choice.checked;
        field.disabled = field.hidden = !choice.checked;
      });
    }
    choices.forEach(({ choice }) => choice.addEventListener('change', updateChoices));
    updateChoices();
  }

}

function updateTimer() {
  const seconds = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
  timer.textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds === 0) finish(true);
}

function finish(expired) {
  if (form.hidden) return;
  clearInterval(clock);
  const responses = new FormData(form);
  let correct = 0;
  solutions.replaceChildren();
  const objectiveReview = add(solutions, 'section', undefined, 'review-chapter');
  add(objectiveReview, 'h3', fullMode ? 'Worked answers by lecture' : 'Section A · Objective review');
  objective.forEach(([topic, prompt, options, key, explanation, lecture], index) => {
    const response = responses.get('objective-' + index);
    const answered = response !== null;
    const isCorrect = answered && Number(response) === key;
    if (isCorrect) correct++;
    const card = add(objectiveReview, 'article', undefined, 'panel question written-review');
    add(card, 'h4', objectiveTitle(topic, index, lecture));
    add(card, 'p', prompt);
    const state = isCorrect ? 'correct' : answered ? 'wrong' : 'incomplete';
    add(card, 'span', isCorrect ? 'Correct' : answered ? 'Incorrect' : 'Unanswered', 'badge ' + state);
    add(card, 'p', 'Your answer: ' + (answered ? options[Number(response)] : 'No answer selected'));
    add(card, 'p', 'Correct answer: ' + options[key]);
    add(card, 'p', explanation);
  });
  if (subjective.length) {
    const writtenReview = add(solutions, 'section', undefined, 'review-chapter');
    add(writtenReview, 'h3', finalMode ? 'Section B · Written review' : 'Section B · Subjective review');
    const marksSeen = new Map();
    subjective.forEach(([marks, topic, prompt, solution], index) => {
      const withinCategory = marksSeen.get(marks) ?? 0;
      marksSeen.set(marks, withinCategory + 1);
      const name = finalMode ? 'final-written-' + index : 'written-' + marks + '-' + withinCategory;
      const response = responses.get(name);
      const card = add(writtenReview, 'article', undefined, 'panel question written-review');
      add(card, 'h4', topic + ' · ' + marks + ' marks');
      add(card, 'p', prompt);
      if (finalMode) add(card, 'h5', 'Your answer');
      const blank = finalMode ? 'Unanswered.' : response === null ? 'Not selected.' : 'Selected but left unanswered.';
      add(card, 'p', response?.trim() || blank, 'written-text response-text');
      if (finalMode) add(card, 'h5', 'Worked solution and marking guide');
      add(card, 'p', solution, 'written-text');
    });
  }
  document.querySelector('#logic-score').textContent =
    (expired ? 'Time expired. ' : '') + 'Objective score: ' + Math.min(correct, objectiveLimit) + '/' + objectiveLimit + ' (' + correct + ' of ' + objective.length + ' correct).';
  form.hidden = true;
  review.hidden = false;
  document.querySelector('#logic-review-title').focus();
}

const modeLink = document.querySelector('#mth-mode-link');
const extraModeLink = add(modeLink.parentElement, 'a', finalMode ? 'Full-term practice' : 'Final-term mock', 'secondary');
extraModeLink.href = finalMode ? '?scope=full' : '?scope=final';

if (lateTerm) {
  const labels = {
    'mth-kicker': 'UNDERGRADUATE PRACTICE',
    'mth-title': finalMode ? 'MTH202 Final-Term Mock Exam' : 'MTH202 Full-Term Practice',
    'mth-scope': '23–45',
    'mth-marks': String(finalMode ? objectiveLimit + finalWrittenMarks : objectiveLimit),
    'mth-minutes': '90',
    'objective-title': finalMode ? 'Section A · Multiple choice' : 'One question per lecture',
    'objective-marks': '23 marks',
    'mth-source': 'Virtual University of Pakistan MTH202 handouts, Lectures 23–45.',
    'midterm-start': finalMode ? 'Start the 90-minute mock' : 'Start the 90-minute practice',
    'mth-mode-link': 'Fall 2026 sample midterm'
  };
  document.title = labels['mth-title'];
  for (const [id, label] of Object.entries(labels)) document.getElementById(id).textContent = label;
  document.querySelectorAll('[data-midterm]').forEach(element => { element.hidden = true; });
  const fullIntro = document.querySelector('#full-intro');
  fullIntro.hidden = false;
  if (finalMode) {
    fullIntro.textContent = 'Answer 23 multiple-choice questions and six written questions. Each section progresses from easy to hardest. The timer starts when you begin, and time expiry submits your answers.';
    const writtenHeading = form.querySelector('[data-midterm]');
    writtenHeading.querySelector('h2').textContent = 'Section B · Written questions';
    writtenHeading.querySelector('strong').textContent = finalWrittenMarks + ' marks';
    writtenHeading.hidden = false;
    const writtenScoreNote = review.querySelector('[data-midterm]');
    writtenScoreNote.textContent = 'The score above covers Section A. Use the worked solutions to self-mark Section B out of ' + finalWrittenMarks + '.';
    writtenScoreNote.hidden = false;
  } else {
    fullIntro.textContent += ' Retakes rotate through each lecture’s question bank.';
  }
  modeLink.href = location.pathname;
  if (fullLectures?.length !== 23) {
    start.disabled = true;
    fullIntro.textContent = 'The full-term question bank is unavailable. The sample midterm is still available.';
  }
}

start.addEventListener('click', () => {
  chooseQuestions();
  renderQuestions();
  intro.hidden = review.hidden = true;
  form.hidden = false;
  deadline = Date.now() + testDuration;
  updateTimer();
  clock = setInterval(updateTimer, 250);
  document.querySelector('#objective-title').focus();
});
form.addEventListener('submit', event => {
  event.preventDefault();
  finish(Date.now() >= deadline);
});
document.querySelector('#logic-retry').addEventListener('click', () => {
  review.hidden = true;
  intro.hidden = false;
  start.focus();
});
