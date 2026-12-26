import type { Question } from './schema';

export type Mathematics2017PackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const mathematics2017Packages = {
  'math-2017-v1': {
    title: 'Mathematics 2017 · Multiple-Choice Paper',
    year: 2017,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "Which one of the following defines prime number?",
    "options": [
      "It is a natural number that has an odd number of factors",
      "It is an odd natural number that has only two factors",
      "It is natural number that has exactly two distinct factors",
      "It is a natural number where one of its factors is 3"
    ],
    "answerIndex": 2,
    "explanation": "A prime number is defined as a natural number greater than 1 that has exactly two distinct positive factors: 1 and itself."
  },
  {
    "sourceNumber": 2,
    "prompt": "The GCF of two numbers is 9 and their LCM is 54. If one of the number is 18. What is the other number?",
    "options": [
      "36",
      "54",
      "27",
      "72"
    ],
    "answerIndex": 2,
    "explanation": "For any two positive integers a and b, a \\times b = \\text{GCF}(a, b) \\times \\text{LCM}(a, b). 1. 18 \\times b = 9 \\times 54 2. b = \\frac{9 \\times 54}{18} = 9 \\times 3 = 27"
  },
  {
    "sourceNumber": 3,
    "prompt": "If x = 0.424242442... and y = 0.242242224... then the fraction form of x + y is equal",
    "options": [
      "6/10",
      "3/4",
      "2/3",
      "4/5"
    ],
    "answerIndex": null,
    "explanation": "Source audit: The printed values are x = 0.424242442... and y = 0.242242224.... They are not the repeating expansions 0.424242... and 0.242424..., whose sum would be 2/3 (option C). The ellipses do not specify a repeating pattern, so no unique fraction follows as printed. The supplied key C is retained for reference; answerIndex is null."
  },
  {
    "sourceNumber": 4,
    "prompt": "For any real numbers a, b and c. Which one of the following is true?",
    "options": [
      "If a < b then a² < b²",
      "If a < b then ac < bc",
      "If a² < b² then b < a",
      "If a < b and b < c then c > a"
    ],
    "answerIndex": 3,
    "explanation": "This is the transitive property of inequality: if a < b and b < c, then a < c (which is equivalent to c > a). Options A and B fail when negative numbers are used."
  },
  {
    "sourceNumber": 5,
    "prompt": "The simplified form of (6√20 − 3√45)/(3√75) is equal to",
    "options": [
      "√15/15",
      "√5",
      "5",
      "1/5"
    ],
    "answerIndex": 0,
    "explanation": "Simplify each square root by factoring out perfect squares. 1. \\frac{6\\sqrt{4 \\times 5} - 3\\sqrt{9 \\times 5}}{3\\sqrt{25 \\times 3}} = \\frac{12\\sqrt{5} - 9\\sqrt{5}}{15\\sqrt{3}} 2. = \\frac{3\\sqrt{5}}{15\\sqrt{3}} = \\frac{\\sqrt{5}}{5\\sqrt{3}} 3. Rationalize the denominator: \\frac{\\sqrt{5}}{5\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}} = \\frac{\\sqrt{15}}{15}"
  },
  {
    "sourceNumber": 6,
    "prompt": "Let a and b be positive integers and p and q are real numbers. Which of the following is true?",
    "options": [
      "(a + b)^p = a^p + b^p",
      "(b^p)(b^-q) = (b)^-pq",
      "(a^-p)/(b^-q) = b^q/a^p",
      "a^p/(a^-q) = (a)^(p-q)"
    ],
    "answerIndex": 2,
    "explanation": "Using the negative exponent rule (x^{-n} = \\frac{1}{x^n}), \\frac{a^{-p}}{b^{-q}} = \\frac{1/a^p}{1/b^q} = \\frac{b^q}{a^p}."
  },
  {
    "sourceNumber": 7,
    "prompt": "Which one of the following is the rationalizing factor to rationalize the denominator of 7/(3 + √5)?",
    "options": [
      "(√3 + √5)/(√3 + √5)",
      "(√3 − 5)/(√3 − 5)",
      "(√3 − √5)/(√3 − √5)",
      "(3 − √5)/(3 − √5)"
    ],
    "answerIndex": 3,
    "explanation": "Multiply by the conjugate over itself: 7/(3 + √5) × (3 − √5)/(3 − √5) = 7(3 − √5)/(9 − 5) = 7(3 − √5)/4. Option D is therefore correct. Although this ratio equals 1 numerically, its conjugate form is exactly what rationalizes the denominator; the other options do not provide the required conjugate."
  },
  {
    "sourceNumber": 8,
    "prompt": "According to division algorithm what should be the value of q and r respectively so that 290 = 11q + r?",
    "options": [
      "3 and 26",
      "26 and 4",
      "25 and 5",
      "24 and 6"
    ],
    "answerIndex": 1,
    "explanation": "By the division algorithm, 290 = 11q + r where 0 \\le r < 11. 1. Divide 290 by 11: 11 \\times 26 = 286. 2. Remainder: r = 290 - 286 = 4. 3. Thus, q = 26 and r = 4."
  },
  {
    "sourceNumber": 9,
    "prompt": "If (8)^(3x−1) = (1/2)^(4x)(128)^(−x−1), what is the value of x?",
    "options": [
      "1",
      "5",
      "1/5",
      "−1/5"
    ],
    "answerIndex": 3,
    "explanation": "Rewrite all bases as powers of 2: 8 = 2^3, \\frac{1}{2} = 2^{-1}, and 128 = 2^7. 1. (2^3)^{3x-1} = (2^{-1})^{4x} \\cdot (2^7)^{-x-1} 2. 2^{9x-3} = 2^{-4x} \\cdot 2^{-7x-7} = 2^{-11x-7} 3. Equate exponents: 9x - 3 = -11x - 7 \\implies 20x = -4 \\implies x = -\\frac{1}{5}"
  },
  {
    "sourceNumber": 10,
    "prompt": "Kidest bought 2 kilogram of sugar and a can of tomato and paid 100 birr. Her sister Tigist paid 150 birr for a kilogram of sugar and 3 can of tomato. What was the price of a can of tomato?",
    "options": [
      "50 birr",
      "30 birr",
      "15 birr",
      "40 birr"
    ],
    "answerIndex": 3,
    "explanation": "Let s be the price of 1 kg of sugar and t be the price of 1 can of tomato. 1. 2s + t = 100 2. s + 3t = 150 \\implies multiply by 2: 2s + 6t = 300 3. Subtract the first equation from the second: 5t = 200 \\implies t = 40\\text{ birr}"
  },
  {
    "sourceNumber": 11,
    "prompt": "Let {4x − 8y = −3; 2x + ky = 16} be system of linear equation in two variables. What is the value of k so that the system of equation has no solution?",
    "options": [
      "k = −4",
      "k = 4",
      "k ≠ −4",
      "k ≠ 4"
    ],
    "answerIndex": 0,
    "explanation": "A system \\begin{cases} a_1x + b_1y = c_1 \\\\ a_2x + b_2y = c_2 \\end{cases} has no solution when \\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}. 1. \\frac{4}{2} = \\frac{-8}{k} \\implies 2 = \\frac{-8}{k} \\implies k = -4"
  },
  {
    "sourceNumber": 12,
    "prompt": "Which of the following the solution set of the equation |3 − 2x| = |x − 6|?",
    "options": [
      "{−3, 4}",
      "{3, 4}",
      "{−3, 1}",
      "{−3, 3}"
    ],
    "answerIndex": 3,
    "explanation": "An absolute value equation \\vert{}A\\vert{} = \\vert{}B\\vert{} gives A = B or A = -B. 1. Case 1: 3 - 2x = x - 6 \\implies 9 = 3x \\implies x = 3 2. Case 2: 3 - 2x = -(x - 6) \\implies 3 - 2x = 6 - x \\implies x = -3 3. Solution set: \\{-3, 3\\}"
  },
  {
    "sourceNumber": 13,
    "prompt": "The solution set of the quadratic equation 2x(x + 3) − 4x = 4 − 6x² + 6x is?",
    "options": [
      "{−1/2, 1}",
      "{−1, 1/2}",
      "{−2, 1}",
      "{−1, −1/2}"
    ],
    "answerIndex": 0,
    "explanation": "Expand and rearrange into standard quadratic form. 1. 2x^2 + 6x - 4x = 4 - 6x^2 + 6x 2. 2x^2 + 2x = -6x^2 + 6x + 4 \\implies 8x^2 - 4x - 4 = 0 3. Divide by 4: 2x^2 - x - 1 = 0 4. Factor: (2x + 1)(x - 1) = 0 \\implies x = -\\frac{1}{2} or x = 1"
  },
  {
    "sourceNumber": 14,
    "prompt": "If one root of the quadratic equation x² − x + m = 0 exceeds the other by 5. What is the value of m?",
    "options": [
      "−6",
      "6",
      "5/2",
      "−3/2"
    ],
    "answerIndex": 0,
    "explanation": "Let the roots be r_1 and r_2. For x^2 - x + m = 0, sum of roots r_1 + r_2 = 1 and product r_1r_2 = m. 1. Given r_1 - r_2 = 5. 2. Add (r_1 + r_2 = 1) and (r_1 - r_2 = 5): 2r_1 = 6 \\implies r_1 = 3. 3. Then r_2 = 1 - 3 = -2. 4. m = r_1r_2 = (3)(-2) = -6"
  },
  {
    "sourceNumber": 15,
    "prompt": "Let A = {1, 2, {3, 4}, 5} be a set. Which of the following is not true?",
    "options": [
      "{{3, 4}} ⊆ A",
      "{4} ∈ A",
      "φ ⊆ A",
      "{1, 2, 5} ⊂ A"
    ],
    "answerIndex": 1,
    "explanation": "The elements of A are 1, 2, \\{3,4\\}, and 5. Therefore, \\{4\\} is not an element of A (\\{4\\} \\notin A)."
  },
  {
    "sourceNumber": 16,
    "prompt": "Let A = {x: x² − 4 = 0} and B = {x: x is a positive factor of 4}. Which one of the following B ∖ A?",
    "options": [
      "{1, 4}",
      "{2, 4}",
      "{1, 2, 4}",
      "{2}"
    ],
    "answerIndex": 0,
    "explanation": "List the elements of both sets. 1. A = \\{x : x^2 - 4 = 0\\} = \\{-2, 2\\} 2. B = \\{x : x \\text{ is a positive factor of } 4\\} = \\{1, 2, 4\\} 3. B \\setminus A (elements in B not in A) = \\{1, 4\\}"
  },
  {
    "sourceNumber": 17,
    "prompt": "For any two non empty sets A and B if A ⊂ B, then which one of the following is always true?",
    "options": [
      "A ∩ B = B",
      "A ∪ B = A",
      "A Δ B = A ∪ B",
      "(A ∪ B) ∩ A = A"
    ],
    "answerIndex": 3,
    "explanation": "Since A \\subset B, A \\cup B = B. Therefore, (A \\cup B) \\cap A = B \\cap A = A."
  },
  {
    "sourceNumber": 18,
    "prompt": "In a class of 52 students 34 students passed in Mathematics and 28 passed in English. If the number of students who failed in both subject is 9. What is the number of students who passed in both subjects?",
    "options": [
      "19",
      "10",
      "9",
      "6"
    ],
    "answerIndex": 0,
    "explanation": "Use the inclusion-exclusion principle. 1. Total students who passed at least one subject: n(M \\cup E) = 52 - 9 = 43. 2. n(M \\cap E) = n(M) + n(E) - n(M \\cup E) = 34 + 28 - 43 = 19"
  },
  {
    "sourceNumber": 19,
    "prompt": "What is the domain of the relation R given by R = {(x, y): y ≥ x² − 1 and y < 3}",
    "options": [
      "[−2, 2]",
      "[−1, 3)",
      "[−1, 3]",
      "(−2, 2)"
    ],
    "answerIndex": 3,
    "explanation": "The domain consists of all x-values for which there exists a y satisfying both inequalities. 1. Combine: x^2 - 1 \\le y < 3 \\implies x^2 - 1 < 3 2. x^2 < 4 \\implies -2 < x < 2, which is the interval (-2, 2)."
  },
  {
    "sourceNumber": 20,
    "prompt": "Let R = {(x, y): y < x − 1 and y ≤ −x} be a relation. What is the inverse of the relation R?",
    "options": [
      "R⁻¹ = {(x, y): y < x + 1 and y ≥ −x}",
      "R⁻¹ = {(x, y): y < x − 1 and y ≤ −x}",
      "R⁻¹ = {(x, y): y > x + 1 and x ≤ −y}",
      "R⁻¹ = {(x, y): y > x − 1 and y ≤ −x}"
    ],
    "answerIndex": 2,
    "explanation": "To find the inverse relation R^{-1}, swap x and y in the defining inequalities. 1. y < x - 1 becomes x < y - 1 \\implies y > x + 1. 2. y \\le -x becomes x \\le -y. 3. So R^{-1} = \\{(x, y) : y > x + 1 \\text{ and } x \\le -y\\}."
  },
  {
    "sourceNumber": 21,
    "prompt": "Which one of the following relation is a function?",
    "options": [
      "R = {(3, 4), (2, 4), (4, 6)}",
      "R = {(−1, 2), (0, 3), (−1, 4)}",
      "R = {(x, y): x = y²}",
      "R = {(x, y): x = |y|}"
    ],
    "answerIndex": 0,
    "explanation": "A relation is a function if no two ordered pairs have the same first element (x-value) with different second elements. Only R = \\{(3,4), (2,4), (4,6)\\} satisfies this."
  },
  {
    "sourceNumber": 22,
    "prompt": "Which one of the following is the range the function f(x) = (2x+3)/(x−1)?",
    "options": [
      "ℝ ∖ {1}",
      "ℝ ∖ {3}",
      "ℝ ∖ {2}",
      "ℝ"
    ],
    "answerIndex": 2,
    "explanation": "For a rational function f(x) = \\frac{ax+b}{cx+d}, the horizontal asymptote is y = \\frac{a}{c}. Here, y = \\frac{2}{1} = 2, which is never reached. Thus, the range is \\mathbb{R} \\setminus \\{2\\}."
  },
  {
    "sourceNumber": 23,
    "prompt": "What is the value of (2x − |x|)/|x|, if x < 0?",
    "options": [
      "−1",
      "1",
      "−3",
      "3"
    ],
    "answerIndex": 2,
    "explanation": "Since x < 0, by definition of absolute value, \\vert{}x\\vert{} = -x. 1. \\frac{2x - \\vert{}x\\vert{}}{\\vert{}x\\vert{}} = \\frac{2x - (-x)}{-x} = \\frac{3x}{-x} = -3"
  },
  {
    "sourceNumber": 24,
    "prompt": "Which one of the following is true about the function f(x) = 3x^(4/5)?",
    "options": [
      "The domain of f is ℝ ∖ {0}",
      "The range of f is [0, ∞)",
      "f is increasing on (−∞, 0]",
      "f is decreasing on [0, ∞)"
    ],
    "answerIndex": 1,
    "explanation": "For f(x) = 3x^{4/5} = 3(\\sqrt[5]{x})^4, the domain is all real numbers \\mathbb{R}. Because any real number raised to the 4th power is non-negative, the range is [0, \\infty)."
  },
  {
    "sourceNumber": 25,
    "prompt": "What is the solution set of the equation sgn(x² − 1) = −1?",
    "options": [
      "[−1, 1]",
      "(−1, 1)",
      "(−∞, −1] ∪ [1, ∞)",
      "(−∞, −1) ∪ (1, ∞)"
    ],
    "answerIndex": 1,
    "explanation": "The signum function \\text{sgn}(u) = -1 if and only if u < 0. 1. x^2 - 1 < 0 \\implies x^2 < 1 \\implies -1 < x < 1, which is (-1, 1)."
  },
  {
    "sourceNumber": 26,
    "prompt": "Let f(x) = [2x − 3] be greatest integer function. For what value of x, f(x) = 6?",
    "options": [
      "{x: 9/2 ≤ x < 5}",
      "{x: x = 9/2}",
      "{x: x = 5}",
      "{x: 9/2 ≤ x < 5}"
    ],
    "answerIndex": null,
    "explanation": "By the greatest integer definition, 6 ≤ 2x − 3 < 7, so 9/2 ≤ x < 5. Options A and D are printed identically and both give this correct interval, so there is no unique answer. The supplied key A is retained only as source information; answerIndex is null. Source key trail: Answer.pdf=A; audited answerIndex=none."
  },
  {
    "sourceNumber": 27,
    "prompt": "If f(x) = ax − b and f⁻¹(x + 1) = (1/2)x + 2, then what is the value of a and b?",
    "options": [
      "a = 2, b = 3",
      "a = 2, b = −2",
      "a = 2, b = 2",
      "a = 1, b = 1"
    ],
    "answerIndex": 0,
    "explanation": "First find f^{-1}(x), then invert it to get f(x). 1. Given f^{-1}(x + 1) = \\frac{1}{2}x + 2. Let u = x + 1 \\implies x = u - 1. 2. f^{-1}(u) = \\frac{1}{2}(u - 1) + 2 = \\frac{1}{2}u + \\frac{3}{2}. 3. To find f(x), set x = \\frac{1}{2}y + \\frac{3}{2} and solve for y: 2x = y + 3 \\implies y = 2x - 3. 4. Comparing with f(x) = ax - b, we get a = 2 and b = 3."
  },
  {
    "sourceNumber": 28,
    "prompt": "Which one of the following algebraic expression is a rational expression?",
    "options": [
      "(x³ + √(x²))/(x + 4)",
      "(√3 x² + log₂ 8)/(π − 1)",
      "(x − 2^x)/(x² + 1)",
      "(x⁻² + x − 1)/(x − √2)"
    ],
    "answerIndex": 1,
    "explanation": "A rational expression is a quotient of two polynomials. In \\frac{\\sqrt{3}x^2 + \\log_2 8}{\\pi - 1}, both the numerator (\\sqrt{3}x^2 + 3) and the denominator (\\pi - 1, a nonzero constant) are polynomials."
  },
  {
    "sourceNumber": 29,
    "prompt": "Which one of the following is the solution set of the equation 1/(x − 2) + 6x/(x² − 4) = 3/(x + 2)?",
    "options": [
      "{−4, 2}",
      "{−2}",
      "{−1/2, 1/2}",
      "φ"
    ],
    "answerIndex": 3,
    "explanation": "Multiply both sides by the LCD (x-2)(x+2) = x^2 - 4. 1. (x + 2) + 6x = 3(x - 2) 2. 7x + 2 = 3x - 6 \\implies 4x = -8 \\implies x = -2 3. However, x = -2 makes the denominator x + 2 = 0, so it is an extraneous solution. The solution set is \\emptyset.\nSource note: Supplied answer line: D (The empty set \\emptyset)"
  },
  {
    "sourceNumber": 30,
    "prompt": "What are the value of A, B and C respectively so that (x − 1)/(x + x³) = A/x + (Bx + C)/(x² + 1)?",
    "options": [
      "−1, 1, 1",
      "−1, 1, 2",
      "1, −2, 0",
      "3, 1, 2"
    ],
    "answerIndex": 0,
    "explanation": "Multiply through by x(x^2 + 1). 1. x - 1 = A(x^2 + 1) + (Bx + C)x = (A + B)x^2 + Cx + A 2. Equating coefficients: ■ Constant: A = -1 ■ x-term: C = 1 ■ x^2-term: A + B = 0 \\implies -1 + B = 0 \\implies B = 1 3. Thus, (A, B, C) = (-1, 1, 1)."
  },
  {
    "sourceNumber": 31,
    "prompt": "The simplified form the expression ((1 − 1/x)/(1 − 1/x²)) ÷ (1/(x + 1)) is equal to",
    "options": [
      "x + 1",
      "x − 1",
      "x",
      "1"
    ],
    "answerIndex": 2,
    "explanation": "Simplify the complex fraction, then multiply by the reciprocal of the divisor. 1. \\frac{1 - \\frac{1}{x}}{1 - \\frac{1}{x^2}} \\div \\frac{1}{x+1} = \\frac{\\frac{x-1}{x}}{\\frac{(x-1)(x+1)}{x^2}} \\cdot (x + 1) 2. = \\frac{x - 1}{x} \\cdot \\frac{x^2}{(x - 1)(x + 1)} \\cdot (x + 1) = x"
  },
  {
    "sourceNumber": 32,
    "prompt": "Which of the following is the solution of the rational inequality (x² − 6x)/(x − 12) > 1?",
    "options": [
      "(3, 4)",
      "(12, ∞)",
      "(3, 4] ∪ (12, ∞)",
      "(3, 4) ∪ (12, ∞)"
    ],
    "answerIndex": 3,
    "explanation": "Move all terms to one side: (x² − 6x)/(x − 12) − 1 > 0 becomes (x² − 7x + 12)/(x − 12) > 0, or (x − 3)(x − 4)/(x − 12) > 0. The signs on (−∞,3), (3,4), (4,12), and (12,∞) are −, +, −, + respectively. Thus the solution is (3,4) ∪ (12,∞), option D. Source note: Answer.pdf contains incorrect intermediate sign-chart entries, but its final key D is correct."
  },
  {
    "sourceNumber": 33,
    "prompt": "Which one of the following function does not have a vertical asymptote?",
    "options": [
      "f(x) = 3/(x² + 1)",
      "f(x) = (x + 1)/(x² − 1)",
      "f(x) = (2x + 3)/(x³ + 1)",
      "f(x) = 1/x²"
    ],
    "answerIndex": 0,
    "explanation": "A vertical asymptote occurs where the simplified denominator equals zero. For f(x) = \\frac{3}{x^2 + 1}, x^2 + 1 = 0 has no real solutions, so there is no vertical asymptote."
  },
  {
    "sourceNumber": 34,
    "prompt": "In a class there are 8 more boys than girls. If the ratio of boys to girls is 4 to 3. What is the number of girls in the class?",
    "options": [
      "32",
      "24",
      "22",
      "30"
    ],
    "answerIndex": 1,
    "explanation": "Let b be the number of boys and g be the number of girls. 1. b = g + 8 and \\frac{b}{g} = \\frac{4}{3} \\implies 3b = 4g 2. Substitute: 3(g + 8) = 4g \\implies 3g + 24 = 4g \\implies g = 24"
  },
  {
    "sourceNumber": 35,
    "prompt": "Which one of the following is true about the graph of f(x) = (1 − x²)/(x² − x)?",
    "options": [
      "x = 0 and x = 1 are its vertical asymptotes.",
      "y = x − 1 is oblique asymptotes.",
      "y = 1 is its horizontal asymptote.",
      "The graph of f(x) has no y-intercept."
    ],
    "answerIndex": 3,
    "explanation": "Factor f(x) = (1 − x²)/(x² − x) = −(x − 1)(x + 1)/(x(x − 1)) = −(x + 1)/x for x ≠ 0,1. The factor x − 1 cancels with a removable hole at x = 1, while x = 0 remains a vertical asymptote. Since f(0) is undefined, the graph has no y-intercept, option D."
  },
  {
    "sourceNumber": 36,
    "prompt": "Let A = [[3, a+b], [2, 4]] and B = [[8, 6], [2, a−b]]. If A=B, then the value of a is equal to:",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": null,
    "explanation": "Equating the other corresponding entries gives a + b = 6 and a − b = 4, hence a = 5 and b = 1. But the top-left entries simultaneously require 3 = 8, so A = B is impossible for every value of a. The supplied key D (5) comes only from the consistent subset of equations and is not a valid answer to the printed question; answerIndex is null. Source key trail: Answer.pdf=D; audited answerIndex=none."
  },
  {
    "sourceNumber": 37,
    "prompt": "If the matrix [[y−1, 4], [2, 1−3x]] + [[1−x, 0], [1, 2y]] = [[0, 4], [3, 5]], then what the value of x + y?",
    "options": [
      "0",
      "16",
      "−8",
      "8"
    ],
    "answerIndex": 2,
    "explanation": "Add corresponding entries and equate to the right-hand matrix. 1. Top-left: (y - 1) + (1 - x) = 0 \\implies y - x = 0 \\implies y = x 2. Bottom-right: (1 - 3x) + 2y = 5. Substitute y = x: 1 - x = 5 \\implies x = -4, so y = -4. 3. x + y = -4 + (-4) = -8"
  },
  {
    "sourceNumber": 38,
    "prompt": "Which one of the following matrix has no equal number of rows and columns?",
    "options": [
      "Square matrix",
      "Rectangular matrix",
      "Diagonal matrix",
      "Identity matrix"
    ],
    "answerIndex": 1,
    "explanation": "A rectangular matrix is a matrix where the number of rows (m) is not equal to the number of columns (n). Square, diagonal, and identity matrices all have m = n."
  },
  {
    "sourceNumber": 39,
    "prompt": "Which one of the following matrix is symmetric matrix?",
    "options": [
      "[[1, 2, 3], [2, 5, 4], [3, 4, 9]]",
      "[[0, −2, 3], [2, 0, −4], [−3, 4, 0]]",
      "[[1, 2, 3], [3, 4, 9], [2, 5, 4]]",
      "[[0, 2, 3], [2, 0, 4], [3, 0, 4]]"
    ],
    "answerIndex": 0,
    "explanation": "A matrix A is symmetric if A^T = A (elements are mirrored across the main diagonal). In \\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 5 & 4 \\\\ 3 & 4 & 9 \\end{pmatrix}, a_{12} = a_{21} = 2, a_{13} = a_{31} = 3, and a_{23} = a_{32} = 4."
  },
  {
    "sourceNumber": 40,
    "prompt": "What is the solution of the system of linear equations {x + y = 5; 2x − y = 1}?",
    "options": [
      "(3,2)",
      "(1,4)",
      "(4,1)",
      "(2,3)"
    ],
    "answerIndex": 3,
    "explanation": "Solve by elimination. 1. Add (x + y = 5) and (2x - y = 1): 3x = 6 \\implies x = 2. 2. Substitute x = 2 into x + y = 5: y = 3. 3. Solution: (2, 3)."
  },
  {
    "sourceNumber": 41,
    "prompt": "The inverse of matrix A = [[−2, −1], [3, 3]] is equal to:",
    "options": [
      "[[-1, 1/3], [-1, 2/3]]",
      "[[-1, -1/3], [1, 2/3]]",
      "[[-1, -1], [1/2, 3/3]]",
      "[[-1, 1/3], [-1, 2/3]]"
    ],
    "answerIndex": 1,
    "explanation": "For A = \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}, A^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}. 1. \\det(A) = (-2)(3) - (-1)(3) = -6 + 3 = -3. 2. A^{-1} = \\frac{1}{-3} \\begin{pmatrix} 3 & 1 \\\\ -3 & -2 \\end{pmatrix} = \\begin{pmatrix} -1 & -\\frac{1}{3} \\\\ 1 & \\frac{2}{3} \\end{pmatrix}\nSource note: Options A and D are printed identically; the supplied key B is retained."
  },
  {
    "sourceNumber": 42,
    "prompt": "The perimeter of a triangle is 50m. The largest side of the triangle measures 20m more than the shortest side. The middle side is 3 times the measure of the shortest side. What is the length of the larger side of the triangle?",
    "options": [
      "18m",
      "26m",
      "30m",
      "35m"
    ],
    "answerIndex": null,
    "explanation": "The perimeter equations give shortest side x = 6, middle side 3x = 18, and largest side x + 20 = 26. However, 6 + 18 = 24 < 26, violating the triangle inequality. No triangle with the stated properties exists, so the supplied key B (26 m) is not a valid answer to the printed question; answerIndex is null. Source key trail: Answer.pdf=B; audited answerIndex=none."
  },
  {
    "sourceNumber": 43,
    "prompt": "What is the determinant of matrix A = [[1, −2, −3], [−1, 3, 4], [2, 5, 0]]?",
    "options": [
      "3",
      "−3",
      "4",
      "−4"
    ],
    "answerIndex": 1,
    "explanation": "Expand the determinant along the first row. 1. \\det(A) = 1\\begin{vmatrix} 3 & 4 \\\\ 5 & 0 \\end{vmatrix} - (-2)\\begin{vmatrix} -1 & 4 \\\\ 2 & 0 \\end{vmatrix} + (-3)\\begin{vmatrix} -1 & 3 \\\\ 2 & 5 \\end{vmatrix} 2. = 1(0 - 20) + 2(0 - 8) - 3(-5 - 6) 3. = -20 - 16 + 33 = -3"
  },
  {
    "sourceNumber": 44,
    "prompt": "Let A and B be two invertible matrices of order 3. Suppose det(A) = 8 and det(B) = 16, What is det(A⁻¹B)?",
    "options": [
      "2",
      "1/2",
      "4",
      "1/4"
    ],
    "answerIndex": 0,
    "explanation": "Use determinant properties: \\det(A^{-1}B) = \\det(A^{-1})\\det(B) = \\frac{\\det(B)}{\\det(A)}. 1. \\det(A^{-1}B) = \\frac{16}{8} = 2"
  },
  {
    "sourceNumber": 45,
    "prompt": "What is the value of x, so that matrix A = [[2, 3], [x, −2]] does not have an inverse?",
    "options": [
      "4/3",
      "−3/4",
      "−4/3",
      "3/4"
    ],
    "answerIndex": 2,
    "explanation": "A matrix has no inverse when its determinant is 0. 1. \\det(A) = 2(-2) - 3x = 0 \\implies -4 - 3x = 0 \\implies x = -\\frac{4}{3}"
  },
  {
    "sourceNumber": 46,
    "prompt": "Which of the following relation holds for the sequence −8, −2, 4, 10, ...?",
    "options": [
      "aₙ = aₙ₋₁ − 6",
      "aₙ = aₙ₋₁ + 6",
      "aₙ = aₙ₋₁ − 3",
      "aₙ = aₙ₋₁ − 3"
    ],
    "answerIndex": 1,
    "explanation": "Each term is obtained by adding 6 to the previous term: −2 − (−8) = 6 and 4 − (−2) = 6. Thus aₙ = aₙ₋₁ + 6, option B. Source note: the exam repeats the B label on option B and prints options C and D identically. The stray label is removed for readability; option B remains the unique correct answer."
  },
  {
    "sourceNumber": 47,
    "prompt": "Which of the following is neither arithmetic nor geometric sequence?",
    "options": [
      "2, 6, 8, 12, ...",
      "5, 2, −1, −4, ...",
      "27, 9, 3, 1, ...",
      "0.1, 0.01, 0.001, ..."
    ],
    "answerIndex": 0,
    "explanation": "For 2, 6, 8, 12, \\dots: the differences are 4, 2, 4 (not constant, so not arithmetic) and the ratios are 3, \\frac{4}{3}, \\frac{3}{2} (not constant, so not geometric)."
  },
  {
    "sourceNumber": 48,
    "prompt": "What is the general term of the sequence Aₙ, if the 3rd term is 11 and the common difference is 4?",
    "options": [
      "Aₙ = 2n − 3",
      "Aₙ = 4n − 1",
      "Aₙ = 6n − 3",
      "Aₙ = 3n + 1"
    ],
    "answerIndex": 1,
    "explanation": "For an arithmetic sequence, A_n = A_1 + (n - 1)d. 1. A_3 = A_1 + 2(4) = 11 \\implies A_1 = 3. 2. A_n = 3 + (n - 1)4 = 4n - 1"
  },
  {
    "sourceNumber": 49,
    "prompt": "What is the value of ∑(n=1 to 10) (2n + 5)?",
    "options": [
      "190",
      "180",
      "160",
      "320"
    ],
    "answerIndex": 2,
    "explanation": "Use the linearity of summation. 1. \\sum_{n=1}^{10} (2n + 5) = 2\\sum_{n=1}^{10} n + \\sum_{n=1}^{10} 5 2. = 2\\left(\\frac{10 \\times 11}{2}\\right) + 5(10) = 110 + 50 = 160"
  },
  {
    "sourceNumber": 50,
    "prompt": "How many terms of sequence 3, 3/2, 3/4, 3/8, ... are needed to give the sum is 93/16?",
    "options": [
      "8",
      "5",
      "7",
      "6"
    ],
    "answerIndex": 1,
    "explanation": "This is a geometric sequence 3, \\frac{3}{2}, \\frac{3}{4}, \\frac{3}{8}, \\dots with a_1 = 3 and r = \\frac{1}{2}. 1. S_n = \\frac{a_1(1 - r^n)}{1 - r} = \\frac{3\\left(1 - \\left(\\frac{1}{2}\\right)^n\\right)}{1 - \\frac{1}{2}} = 6\\left(1 - \\left(\\frac{1}{2}\\right)^n\\right) = \\frac{93}{16} 2. 1 - \\left(\\frac{1}{2}\\right)^n = \\frac{93}{96} = \\frac{31}{32} \\implies \\left(\\frac{1}{2}\\right)^n = \\frac{1}{32} = \\left(\\frac{1}{2}\\right)^5 \\implies n = 5"
  },
  {
    "sourceNumber": 51,
    "prompt": "The sum of integers from 1 to 100 that are divisible by 15 is equal to:",
    "options": [
      "180",
      "190",
      "300",
      "315"
    ],
    "answerIndex": 3,
    "explanation": "The integers from 1 to 100 divisible by 15 are 15, 30, 45, 60, 75, 90 (n = 6). 1. S_6 = \\frac{6}{2}(15 + 90) = 3(105) = 315"
  },
  {
    "sourceNumber": 52,
    "prompt": "The sum of series 1 − 1/2 + 1/4 − 1/8 + ... is equal to:",
    "options": [
      "3/2",
      "1/2",
      "2/3",
      "2"
    ],
    "answerIndex": 2,
    "explanation": "This is an infinite geometric series with a_1 = 1 and r = -\\frac{1}{2}. 1. S = \\frac{a_1}{1 - r} = \\frac{1}{1 - \\left(-\\frac{1}{2}\\right)} = \\frac{1}{\\frac{3}{2}} = \\frac{2}{3}"
  },
  {
    "sourceNumber": 53,
    "prompt": "Which one of the following is a convergent sequence?",
    "options": [
      "{(5/3)ⁿ}",
      "{(3n)/(n+1)}",
      "{(n²)/(2n+1)}",
      "{(1/n)⁻¹}"
    ],
    "answerIndex": 1,
    "explanation": "A sequence converges if its limit as n \\to \\infty exists and is finite. \\lim_{n \\to \\infty} \\frac{3n}{n + 1} = 3."
  },
  {
    "sourceNumber": 54,
    "prompt": "A man accepts a position with an initial salary of Birr 12500 per year. If it is known that his salary will increase at the end of every year by Birr 250. What will be his salary at the beginning of 12th year?",
    "options": [
      "Birr 14,750",
      "Birr 15,000",
      "Birr 15,250",
      "Birr 14,500"
    ],
    "answerIndex": 2,
    "explanation": "This is an arithmetic sequence with a_1 = 12,500 and d = 250. 1. a_{12} = a_1 + (12 - 1)d = 12,500 + 11(250) = 12,500 + 2,750 = 15,250\\text{ Birr}"
  },
  {
    "sourceNumber": 55,
    "prompt": "Which of the following is the average rate of change of f(x) = x³ − 2x on the interval [1,3]?",
    "options": [
      "10",
      "−10",
      "11",
      "−11"
    ],
    "answerIndex": 2,
    "explanation": "Average rate of change on [a, b] is \\frac{f(b) - f(a)}{b - a}. 1. f(3) = 3^3 - 2(3) = 27 - 6 = 21 2. f(1) = 1^3 - 2(1) = -1 3. \\frac{21 - (-1)}{3 - 1} = \\frac{22}{2} = 11"
  },
  {
    "sourceNumber": 56,
    "prompt": "What is the gradient (slope) the function f(x) = x³ + √x at x = 1?",
    "options": [
      "−3",
      "3",
      "−2",
      "2"
    ],
    "answerIndex": null,
    "explanation": "Differentiate f(x) = x³ + √x: f′(x) = 3x² + 1/(2√x). At x = 1, f′(1) = 3 + 1/2 = 7/2 = 3.5. No printed option matches 7/2, so the supplied numerical answer cannot be mapped to a selectable key; answerIndex is null. Source key trail: Answer.pdf=3.5 (7/2); audited answerIndex=none."
  },
  {
    "sourceNumber": 57,
    "prompt": "Let f(x) = π² − 3, then the value of f′(2) is equal to:",
    "options": [
      "2π",
      "4",
      "−1",
      "0"
    ],
    "answerIndex": 3,
    "explanation": "Since \\pi^2 - 3 is a constant, the derivative of a constant function is 0. Therefore, f'(2) = 0."
  },
  {
    "sourceNumber": 58,
    "prompt": "Let f(x) = kx² − 2x + 1 and f′(2) = 10, then what is the value of k?",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 1,
    "explanation": "Differentiate f(x) = kx^2 - 2x + 1. 1. f'(x) = 2kx - 2 2. f'(2) = 4k - 2 = 10 \\implies 4k = 12 \\implies k = 3"
  },
  {
    "sourceNumber": 59,
    "prompt": "If f′(1) = 5, f(1) = 4 and g′(4) = 5, then (g ∘ f)′(1) is equal to:",
    "options": [
      "20",
      "25",
      "15",
      "30"
    ],
    "answerIndex": 1,
    "explanation": "Apply the chain rule: (g \\circ f)'(x) = g'(f(x)) \\cdot f'(x). 1. (g \\circ f)'(1) = g'(f(1)) \\cdot f'(1) = g'(4) \\cdot 5 = 5 \\cdot 5 = 25"
  },
  {
    "sourceNumber": 60,
    "prompt": "What is the absolute minimum value of f(x) = x² + 2x on [−2, 2]?",
    "options": [
      "−3",
      "8",
      "0",
      "−1"
    ],
    "answerIndex": 3,
    "explanation": "Evaluate f(x) = x^2 + 2x at critical points and endpoints of [-2, 2]. 1. f'(x) = 2x + 2 = 0 \\implies x = -1 2. f(-2) = (-2)^2 + 2(-2) = 0 3. f(-1) = (-1)^2 + 2(-1) = -1 4. f(2) = (2)^2 + 2(2) = 8 5. The absolute minimum value is -1."
  },
  {
    "sourceNumber": 61,
    "prompt": "Which one of the following is the equation of tangent line to the graph of f(x) = 3x² + 4x − 5 at (0, −5)?",
    "options": [
      "y = 4x − 5",
      "y = 4x + 5",
      "y = −4x − 5",
      "y = −4x + 5"
    ],
    "answerIndex": 0,
    "explanation": "Find the slope using the derivative at x = 0. 1. f'(x) = 6x + 4 \\implies m = f'(0) = 4 2. Equation of line through (0, -5): y - (-5) = 4(x - 0) \\implies y = 4x - 5"
  },
  {
    "sourceNumber": 62,
    "prompt": "The volume of spherical balloon is increasing at the rate of 24 cm³/sec. What is the rate of change of its surface area when its radius is 8 cm?",
    "options": [
      "6 cm²/sec",
      "8 cm²/sec",
      "4 cm²/sec",
      "3 cm²/sec"
    ],
    "answerIndex": 0,
    "explanation": "Relate the rates of change of volume V and surface area S of a sphere. 1. V = \\frac{4}{3}\\pi r^3 \\implies \\frac{dV}{dt} = 4\\pi r^2 \\frac{dr}{dt} = 24 \\implies \\frac{dr}{dt} = \\frac{6}{\\pi r^2} 2. S = 4\\pi r^2 \\implies \\frac{dS}{dt} = 8\\pi r \\frac{dr}{dt} = 8\\pi r \\left(\\frac{6}{\\pi r^2}\\right) = \\frac{48}{r} 3. At r = 8\\text{ cm}: \\frac{dS}{dt} = \\frac{48}{8} = 6\\text{ cm}^2/\\text{sec}"
  },
  {
    "sourceNumber": 63,
    "prompt": "What is interquartile range (IQR) in statistics?",
    "options": [
      "The difference between the mean and median",
      "The difference between the 3rd quartile and 1st quartile",
      "The difference between the maximum value and minimum value",
      "The half of the difference between the 3rd quartile and 1st quartile"
    ],
    "answerIndex": 1,
    "explanation": "The interquartile range (IQR) is defined as the difference between the third quartile (Q_3) and the first quartile (Q_1), i.e., \\text{IQR} = Q_3 - Q_1."
  },
  {
    "sourceNumber": 64,
    "prompt": "What is the mean deviation from the mean for the data values: 5, 3, 7, 8, 4, 9?",
    "options": [
      "2",
      "4",
      "3",
      "0"
    ],
    "answerIndex": 0,
    "explanation": "Find the mean, then average the absolute deviations from the mean. 1. Mean: \\bar{x} = \\frac{5 + 3 + 7 + 8 + 4 + 9}{6} = \\frac{36}{6} = 6 2. Deviations: \\vert{}5-6\\vert{}=1,\\ \\vert{}3-6\\vert{}=3,\\ \\vert{}7-6\\vert{}=1,\\ \\vert{}8-6\\vert{}=2,\\ \\vert{}4-6\\vert{}=2,\\ \\vert{}9-6\\vert{}=3 3. \\text{MD} = \\frac{1 + 3 + 1 + 2 + 2 + 3}{6} = \\frac{12}{6} = 2"
  },
  {
    "sourceNumber": 65,
    "prompt": "The number of days that students were missing from school due to sickness in one year was recorded. Number of days of sickness: 3, 4, 5, 6, 7; Frequency: 2, 4, 8, 4, 2. What is the variance of the data?",
    "options": [
      "1.2",
      "2.5",
      "2.7",
      "1.9"
    ],
    "answerIndex": 0,
    "explanation": "Calculate the mean \\bar{x}, then the variance \\sigma^2 = \\frac{\\sum f(x - \\bar{x})^2}{\\sum f}. 1. Total frequency: N = 2 + 4 + 8 + 4 + 2 = 20 2. Mean: by symmetry, \\bar{x} = 5. 3. \\sum f(x - \\bar{x})^2 = 2(3-5)^2 + 4(4-5)^2 + 8(5-5)^2 + 4(6-5)^2 + 2(7-5)^2 = 2(4) + 4(1) + 0 + 4(1) + 2(4) = 24 4. Variance: \\sigma^2 = \\frac{24}{20} = 1.2"
  }
] as Mathematics2017PackageQuestion[],
  },
} as const;
