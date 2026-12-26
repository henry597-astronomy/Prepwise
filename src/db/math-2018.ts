import type { Question } from './schema';

// Independently audited against both supplied PDFs. Null answerIndex marks an
// ambiguous printed item or one with no valid printed option; see its explanation.
export type Mathematics2018PackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const mathematics2018Packages = {
  'math-2018-v1': {
    title: 'Mathematics 2018 · First Round ESSLCE',
    year: 2018,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "Consider the data: 11, 13, 15, 17, 19, 21. Which one of the following is the mean deviation from the mean?",
    "options": [
      "4",
      "3.5",
      "4.5",
      "3"
    ],
    "answerIndex": 3,
    "explanation": "The mean is (11 + 13 + 15 + 17 + 19 + 21)/6 = 96/6 = 16. The absolute deviations are 5, 3, 1, 1, 3, and 5, whose mean is 18/6 = 3. Option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 2,
    "prompt": "Consider the quadrilateral ABCD where A=(0,0), B=(−1,1)), C=(0,2) and D=(2,2). Which one of the following is true?",
    "options": [
      "CD is perpendicular to AB.",
      "BC is parallel to AD.",
      "CD is perpendicular to BE.",
      "AB is parallel to CD."
    ],
    "answerIndex": 1,
    "explanation": "Slope(BC) = (2 − 1)/(0 − (−1)) = 1 and slope(AD) = (2 − 0)/(2 − 0) = 1. Therefore BC is parallel to AD, option B. Source notes: the exam prints an extra closing parenthesis after B = (−1,1), and option C refers to an undefined point E; both are retained in the source text.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 3,
    "prompt": "Consider the greatest integer function defined by f(x)=⌊x−1⌋. Which of the following sets is the domain of f?",
    "options": [
      "The set of rational numbers.",
      "The set of integers.",
      "The set of real numbers.",
      "The set of natural numbers."
    ],
    "answerIndex": 2,
    "explanation": "The greatest integer function ⌊x − 1⌋ is defined for every real number x, so its domain is ℝ, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 4,
    "prompt": "Which one of the following relations is a function?",
    "options": [
      "R = {(x, y): x, y ∈ ℝ and y² = x}",
      "R = {(x, y): x, y ∈ ℝ and |y| = x}",
      "R = {(x, y): x, y ∈ ℝ and y = x²}",
      "R = {(x, y): x, y ∈ ℝ and y⁴ = x}"
    ],
    "answerIndex": 2,
    "explanation": "A relation is a function when each input has exactly one output. For y = x², each x determines one y. In the other relations, a positive x generally gives two y-values, so option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 5,
    "prompt": "Which one of the following is a source of cash loan?",
    "options": [
      "Non-government organization to alleviate public problems.",
      "Investors involved in home construction for a community.",
      "Group of investors committed to drilling out underground water.",
      "A money line group investing in health improvement sectors."
    ],
    "answerIndex": 3,
    "explanation": "The intended cash-lending option is D, a money-lending group. Source note: the exam prints “money line group investing,” which is retained in the option.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 6,
    "prompt": "What is the average rate of change of y=f(x) with respect to x on the interval [a,b]?",
    "options": [
      "(f(b) + f(a))/2",
      "(b − a)/(f(b) − f(a))",
      "(f(b) − f(a))/2",
      "(f(b) − f(a))/(b − a)"
    ],
    "answerIndex": 3,
    "explanation": "The average rate of change on [a,b] is the secant slope (f(b) − f(a))/(b − a), option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 7,
    "prompt": "Which one of the following sets is the solution of log₃x + log₃(x−2)=1?",
    "options": [
      "{−1, 3}",
      "{3}",
      "{2}",
      "{0, 2}"
    ],
    "answerIndex": 1,
    "explanation": "The logarithms require x > 2. Combining them gives x(x − 2) = 3, so x² − 2x − 3 = (x − 3)(x + 1) = 0. Only x = 3 satisfies the domain, giving {3}, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 8,
    "prompt": "Given the functions f(x)=ax² and g(x)=ax²+c, for a<0 and c>0. Which of the following statements is true about the graph of f and g?",
    "options": [
      "The graph of f is an upward parabola, and the graph of g is obtained from that of f by shifting it downward by cc units.",
      "The graph of f is a downward parabola, and the graph of g is obtained from that of f by shifting it to the right by cc units.",
      "The graph of f is an upward parabola, and the graph of g is obtained from that of f by shifting it upward by cc units.",
      "The graph of f is a downward parabola, and the graph of g is obtained from that of f by shifting it upward by cc units."
    ],
    "answerIndex": 3,
    "explanation": "Since a < 0, f(x) = ax² is a downward-opening parabola. Adding c > 0 shifts g(x) = ax² + c upward by c units, option D. Source note: the exam prints “cc units.”\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 9,
    "prompt": "Consider the test results of 20 students in a given class: 13, 14, 14, 15, 19, 18, 13, 15, 16, 16, 17, 18, 15, 13, 14, 16, 14, 18, 16, 16. Which one of the following numbers is the mode of the above data?",
    "options": [
      "16",
      "15",
      "14",
      "18"
    ],
    "answerIndex": 0,
    "explanation": "Using the stated 20 results and counting the first row only once, the frequencies are 13: 3; 14: 4; 15: 3; 16: 5; 17: 1; 18: 3; 19: 1. The mode is 16, option A. Source note: the first data row is duplicated at the PDF page break.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 10,
    "prompt": "Consider the figure given below. Which one of the following vectors is equal to AB→ + CD→ + BC→?",
    "options": [
      "CD→",
      "AC→",
      "AD→",
      "BD→"
    ],
    "answerIndex": 2,
    "figure": "/math-2018/figures/q10.png",
    "explanation": "Vector addition is commutative, so AB + CD + BC = AB + BC + CD = AC + CD = AD, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 11,
    "prompt": "Which one of the following equations represents a line that passes through the points (2, -1) and (-3, 4)?",
    "options": [
      "x+y−1=0",
      "x+y+1=0",
      "x−y−1=0",
      "x−y+1=0"
    ],
    "answerIndex": 0,
    "explanation": "The slope through (2,−1) and (−3,4) is (4 − (−1))/(−3 − 2) = −1. Thus y + 1 = −(x − 2), which simplifies to x + y − 1 = 0, option A.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 12,
    "prompt": "What is the coefficient of x³y⁴ in the expansion of (x−2y)⁷?",
    "options": [
      "35",
      "70",
      "560",
      "-280"
    ],
    "answerIndex": 2,
    "explanation": "For x³y⁴ in (x − 2y)⁷, the binomial index is r = 4. The coefficient is C(7,4)(−2)⁴ = 35 × 16 = 560, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 13,
    "prompt": "Which one of the following is NOT a power function?",
    "options": [
      "f(x)=x³",
      "f(x)=3x",
      "f(x)=4x⁻⁶",
      "f(x)=7x^(-1/3)"
    ],
    "answerIndex": null,
    "explanation": "As printed, all four options have the power-function form ax^b: x³ = 1·x³, 3x = 3·x¹, 4x⁻⁶, and 7x^(−1/3). No standard listed definition makes only one option a non-power function. The exam key C and Answer.pdf key B are retained for reference, but there is no unique valid key; answerIndex is null.\nSource key trail: exam booklet=C; Answer.pdf=B; audited answer=none."
  },
  {
    "sourceNumber": 14,
    "prompt": "Given the problem: Maximize Z=3x+y subject to x+y ≥ 2, y+2x ≤ 4, y ≥ 1, x ≥ 0. Which one of the following is the maximum value of Z?",
    "options": [
      "2",
      "5.5",
      "4",
      "5.8"
    ],
    "answerIndex": 1,
    "explanation": "The feasible vertices are (0,2), (0,4), (1,1), and (1.5,1). Their Z = 3x + y values are 2, 4, 4, and 5.5 respectively. The maximum is 5.5 at (1.5,1), option B; the supplied key C is incorrect.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=B."
  },
  {
    "sourceNumber": 15,
    "prompt": "Let r₁ and r₂ be the roots of the quadratic equation 2x²+3x−4=0. Which one of the following is equal to 1/r₁² + 1/r₂²?",
    "options": [
      "3/4",
      "25/16",
      "3/16",
      "1/4"
    ],
    "answerIndex": 1,
    "explanation": "By Vieta’s formulas, r₁ + r₂ = −3/2 and r₁r₂ = −2. Therefore 1/r₁² + 1/r₂² = ((r₁ + r₂)² − 2r₁r₂)/(r₁r₂)² = (9/4 + 4)/4 = 25/16, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 16,
    "prompt": "Consider the matrix A = [[-1, 2, 1], [3, 4, 2], [1, 1, 5]]. Which of the following statements is true about the minor of the entries of A?",
    "options": [
      "The cofactor of 3 is 9.",
      "The cofactor of 4 is -6.",
      "The minor of 4 is 6.",
      "The minor of 3 is -9."
    ],
    "answerIndex": 1,
    "explanation": "For entry 3 at row 2, column 1, the minor is det([[2,1],[1,5]]) = 9 and the cofactor is −9, so A and D are false. For entry 4 at row 2, column 2, the minor is det([[-1,1],[1,5]]) = −6 and the cofactor sign is positive, so its cofactor is −6: option B. Source note: the prompt says “minor,” while the options mix minor and cofactor terminology.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=B."
  },
  {
    "sourceNumber": 17,
    "prompt": "Consider the graph of a polynomial function below. Which one of the following functions represents the above graph?",
    "options": [
      "f(x)=x³+x+1",
      "f(x)=x³−x+1",
      "f(x)=x³−x"
    ],
    "answerIndex": 2,
    "figure": "/math-2018/figures/q17.png",
    "explanation": "The graph passes through (−1,0), (0,0), and (1,0) and rises to the right. The cubic f(x) = x(x − 1)(x + 1) = x³ − x matches, option C. Source note: only three options are printed.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 18,
    "prompt": "In the figure below, let m(∠DAC)=15° and m(arc BC)=70°. What is the measure of arc CD?",
    "options": [
      "42.5°",
      "55°",
      "30°",
      "40°"
    ],
    "answerIndex": 3,
    "figure": "/math-2018/figures/q18.png",
    "explanation": "For the tangent–secant angle outside a circle, 15° = 1/2(arc BC − arc CD) = 1/2(70° − arc CD). Thus arc CD = 70° − 30° = 40°, option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 19,
    "prompt": "Consider the right-angled triangle △ABC below, where AC=5cm and BC=4cm. Which one of the following is the length of BD?",
    "options": [
      "5.76cm",
      "2.4cm",
      "5cm",
      "7cm"
    ],
    "answerIndex": 1,
    "figure": "/math-2018/figures/q19.png",
    "explanation": "AB = √(AC² − BC²) = √(25 − 16) = 3 cm. Equating the triangle area computed two ways gives (1/2)(AB)(BC) = (1/2)(AC)(BD), so BD = (3 × 4)/5 = 2.4 cm, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 20,
    "prompt": "Which one of the following is true about definite integrals?",
    "options": [
      "∫ₐᵇ f(x)dx = 0, a ≠ 0",
      "∫ₐᵇ(f(x) + g(x))dx = ∫ₐᵇ f(x)dx + ∫ₐᵇ g(x)dx",
      "∫ₐᵇ f(x)dx = ∫ₐᵇ g(x)dx",
      "∫ₐᵇ(f(x) − g(x))dx = ∫ₐᵇ(g(x) − f(x))dx"
    ],
    "answerIndex": 1,
    "explanation": "Definite integrals are linear: ∫ₐᵇ(f(x) + g(x))dx = ∫ₐᵇf(x)dx + ∫ₐᵇg(x)dx, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 21,
    "prompt": "Which of the following statements defines a circle?",
    "options": [
      "It is the set of points in a plane formed by the intersection of two secants in the plane.",
      "It is the set of points in a space formed by the intersection of two secants in the space.",
      "It is the set of points in a space each of which is equidistant from a fixed point in the space.",
      "It is the set of points in a plane each of which is equidistant from a fixed point in the plane."
    ],
    "answerIndex": 3,
    "explanation": "A circle is the set of points in a plane at a constant distance from a fixed center. The corresponding set in space is a sphere, so option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 22,
    "prompt": "What is the transpose of the matrix M = [[1, 2, 1], [0, -1, 3], [2, 1, 5]]?",
    "options": [
      "[[1, 0, 2], [2, -1, 1], [1, 3, 5]]",
      "[[1, 2, 1], [2, -1, 3], [0, 1, 5]]",
      "[[2, 1, 5], [0, -1, 3], [1, 2, 1]]",
      "[[1, 2, 2], [0, -1, 1], [1, 3, 5]]"
    ],
    "answerIndex": 0,
    "explanation": "Transposition interchanges rows and columns. The transpose is [[1,0,2],[2,−1,1],[1,3,5]], option A. The exam booklet key B is incorrect; Answer.pdf gives A.\nSource key trail: exam booklet=B; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 23,
    "prompt": "Which one of the following sets is the domain of the rational function f(x) = (x³ + x²)/(x⁴ + 2x² − 3)?",
    "options": [
      "ℝ\\{1}",
      "ℝ\\{−1, 1}",
      "ℝ\\{−3, 1}",
      "ℝ\\{−1, 1, −3}"
    ],
    "answerIndex": 1,
    "explanation": "The denominator factors as x⁴ + 2x² − 3 = (x² + 3)(x² − 1). Its real zeros are x = −1 and x = 1, so the original function’s domain is ℝ ∖ {−1,1}, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 24,
    "prompt": "Which of the following statements is true in borrowing money?",
    "options": [
      "The borrower only pays back the principal amount.",
      "The lender assumes no risk when giving out a loan.",
      "Borrowing money involves an agreement to repay the principal amount along with accrued interestz",
      "Collateral is always required for any type of financial borrowing."
    ],
    "answerIndex": 2,
    "explanation": "Borrowing money involves repaying the principal plus accrued interest, option C. Source note: the exam prints the trailing word “interestz.”\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 25,
    "prompt": "Let f(x)=2x+1/x−1. Which of the following equations is the equation of the tangent line to the graph of f at (2,f(2))?",
    "options": [
      "3x+y=11",
      "y−3x=−1",
      "x+3y=17",
      "3x−y=13"
    ],
    "answerIndex": null,
    "explanation": "The exam prints f(x) = 2x + 1/x − 1 without grouping. Under standard order of operations, f(2) = 7/2 and f′(2) = 7/4, so the tangent is y = 7x/4, or 7x − 4y = 0, which is not an option. Answer.pdf instead assumes f(x) = (2x + 1)/(x − 1), for which A would be correct. Because that grouping is not shown in the exam, answerIndex is null.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=none."
  },
  {
    "sourceNumber": 26,
    "prompt": "What is the measure of each interior angle of a regular polygon with 15 sides?",
    "options": [
      "144°",
      "150°",
      "156°",
      "162°"
    ],
    "answerIndex": 2,
    "explanation": "Each interior angle of a regular 15-gon is ((15 − 2) × 180°)/15 = 13 × 12° = 156°, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 27,
    "prompt": "Let f(x)=x³+4x and g(x)=3x³−x². What is the derivative of (f+g)(x)?",
    "options": [
      "12x²−2x+4",
      "4x³−x²+4x",
      "12x²−x+4",
      "9x²−2x+4"
    ],
    "answerIndex": 0,
    "explanation": "(f + g)(x) = (x³ + 4x) + (3x³ − x²) = 4x³ − x² + 4x. Its derivative is 12x² − 2x + 4, option A. The exam key A is correct; Answer.pdf’s D and its rearranged functions are inconsistent with the printed prompt.\nSource key trail: exam booklet=A; Answer.pdf=D; audited answer=A."
  },
  {
    "sourceNumber": 28,
    "prompt": "Let A={x∈ℝ:x³−x=0} and B={x∈ℤ:−1≤x<3}. What is the relative complement of B with respect to A (i.e., A\\B)?",
    "options": [
      "{2}",
      "{0, 1}",
      "∅",
      "{−1, 0, 1}"
    ],
    "answerIndex": 2,
    "explanation": "A = {x ∈ ℝ : x³ − x = 0} = {−1,0,1}, while B = {−1,0,1,2}. Every element of A is in B, so A ∖ B = ∅, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 29,
    "prompt": "Given the set B={∅,{−2,0}}, what is the power set of B?",
    "options": [
      "{∅, {−2, 0}}",
      "{∅, {∅}, {{−2, 0}}, {∅, {−2, 0}}}",
      "{{∅}, {{−2, 0}}}",
      "{∅, {−2}, {0}, {−2, 0}}"
    ],
    "answerIndex": 1,
    "explanation": "B has two elements, ∅ and {−2,0}. Its power set has four subsets: ∅, {∅}, {{−2,0}}, and {∅,{−2,0}}. This is option B; both supplied keys D are incorrect.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=B."
  },
  {
    "sourceNumber": 30,
    "prompt": "What is the simplified form of log₁₆(4) − log₂(√12.5) + log₀.₅(2)?",
    "options": [
      "log₂(5)",
      "1−log₂(5)",
      "−log₂(5)",
      "0"
    ],
    "answerIndex": 2,
    "explanation": "log₁₆(4) = 1/2 and log₀.₅(2) = −1. Also log₂(√12.5) = log₂(5) − 1/2. Therefore the expression is 1/2 − (log₂(5) − 1/2) − 1 = −log₂(5), option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 31,
    "prompt": "Which statement is true about the graphs of the exponential functions f(x)=a^x and g(x)=(1/a)^x where a>1?",
    "options": [
      "They are reflections of each other across the x-axis.",
      "They are reflections of each other across the y-axis.",
      "They never intersect each other.",
      "Both functions are monotonically increasing."
    ],
    "answerIndex": 1,
    "explanation": "Since (1/a)ˣ = a⁻ˣ = f(−x), the graph of g is the reflection of the graph of f across the y-axis, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 32,
    "prompt": "Which of the following statements is NOT true about the mean of a given data set?",
    "options": [
      "It is highly affected by extreme values (outliers).",
      "The sum of the deviations of the items from the mean is always zero.",
      "It must always be one of the actual data values present in the set.",
      "It uses every value in the data set for its calculation."
    ],
    "answerIndex": 2,
    "explanation": "The mean need not be one of the data values; for example, the mean of {1,2} is 1.5. Thus C is not true. The other statements are standard properties of the mean.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 33,
    "prompt": "Which one of the following numbers is an irrational number?",
    "options": [
      "3.14159 (terminating)",
      "√16",
      "22/7",
      "π"
    ],
    "answerIndex": 3,
    "explanation": "A terminating decimal, √16 = 4, and 22/7 are rational. π is non-terminating and non-repeating, hence irrational, option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 34,
    "prompt": "What is the area of the parallelogram spanned by the vectors u→=i−2j+k and v→=2i+2j−k?",
    "options": [
      "√14",
      "3√5",
      "9",
      "√35"
    ],
    "answerIndex": 1,
    "explanation": "For u = (1,−2,1) and v = (2,2,−1), u × v = (0,3,6). The parallelogram area is |u × v| = √(0² + 3² + 6²) = √45 = 3√5, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 35,
    "prompt": "What is the fundamental period of the function f(x)=sin(x)?",
    "options": [
      "π/2",
      "π",
      "2π",
      "4π"
    ],
    "answerIndex": 2,
    "explanation": "The fundamental period of sin(x) is 2π radians, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 36,
    "prompt": "What is the simplified form of the expression (√45 + 1/√5)(√5 − √20)?",
    "options": [
      "16",
      "-16",
      "8",
      "-8"
    ],
    "answerIndex": 1,
    "explanation": "√45 + 1/√5 = 3√5 + 1/√5 = 16/√5, and √5 − √20 = √5 − 2√5 = −√5. Their product is −16, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 37,
    "prompt": "In statistical sampling, if a population is divided into homogeneous groups and a random sample is drawn from each group, this method is known as:",
    "options": [
      "Simple random sampling",
      "Cluster sampling",
      "Stratified sampling",
      "Systematic sampling"
    ],
    "answerIndex": 2,
    "explanation": "Dividing a population into homogeneous subgroups (strata) and randomly sampling from each group is stratified sampling, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 38,
    "prompt": "A mathematics exam contains 10 multiple-choice questions and 3 short-answer questions. According to the multiplication principle, how many ways can a student select exactly one multiple-choice question and exactly one short-answer question to solve first?",
    "options": [
      "13",
      "30",
      "10³",
      "C(13, 2)"
    ],
    "answerIndex": 1,
    "explanation": "By the multiplication principle, there are 10 × 3 = 30 ways to select one question of each type, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 39,
    "prompt": "A translation vector maps the origin (0,0) to the point (−2,4). Under this same translation, what is the image of the point (3,1)?",
    "options": [
      "(5,−3)",
      "(1,5)",
      "(−6,4)",
      "(−5,3)"
    ],
    "answerIndex": 1,
    "explanation": "The translation vector is (−2,4). Applying it to (3,1) gives (3 − 2,1 + 4) = (1,5), option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 40,
    "prompt": "If the initial point of a vector is A(2,−1,4) and the terminal point is B(4,3,2), what is the position vector AB?",
    "options": [
      "⟨−2,−4,2⟩",
      "⟨6,2,6⟩",
      "⟨2,4,−2⟩",
      "⟨8,−3,8⟩"
    ],
    "answerIndex": 2,
    "explanation": "AB = B − A = (4 − 2,3 − (−1),2 − 4) = (2,4,−2), option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 41,
    "prompt": "Let vector u→ have an initial point at (1,2) and a terminal point at (−3,6). What are the components of the vector −1/2u→?",
    "options": [
      "⟨2,−2⟩",
      "⟨−2,2⟩",
      "⟨4,−4⟩",
      "⟨1,−1⟩"
    ],
    "answerIndex": 0,
    "explanation": "u = (−3 − 1,6 − 2) = (−4,4). Therefore −1/2u = (2,−2), option A.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 42,
    "prompt": "Consider the rational function f(x)=x²−4/x−2. The domain of f is the set of all real numbers EXCEPT:",
    "options": [
      "-2",
      "2",
      "0",
      "The domain is all real numbers."
    ],
    "answerIndex": 2,
    "explanation": "Using the printed expression and standard order of operations, f(x) = x² − 4/x − 2. The only restricted real input is x = 0 because of 4/x, so the domain excludes 0: option C. Both supplied keys instead assume (x² − 4)/(x − 2), which would exclude 2 (B); that grouping is not printed.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=C."
  },
  {
    "sourceNumber": 43,
    "prompt": "Which of the following properties of matrices and scalar multiplication r is TRUE for any two matrices A and B of the same dimension?",
    "options": [
      "r(AB)=(rA)(rB)",
      "r(A+B)=rA+rB",
      "(A+B)ᵀ=Aᵀ−Bᵀ",
      "det(A+B)=det(A)+det(B)"
    ],
    "answerIndex": 1,
    "explanation": "Scalar multiplication distributes over matrix addition: r(A + B) = rA + rB for matrices of the same dimensions, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 44,
    "prompt": "If A is a 3×3 square matrix, which of the following is always true about its transpose Aᵀ?",
    "options": [
      "det(Aᵀ)=−det(A)",
      "det(Aᵀ)=1/det(A)",
      "det(Aᵀ)=det(A)",
      "Aᵀ=A⁻¹"
    ],
    "answerIndex": 2,
    "explanation": "Transposing a square matrix does not change its determinant: det(Aᵀ) = det(A), option C. Source note: the exam prints “AA” where the options refer to A; this package reads it as the single matrix A.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 45,
    "prompt": "Let A be a 3×3 invertible matrix with determinant |A|=4. What is the determinant of 2(A⁻¹)?",
    "options": [
      "1/2",
      "2",
      "8",
      "1/4"
    ],
    "answerIndex": 1,
    "explanation": "For a 3 × 3 matrix, det(2A⁻¹) = 2³ det(A⁻¹) = 8 × (1/det(A)) = 8/4 = 2, option B. Source note: the exam prints “AA” where the options refer to A; this package reads it as the single matrix A.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 46,
    "prompt": "What is the solution set for the radical equation √(x² + 3x) = 2?",
    "options": [
      "{1,−4}",
      "{1,4}",
      "{−1,4}",
      "{−1,−4}"
    ],
    "answerIndex": 0,
    "explanation": "Squaring gives x² + 3x = 4, so (x + 4)(x − 1) = 0 and x = −4 or 1. Both give a radicand of 4 and satisfy the original equation, giving {1,−4}, option A.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 47,
    "prompt": "Using logarithm rules, which expression is equivalent to log₃(9x²)?",
    "options": [
      "2log₃(3x)",
      "2+2log₃(x)",
      "9log₃(x²)",
      "3+2log₃(x)"
    ],
    "answerIndex": null,
    "explanation": "The original expression is defined for x ≠ 0. Options A and B require x > 0 and are equal to each other there; neither reproduces the original expression for x < 0. If the intended domain is x > 0, A and B are both equivalent, so there is no unique key. The supplied key B is retained for reference; answerIndex is null.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=none."
  },
  {
    "sourceNumber": 48,
    "prompt": "Given the exponential functions f(x)=2^x and g(x)=0.5^x, which statement describes their monotonicity?",
    "options": [
      "Both functions are increasing.",
      "Both functions are decreasing.",
      "f(x) is decreasing and g(x) is increasing.",
      "f(x) is increasing and g(x) is decreasing."
    ],
    "answerIndex": 3,
    "explanation": "An exponential bˣ increases when b > 1 and decreases when 0 < b < 1. Thus 2ˣ increases and 0.5ˣ decreases, option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 49,
    "prompt": "In an arithmetic progression, the first term is 11 and the common difference is −13. What is the sum of the first 7 terms?",
    "options": [
      "-28",
      "-196",
      "-67",
      "196"
    ],
    "answerIndex": 1,
    "explanation": "For the arithmetic series, S₇ = (7/2)[2(11) + 6(−13)] = (7/2)(22 − 78) = −196, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 50,
    "prompt": "In a geometric sequence, the first term is g₁=2 and the fifth term is g₅=8 (assume the common ratio is positive). What is the value of the 13th term (g₁₃)?",
    "options": [
      "32",
      "64",
      "128",
      "256"
    ],
    "answerIndex": 2,
    "explanation": "From g₅ = 2r⁴ = 8, we get r⁴ = 4. Then g₁₃ = 2r¹² = 2(r⁴)³ = 2 × 64 = 128, option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 51,
    "prompt": "The infinite repeating decimal 0.373737... can be expressed as which rational fraction in lowest terms?",
    "options": [
      "37/100",
      "37/99",
      "37/90",
      "1/3"
    ],
    "answerIndex": 1,
    "explanation": "Let x = 0.373737…. Then 100x = 37.373737…, so 99x = 37 and x = 37/99, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 52,
    "prompt": "According to the properties of integration, which of the following is equivalent to ∫(3f(x)−g(x))dx?",
    "options": [
      "3∫f(x)dx · ∫g(x)dx",
      "∫3f(x)dx − ∫g(x)dx",
      "3(∫f(x)dx − ∫g(x)dx)",
      "∫f(x)dx − 3∫g(x)dx"
    ],
    "answerIndex": 1,
    "explanation": "By linearity, ∫(3f(x) − g(x))dx = 3∫f(x)dx − ∫g(x)dx = ∫3f(x)dx − ∫g(x)dx, option B. The exam key A is incorrect; Answer.pdf gives B.\nSource key trail: exam booklet=A; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 53,
    "prompt": "Three vertices of a parallelogram ABCD are A(0,0), B(5,0), and C(7,4). If AD is parallel to BC, what are the coordinates of vertex D?",
    "options": [
      "(2,4)",
      "(−2,4)",
      "(12,4)",
      "(2,−4)"
    ],
    "answerIndex": 0,
    "explanation": "In parallelogram ABCD, AD = BC. Since BC = C − B = (7 − 5,4 − 0) = (2,4), D = A + BC = (2,4), option A.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 54,
    "prompt": "If α and β are complementary angles (α+β=90°), which of the following trigonometric relations is always true?",
    "options": [
      "sin(α)=sin(β)",
      "tan(α)=tan(β)",
      "sin(α)=cos(β)",
      "sec(α)=cos(β)"
    ],
    "answerIndex": 2,
    "explanation": "Because α + β = 90°, β = 90° − α. The co-function identity gives sin(α) = cos(β), option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  },
  {
    "sourceNumber": 55,
    "prompt": "In descriptive statistics, the third decile (D₃) corresponds to which percentile?",
    "options": [
      "3rd percentile",
      "30th percentile",
      "33rd percentile",
      "70th percentile"
    ],
    "answerIndex": 1,
    "explanation": "Deciles divide data into ten equal parts. The third decile D₃ corresponds to 3 × 10 = 30, the 30th percentile, option B.\nSource key trail: exam booklet=B; Answer.pdf=B; audited answer=B."
  },
  {
    "sourceNumber": 56,
    "prompt": "Which one of the following statements defines a matrix?",
    "options": [
      "A matrix is a rectangular array of numbers.",
      "A matrix is a vertical array of letters.",
      "A matrix is a horizontal array of letters.",
      "A matrix is a circular array of numbers."
    ],
    "answerIndex": 0,
    "explanation": "A matrix is a rectangular array of numbers (more generally, numbers, symbols, or expressions), so option A.\nSource key trail: exam booklet=A; Answer.pdf=A; audited answer=A."
  },
  {
    "sourceNumber": 57,
    "prompt": "Which one of the following is the decomposition of the rational expression 3x²+5x−1/(x+2)(x+1)² as a sum of partial fractions?",
    "options": [
      "2/(x+2) + 3/(x+1) + 1/(x+1)²",
      "3/(x+2) − 3/(x+1)²",
      "1/(x+2) + 2/(x+1) − 3/(x+1)²",
      "5/(x+2) + 4/(x+1)²"
    ],
    "answerIndex": null,
    "explanation": "The exam prints 3x² + 5x − 1/(x + 2)(x + 1)² without parentheses around the full numerator. Under the standard reading, polynomial terms remain and none of the listed partial-fraction expressions is equivalent. Answer.pdf assumes (3x² + 5x − 1)/((x + 2)(x + 1)²), for which C is correct. Since that grouping is not shown in the exam, answerIndex is null.\nSource key trail: exam booklet=A; Answer.pdf=C; audited answer=none."
  },
  {
    "sourceNumber": 58,
    "prompt": "A farmer having a total capital of Birr 400,000 bought oxen and sheep. An ox costs Birr 60,000 and a sheep Birr 5,000. He sold each ox at Birr 65,000 and each sheep at Birr 6,000. Which one of the following is a representation of the problem in order to maximize his profit, assuming uniform prices where x is the number of oxen and y is the number of sheep?",
    "options": [
      "Z(x,y)=6000x+5000y subject to x+y≤35, 12x+y≤80, x≥0, y≥0",
      "Z(x,y)=60000x+5000y subject to x+y≤35, 12x+y≤80, x≥0, y≥0",
      "Z(x,y)=5000x+1000y subject to x+y≤35, 12x+y≤800, x≥0, y≥0",
      "Z(x,y)=5000x+1000y subject to x+y≤35, 12x+y≤80, x≥0, y≥0"
    ],
    "answerIndex": 3,
    "explanation": "Profit per ox is 65,000 − 60,000 = 5,000 Birr and profit per sheep is 6,000 − 5,000 = 1,000 Birr, so Z = 5000x + 1000y. The capital condition 60,000x + 5,000y ≤ 400,000 simplifies to 12x + y ≤ 80, matching D. Source note: all options also print x + y ≤ 35, which does not follow from the stated capital condition; it is retained rather than silently removed.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 59,
    "prompt": "Which one of the following statements is true about the given numbers and points on the number line?",
    "options": [
      "There is a one-to-one correspondence between the set of natural numbers and points on the number line.",
      "There is a one-to-one correspondence between the set of rational numbers and points on the number line.",
      "There is a one-to-one correspondence between the set of irrational numbers and points on the number line.",
      "There is a one-to-one correspondence between the set of real numbers and points on the number line."
    ],
    "answerIndex": 3,
    "explanation": "With a chosen unit and orientation, the real numbers correspond one-to-one with points on the number line, option D.\nSource key trail: exam booklet=D; Answer.pdf=D; audited answer=D."
  },
  {
    "sourceNumber": 60,
    "prompt": "A spherical ball has diameter 30cm. What is its surface area (in cm²)?",
    "options": [
      "3600π",
      "1000π",
      "900π",
      "600π"
    ],
    "answerIndex": 2,
    "explanation": "The radius is 30/2 = 15 cm. The sphere’s surface area is 4πr² = 4π(15²) = 900π cm², option C.\nSource key trail: exam booklet=C; Answer.pdf=C; audited answer=C."
  }
] as Mathematics2018PackageQuestion[],
  },
} as const;
