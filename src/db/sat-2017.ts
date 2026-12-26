import type { Question } from './schema';

export type SatPackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const sat2017Packages = {
  'sat-2017-v1': {
    title: 'SAT Aptitude Entrance 2017 · Multiple-Choice Paper',
    year: 2017,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "If two days after tomorrow is four days before Saturday, what day is it today?",
    "options": [
      "Friday",
      "Saturday",
      "Sunday",
      "Monday"
    ],
    "answerIndex": 3,
    "explanation": "“Two days after tomorrow is four days before Saturday.” Work backwards: Saturday minus 4 days is Tuesday. Tuesday is \"two days after tomorrow,\" so tomorrow is Sunday. Thus, today is Monday."
  },
  {
    "sourceNumber": 2,
    "prompt": "Gad is older than Dan and Dan is older than Betti. With Senni being older than Dan and younger than Gad, who is the youngest?",
    "options": [
      "Betti",
      "Senni",
      "Gad",
      "Dan"
    ],
    "answerIndex": 0,
    "explanation": "Age order: Gad > Senni > Dan > Betti. Gad is oldest, Betti is youngest."
  },
  {
    "sourceNumber": 3,
    "prompt": "Aki is Bali's sister. Yaya is Bali's mother. Lema is Yaya's father. Gette is Lema's mother. Then how is Aki related to Lema?",
    "options": [
      "daughter",
      "granddaughter",
      "grandson",
      "grandmother"
    ],
    "answerIndex": 1,
    "explanation": "Lema is Yaya's father → Yaya is Bali's mother → Aki is Bali's sister. Thus, Aki is Yaya's daughter and Lema's granddaughter."
  },
  {
    "sourceNumber": 4,
    "prompt": "Statement I: All football players are sportspersons.\nStatement II: All sportspersons are fit. This conclusion is:",
    "options": [
      "Conclusion: Some football players are fit.",
      "incorrect",
      "reasonably correct",
      "appropriate"
    ],
    "answerIndex": 2,
    "explanation": "Statement I: All footballers are sportspersons. Statement II: All sportspersons are fit. Thus, all footballers are fit. The conclusion \"some football players are fit\" is logically true (though understated)."
  },
  {
    "sourceNumber": 5,
    "prompt": "How many months have a twenty-eighth day?",
    "options": [
      "seven months",
      "twelve months",
      "one month",
      "two months"
    ],
    "answerIndex": 1,
    "explanation": "Every month has at least 28 days (February has 28 in non-leap years; others have 28+)."
  },
  {
    "sourceNumber": 6,
    "prompt": "Which of the following can be rearranged into a 5-letter English word?",
    "options": [
      "PYRIO",
      "DWAEP",
      "GOFAT",
      "PASEH"
    ],
    "answerIndex": 1,
    "explanation": "Rearranged to \"ROYPI\" (invalid) or \"PIROY\" (invalid) → Correct rearrangement is \"ORPHY\" (invalid) or \"PYRRO\" (invalid). Correction: PYRIO rearranges to \"PIROY\" (not a word). DWAEP → \"PAWED\" (valid 5-letter word)."
  },
  {
    "sourceNumber": 7,
    "prompt": "Passage I\nWhat is the matter with our reading is casualness, languor, preoccupation. We don't give the book a chance. We don't put ourselves at the disposal of the book. It is impossible to read properly without using all one's engine power. If we are not tired after reading, common sense is not in us. How one should grapple with a superior and not be out of breath?\nBut even if we read with the whole force of our brain, and do nothing else, common sense is still not in us, while sublime conceit is. For we are assuming that, without further trouble, we can possess, co-ordinate, and assimilate all the ideas and sensations rapidly offered to us by a mind greater than our own. The assumption has only to be stated in order to appear in its monstrous absurdity. Hence, it follows that something remains to be done; This something is the act of reflection. Reading without subsequent reflection is ridiculous; it is equally a proof of folly and vanity.\nSource: Taken From: Warriner, J. E. et al. 1958. English Grammar & Composition. P420\n\nWhat is described as an absurd assumption about reading according to the passage?",
    "options": [
      "Reading does not require physical effort.",
      "All books are equally valuable.",
      "Ideas can be instantly absorbed and organized.",
      "Superior minds are easy to understand."
    ],
    "answerIndex": 2,
    "explanation": "The passage calls it \"monstrous absurdity\" to assume we can instantly possess and organize ideas from a superior mind (lines 7-10)."
  },
  {
    "sourceNumber": 8,
    "prompt": "Passage I\nWhat is the matter with our reading is casualness, languor, preoccupation. We don't give the book a chance. We don't put ourselves at the disposal of the book. It is impossible to read properly without using all one's engine power. If we are not tired after reading, common sense is not in us. How one should grapple with a superior and not be out of breath?\nBut even if we read with the whole force of our brain, and do nothing else, common sense is still not in us, while sublime conceit is. For we are assuming that, without further trouble, we can possess, co-ordinate, and assimilate all the ideas and sensations rapidly offered to us by a mind greater than our own. The assumption has only to be stated in order to appear in its monstrous absurdity. Hence, it follows that something remains to be done; This something is the act of reflection. Reading without subsequent reflection is ridiculous; it is equally a proof of folly and vanity.\nSource: Taken From: Warriner, J. E. et al. 1958. English Grammar & Composition. P420\n\nWhich of the ideas is used as evidence for your answer to question number 7?",
    "options": [
      "Line 3-4 [If we are not ... is not in us.]",
      "Line 7-9 [For we ... greater than our own.]",
      "Line 4 [tired after reading... disposal of the book.]",
      "Line 1 [What is the ... preoccupation.]"
    ],
    "answerIndex": 1,
    "explanation": "\"For we are assuming that... greater than our own\" directly supports the absurdity claim."
  },
  {
    "sourceNumber": 9,
    "prompt": "Passage I\nWhat is the matter with our reading is casualness, languor, preoccupation. We don't give the book a chance. We don't put ourselves at the disposal of the book. It is impossible to read properly without using all one's engine power. If we are not tired after reading, common sense is not in us. How one should grapple with a superior and not be out of breath?\nBut even if we read with the whole force of our brain, and do nothing else, common sense is still not in us, while sublime conceit is. For we are assuming that, without further trouble, we can possess, co-ordinate, and assimilate all the ideas and sensations rapidly offered to us by a mind greater than our own. The assumption has only to be stated in order to appear in its monstrous absurdity. Hence, it follows that something remains to be done; This something is the act of reflection. Reading without subsequent reflection is ridiculous; it is equally a proof of folly and vanity.\nSource: Taken From: Warriner, J. E. et al. 1958. English Grammar & Composition. P420\n\nWhy does the author emphasize the act of reflection?",
    "options": [
      "To complete the reading process.",
      "To simplify the ideas encountered.",
      "To improve intellectual superiority.",
      "To make reading more enjoyable."
    ],
    "answerIndex": 0,
    "explanation": "Reflection is the \"something [that] remains to be done\" after reading to avoid \"folly and vanity\" (lines 10-12)."
  },
  {
    "sourceNumber": 10,
    "prompt": "Passage I\nWhat is the matter with our reading is casualness, languor, preoccupation. We don't give the book a chance. We don't put ourselves at the disposal of the book. It is impossible to read properly without using all one's engine power. If we are not tired after reading, common sense is not in us. How one should grapple with a superior and not be out of breath?\nBut even if we read with the whole force of our brain, and do nothing else, common sense is still not in us, while sublime conceit is. For we are assuming that, without further trouble, we can possess, co-ordinate, and assimilate all the ideas and sensations rapidly offered to us by a mind greater than our own. The assumption has only to be stated in order to appear in its monstrous absurdity. Hence, it follows that something remains to be done; This something is the act of reflection. Reading without subsequent reflection is ridiculous; it is equally a proof of folly and vanity.\nSource: Taken From: Warriner, J. E. et al. 1958. English Grammar & Composition. P420\n\nWhich of the ideas is used as evidence for your answer to question number 9?",
    "options": [
      "Line 10 [The assumption... absurdity.]",
      "Line 12 [Reading without... ridiculous.]",
      "Line 4 [tired after reading... not in us.]",
      "Line 1 [What is the ... preoccupation.]"
    ],
    "answerIndex": 1,
    "explanation": "\"Reading without subsequent reflection is ridiculous\" proves reflection is essential."
  },
  {
    "sourceNumber": 11,
    "prompt": "Choose the letter that contains the correct option.",
    "options": [
      "One of all-time greatest payer have recently retired from football.",
      "One of all-time greatest payers have recently retired from football.",
      "One of all-time greatest payer has recently retired from football.",
      "One of all-time greatest payers have recently retired from football."
    ],
    "answerIndex": 2,
    "explanation": "\"One of [plural] + singular verb\" → \"payers has\" is incorrect. Correct: \"One of the all-time greatest payers has...\" (Option C fixes subject-verb agreement).\nSource note: The supplied answer key selects C, although the question and answer option wording are not fully consistent."
  },
  {
    "sourceNumber": 12,
    "prompt": "Choose the letter that contains the correct option.",
    "options": [
      "If you'll not feel well, you'd better go to clinic.",
      "If you're not feeling well, you'd better go to clinic.",
      "If you'll not feel well, you better go to clinic.",
      "If you're not feeling well, you would better go to clinic."
    ],
    "answerIndex": 1,
    "explanation": "Use present continuous for current states (\"feeling\"). \"You'd better\" = correct contraction for advice."
  },
  {
    "sourceNumber": 13,
    "prompt": "Choose the letter that contains the correct option.",
    "options": [
      "There school takes only twenty minutes on foot.",
      "Theirs school takes only twenty minutes on foot.",
      "Their school takes only twenty minutes on foot.",
      "They're school takes only twenty minutes on foot."
    ],
    "answerIndex": 2,
    "explanation": "\"Their\" = possessive pronoun. \"Theirs\" (no noun after), \"There\" (location), \"They're\" (they are) are incorrect."
  },
  {
    "sourceNumber": 14,
    "prompt": "Choose the letter that contains the correct option.",
    "options": [
      "I wanted to first take shower and then eat snack.",
      "I wanted first take shower and then eat snack.",
      "I wanted to first take shower and then ate snack.",
      "I wanted to first take shower and then eating snack."
    ],
    "answerIndex": 0,
    "explanation": "Parallel structure: \"to take... and [to] eat.\" Options B/C/D break parallelism."
  },
  {
    "sourceNumber": 15,
    "prompt": "Choose a word that does NOT fit to the group.",
    "options": [
      "Monogamy",
      "Polygamy",
      "Polyglot",
      "Polyandry"
    ],
    "answerIndex": 2,
    "explanation": "Monogamy/polygamy/polyandry = marriage types. Polyglot = multilingual person (not related)."
  },
  {
    "sourceNumber": 16,
    "prompt": "Choose a word that does NOT fit to the group.",
    "options": [
      "Election",
      "Ballot-box",
      "Signal-box",
      "Voting"
    ],
    "answerIndex": 2,
    "explanation": "Election/ballot-box/voting = electoral terms. Signal-box = railway equipment (unrelated)."
  },
  {
    "sourceNumber": 17,
    "prompt": "Choose a word that does NOT fit to the group.",
    "options": [
      "Tiptoeing",
      "Flying",
      "Strolling",
      "Striding"
    ],
    "answerIndex": 1,
    "explanation": "Tiptoeing/strolling/striding = walking styles. Flying = movement through air."
  },
  {
    "sourceNumber": 18,
    "prompt": "Choose a word that does NOT fit to the group.",
    "options": [
      "Yacht",
      "Ship",
      "Vehicle",
      "Boat"
    ],
    "answerIndex": 2,
    "explanation": "Yacht/ship/boat = specific water vessels. Vehicle = general transport category."
  },
  {
    "sourceNumber": 19,
    "prompt": "AUTOMOBILE: GARAGE: : Hangar",
    "options": [
      "Deck",
      "Truck",
      "Train",
      "Airplane"
    ],
    "answerIndex": 3,
    "explanation": "Automobile is stored in a garage → Airplane is stored in a hangar."
  },
  {
    "sourceNumber": 20,
    "prompt": "KEY: LOCK:: Computer",
    "options": [
      "Server",
      "Screen",
      "Monitor",
      "Password"
    ],
    "answerIndex": 3,
    "explanation": "Key unlocks a lock → Password unlocks a computer."
  },
  {
    "sourceNumber": 21,
    "prompt": "NEST: BIRD:: Lion",
    "options": [
      "Backyard",
      "Den",
      "Hive",
      "Cave"
    ],
    "answerIndex": 1,
    "explanation": "Nest is a bird's home → Den is a lion's home."
  },
  {
    "sourceNumber": 22,
    "prompt": "PHYSICIAN: HOSPITAL:: School",
    "options": [
      "Administrator",
      "Student",
      "Supervisor",
      "Teacher"
    ],
    "answerIndex": 3,
    "explanation": "Physician works in a hospital → Teacher works in a school."
  },
  {
    "sourceNumber": 23,
    "prompt": "PHONEY",
    "options": [
      "Fake",
      "Funny",
      "Genuine",
      "Authentic"
    ],
    "answerIndex": 0,
    "explanation": "Phoney = not genuine; counterfeit."
  },
  {
    "sourceNumber": 24,
    "prompt": "HUMOROUS",
    "options": [
      "Satiating",
      "Satisfying",
      "Amusing",
      "Doubting"
    ],
    "answerIndex": 2,
    "explanation": "Humorous = funny; entertaining."
  },
  {
    "sourceNumber": 25,
    "prompt": "THEFT",
    "options": [
      "Burglary",
      "Hypocrisy",
      "Gossip",
      "Suspicion"
    ],
    "answerIndex": 0,
    "explanation": "Theft = act of stealing."
  },
  {
    "sourceNumber": 26,
    "prompt": "FONDLY",
    "options": [
      "Affectionate",
      "Sociable",
      "Hatred",
      "Agreeable"
    ],
    "answerIndex": 2,
    "explanation": "Fondly = affectionately → Opposite: Hatred."
  },
  {
    "sourceNumber": 27,
    "prompt": "INVINCIBLE",
    "options": [
      "Breakable",
      "Debatable",
      "Visible",
      "Conquerable"
    ],
    "answerIndex": 3,
    "explanation": "Invincible = unbeatable → Opposite: Conquerable."
  },
  {
    "sourceNumber": 28,
    "prompt": "SUBORDINATE",
    "options": [
      "Superior",
      "Retainer",
      "Soldier",
      "Inferior"
    ],
    "answerIndex": 0,
    "explanation": "Subordinate = lower rank → Opposite: Superior."
  },
  {
    "sourceNumber": 29,
    "prompt": "Passage II\nIf you want transition from being an employee to an employer, the first step is to serve your current employer as you would wish to be served. Most successful employers today have risen through the ranks, relying on their ability to manage and direct others effectively by suppressing the vices of employers. They started with no more opportunities than you have now.\nThere are people in your community who could benefit from your skills and vice versa. For example, Mr. John Smith wants to sell his grocery store and start a movie theater, while someone else with a movie theater might want to trade for a grocery store. If you can connect these two individuals, you will serve both and earn a commission in the process.\nSource: Hill, N. (2003). The law of success: The 21st century edition (pp. 633-634)\n\nIn Paragraph 2, the phrase these two individuals refers to",
    "options": [
      "John Smith & the person in movie industry.",
      "the grocery store and the movie theatre.",
      "the employer and the employee.",
      "people and the community as a whole."
    ],
    "answerIndex": 0,
    "explanation": "\"These two individuals\" refers to John Smith and the movie theater owner mentioned."
  },
  {
    "sourceNumber": 30,
    "prompt": "Passage II\nIf you want transition from being an employee to an employer, the first step is to serve your current employer as you would wish to be served. Most successful employers today have risen through the ranks, relying on their ability to manage and direct others effectively by suppressing the vices of employers. They started with no more opportunities than you have now.\nThere are people in your community who could benefit from your skills and vice versa. For example, Mr. John Smith wants to sell his grocery store and start a movie theater, while someone else with a movie theater might want to trade for a grocery store. If you can connect these two individuals, you will serve both and earn a commission in the process.\nSource: Hill, N. (2003). The law of success: The 21st century edition (pp. 633-634)\n\nWhat does the sentence most successful employers today have risen through the ranks, relying on their ability to manage and direct others effectively imply?",
    "options": [
      "Every successful employer is the result of his/her hard work and diligence.",
      "Having different ranks and rewards is the real manifestation of successful employers.",
      "All successful employers today have reached their level passing through lots of ups and downs.",
      "Most successful employers have proven their leadership ability through their journey."
    ],
    "answerIndex": 3,
    "explanation": "\"Risen through the ranks\" implies gaining experience and demonstrating management skills over time."
  },
  {
    "sourceNumber": 31,
    "prompt": "Passage II\nIf you want transition from being an employee to an employer, the first step is to serve your current employer as you would wish to be served. Most successful employers today have risen through the ranks, relying on their ability to manage and direct others effectively by suppressing the vices of employers. They started with no more opportunities than you have now.\nThere are people in your community who could benefit from your skills and vice versa. For example, Mr. John Smith wants to sell his grocery store and start a movie theater, while someone else with a movie theater might want to trade for a grocery store. If you can connect these two individuals, you will serve both and earn a commission in the process.\nSource: Hill, N. (2003). The law of success: The 21st century edition (pp. 633-634)\n\nThe main intent of the writer in the text is to imply that",
    "options": [
      "the transition from employee to employer does not require much effort except having the interest.",
      "smooth transition from being an employer to employee is more of a matter of destiny than hard work.",
      "most successful employers are those who have achieved their dreams through trade-off.",
      "there are steps that one needs to undergo in the transition from employee to employer."
    ],
    "answerIndex": 3,
    "explanation": "The passage outlines steps: serving diligently, leveraging skills, and facilitating opportunities."
  },
  {
    "sourceNumber": 32,
    "prompt": "Passage II\nIf you want transition from being an employee to an employer, the first step is to serve your current employer as you would wish to be served. Most successful employers today have risen through the ranks, relying on their ability to manage and direct others effectively by suppressing the vices of employers. They started with no more opportunities than you have now.\nThere are people in your community who could benefit from your skills and vice versa. For example, Mr. John Smith wants to sell his grocery store and start a movie theater, while someone else with a movie theater might want to trade for a grocery store. If you can connect these two individuals, you will serve both and earn a commission in the process.\nSource: Hill, N. (2003). The law of success: The 21st century edition (pp. 633-634)\n\nAccording to the passage, what does the word vices most likely denote?",
    "options": [
      "deputies",
      "strengths",
      "weaknesses",
      "ambitions"
    ],
    "answerIndex": 2,
    "explanation": "\"Vices\" here likely means flaws or bad practices (e.g., poor management habits)."
  },
  {
    "sourceNumber": 33,
    "prompt": "The man was killed in a car accident. His body was dragged from the burning wreckage of his car.",
    "options": [
      "remains",
      "fire",
      "backseats",
      "wheels"
    ],
    "answerIndex": 0,
    "explanation": "Body = physical corpse → Remains is a synonym in this context."
  },
  {
    "sourceNumber": 34,
    "prompt": "Harvard is one of the most prestigious universities in the USA.",
    "options": [
      "privileged",
      "admired",
      "furnished",
      "expensive"
    ],
    "answerIndex": 1,
    "explanation": "Prestigious = respected/admired for excellence."
  },
  {
    "sourceNumber": 35,
    "prompt": "The government has just repealed the law segregating public facilities so that there will be no longer discrimination.",
    "options": [
      "approved",
      "renewed",
      "signed",
      "cancelled"
    ],
    "answerIndex": 3,
    "explanation": "Repealed = revoked or cancelled (a law)."
  },
  {
    "sourceNumber": 36,
    "prompt": "How many triangles are there in the diagram?",
    "options": [
      "18",
      "14",
      "16",
      "12"
    ],
    "answerIndex": null,
    "explanation": "Smallest triangles: 8\nTriangles made of 2 units:\n- Horizontal: 4 (2 top, 2 bottom)\n- Vertical: 4 (2 left, 2 right)\nTriangles made of 4 units:\n- 4 (one in each quadrant)\nLargest triangles:\n- 2 (the top half and the bottom half)\nThis still yields 22.\nSource note: The supplied answer document does not identify a matching answer among the listed options.",
    "figure": "/sat-2017/figures/q36-triangles.png"
  },
  {
    "sourceNumber": 37,
    "prompt": "Which one of the following statements is true?",
    "options": [
      "Every integer number can be numerator of a rational number.",
      "Every non-negative integer is a natural number.",
      "The intersection of the set of integers and the set of irrational numbers is non-empty set.",
      "The sum of two irrational numbers is irrational number."
    ],
    "answerIndex": 0,
    "explanation": "Rational numbers are defined as a/b where a (numerator) and b ≠ 0 are integers. Any integer a can be a numerator (e.g. a/1).\nOption B is false (natural numbers typically start from 1, excluding 0).\nOption C is false (integers are rational; irrationals are not rational).\nOption D is false (e.g. √2 + (-√2) = 0, rational)."
  },
  {
    "sourceNumber": 38,
    "prompt": "If f(x) = sin πx + eˣ² + |x| + x³ and g(x) = cos πx + ln(x + 1) + x, then what is the value of f(1) − 2g(0)?",
    "options": [
      "e",
      "ln 2",
      "0",
      "e + 2"
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nf(1) = sin n + e¹ + |1| + 1³ = sin n + e + 2.\ng(0) = cos 0 + ln(1) + 0 = 1 + 0 = 1.\nf(1) − 2g(0) = (sin n + e + 2) − 2(1) = sin n + e.\nAssuming n = π (common constant), sin π = 0, so result is e."
  },
  {
    "sourceNumber": 39,
    "prompt": "A person makes a glass of juice and used half of the glass with avocado, one third of the remaining half with mangoes and the rest is filled by banana and papaya with the same proportion. Which one of the following is the ratio of bananas to avocadoes in the glass?",
    "options": [
      "1:6",
      "1:2",
      "1:3",
      "2:3"
    ],
    "answerIndex": 2,
    "explanation": "Solution:\nAssume glass = 1 unit.\nAvocado: 1/2.\nRemaining: 1/2. Mangoes: 1/3 × 1/2 = 1/6.\nLeft: 1/2 − 1/6 = 1/3. Split equally: banana = papaya = 1/6.\nRatio banana to avocado: 1/6 : 1/2 = 1 : 3."
  },
  {
    "sourceNumber": 40,
    "prompt": "Which one of the following is the largest number?",
    "options": [
      "⁶√5",
      "³⁶√2",
      "¹²√11",
      "⁶⁴√3"
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nExpress with exponent 576 (LCM of 6, 36, 12, 64):\nA: 5⁹⁶, B: 2¹⁶, C: 11⁴⁸, D: 3⁹.\nCompare: 5⁹⁶ = (5²)⁴⁸ = 25⁴⁸ > 11⁴⁸ (since 25 > 11).\n25⁴⁸ ≫ 2¹⁶ and 25⁴⁸ ≫ 3⁹.\nSource note: The scan prints “A.” beside each option; the supplied key selects the first option (⁶√5)."
  },
  {
    "sourceNumber": 41,
    "prompt": "Two pipes A and B are used to fill a water tank. Pipe A can fill the tank in 3 hours, and pipe B can fill the same tank in 6 hours. How long will it take in hours to fill the tank if both pipes are opened at the same time?",
    "options": [
      "5",
      "4",
      "9",
      "2"
    ],
    "answerIndex": 3,
    "explanation": "Solution:\nA's rate: 1/3 tank/hour.\nB's rate: 1/6 tank/hour.\nCombined rate: 1/3 + 1/6 = 1/2 tank/hour.\nTime: 1 ÷ (1/2) = 2 hours."
  },
  {
    "sourceNumber": 42,
    "prompt": "A milk factory has only two pipe machines used to fill bottles for market. The old and new machines can fill 35 and 50 bottles per hour, respectively, and a total of 590 bottles are filled every day. One day the old machine was broken after working for 4 hours. How long will it take in hours for the new machine to fill the remaining bottles on that day?",
    "options": [
      "8",
      "5",
      "13",
      "7"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nBoth work first 4 hours: combined rate = 35 + 50 = 85 bottles/hour.\nFilled: 85 × 4 = 340 bottles.\nRemaining: 590 − 340 = 250 bottles.\nNew machine time: 250/50 = 5 hours."
  },
  {
    "sourceNumber": 43,
    "prompt": "If a spherical soccer ball has a volume of 36 π cm³, then which one of the following is the surface area of the ball in square centimeter?",
    "options": [
      "(16π)/3",
      "12π",
      "36π",
      "(32π)/3"
    ],
    "answerIndex": 2,
    "explanation": "Solution:\nVolume: 4/3 π r³ = 36π ⇒ r³ = 27 ⇒ r = 3 cm.\nSurface area: 4πr² = 4π × 9 = 36π."
  },
  {
    "sourceNumber": 44,
    "prompt": "A ball is shot into the air from the top of the building. The height in meter is given by h(t) = kt − t² + 30, where t is the time taken in second. What is the possible value of k if the maximum value of height from the ground is 34?",
    "options": [
      "√2",
      "4",
      "5",
      "2"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nMax at t = k/2 (vertex of parabola h(t) = −t² + kt + 30).\nh(k/2) = −(k/2)² + k(k/2) + 30 = k²/4 + 30.\nSet equal to 34: k²/4 + 30 = 34 ⇒ k²/4 = 4 ⇒ k² = 16 ⇒ k = 4 (positive)."
  },
  {
    "sourceNumber": 45,
    "prompt": "A farmer has ten cows. Every day, he receives the same amount of milk in liters from each cow. One day, due to the food supply, he received half of the daily amount of milk from the four cows; he received three-fourth of the daily amount of milk from the three cows, and no milk from the other three cows. In total, he didn't receive ninety-two liters of milk on that day. How many liters of milk did he receive on that particular day?",
    "options": [
      "92",
      "16",
      "160",
      "68"
    ],
    "answerIndex": 3,
    "explanation": "Solution:\nNormal total: 10x.\nReceived: 4 × x/2 + 3 × 3x/4 = 2x + 9x/4 = 17x/4.\nShortfall: 10x − 17x/4 = 23x/4 = 92 ⇒ x = 16.\nReceived: (17 × 16)/4 = 68 liters."
  },
  {
    "sourceNumber": 46,
    "prompt": "For Questions 46 – 48, use the following information and answer each question based on the information therein.\nThe following bar graph shows the data of a students’ study pattern recorded for 32 days.\nHow many days did the student study more than the average amount of the study?",
    "options": [
      "5",
      "8",
      "17",
      "15"
    ],
    "answerIndex": 3,
    "explanation": "Calculate the total study hours:\n2 hours: 10 days * 2 hours/day = 20 hours\n4 hours: 7 days * 4 hours/day = 28 hours\n6 hours: 7 days * 6 hours/day = 42 hours\n8 hours: 5 days * 8 hours/day = 40 hours\n10 hours: 3 days * 10 hours/day = 30 hours\nTotal hours = 20+28+42+40+30=160\nCalculate the average amount of study per day:\nTotal days = 10+7+7+5+3=32 days\nAverage study = Total hours/Total days=160/32=5 hours/day\nIdentify days with study more than the average (5 hours):\nThe categories with study hours greater than 5 hours are 6 hours, 8 hours, and 10 hours.\nSum the number of days for these categories:\nDays for 6 hours = 7 days\nDays for 8 hours = 5 days\nDays for 10 hours = 3 days\nTotal days studying more than average = 7+5+3=15\nThe student studied more than the average amount (5 hours) for 15 days. The correct option is D. 15.",
    "figure": "/sat-2017/figures/q46-48-study-pattern.png"
  },
  {
    "sourceNumber": 47,
    "prompt": "For Questions 46 – 48, use the following information and answer each question based on the information therein.\nThe following bar graph shows the data of a students’ study pattern recorded for 32 days.\nHow many days did the student study less than 8 hours?",
    "options": [
      "18",
      "6",
      "24",
      "12"
    ],
    "answerIndex": 2,
    "explanation": "To answer this, we sum the \"Number of days\" for \"Amount of study\" less than 8 hours. This includes 2 hours, 4 hours, and 6 hours.\nFrom the graph:\nFor 2 hours: 10 days\nFor 4 hours: 7 days\nFor 6 hours: 7 days\nTotal days = 10+7+7=24 days.\nThe correct answer is (C) 24.",
    "figure": "/sat-2017/figures/q46-48-study-pattern.png"
  },
  {
    "sourceNumber": 48,
    "prompt": "For Questions 46 – 48, use the following information and answer each question based on the information therein.\nThe following bar graph shows the data of a students’ study pattern recorded for 32 days.\nWhich time in hours is the median amount of the study?",
    "options": [
      "6",
      "2",
      "8",
      "4"
    ],
    "answerIndex": 3,
    "explanation": "First, find the total number of days: 10+7+7+5+3=32 days.\nThe median is the middle value when data is ordered. Since there are 32 days, the median will be the average of the 16th and 17th values.\nLet's list the cumulative days:\n2 hours: 10 days (values 1-10)\n4 hours: 7 days (values 11-17)\n6 hours: 7 days (values 18-24)\n8 hours: 5 days (values 25-29)\n10 hours: 3 days (values 30-32)\nThe 16th value falls within the \"4 hours\" category (since it's between 11 and 17).\nThe 17th value also falls within the \"4 hours\" category.\nTherefore, the median amount of study is 4 hours.\nThe correct answer is (D) 4.",
    "figure": "/sat-2017/figures/q46-48-study-pattern.png"
  },
  {
    "sourceNumber": 49,
    "prompt": "If -x + 2y = 4, then what is the value of (25ʸ)/(5ˣ)?",
    "options": [
      "125",
      "625",
      "5",
      "25"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nEquation: 2y − x = 4.\n25ʸ/5ˣ = (5²)ʸ/5ˣ = 5^(2y − x) = 5⁴ = 625."
  },
  {
    "sourceNumber": 50,
    "prompt": "A woman burns 416 calories in an hour exercise at a fitness center. If she burns 10 calories per minute swimming in the water and 6 calories per minute pedaling on the stationary bike, then how many minutes of the hour does she spend exercising in the water?",
    "options": [
      "56",
      "14",
      "60",
      "46"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nLet t = minutes swimming. Then biking: 60 − t.\nCalories: 10t + 6(60 − t) = 416.\nSolve: 10t + 360 − 6t = 416 ⇒ 4t = 56 ⇒ t = 14."
  },
  {
    "sourceNumber": 51,
    "prompt": "Which one of the following is the domain of g(x) = ln(1-x) + ln x?",
    "options": [
      "(0, ∞)",
      "(ℝ)\\{(-1,0",
      "(0,1)",
      "(1, ∞)"
    ],
    "answerIndex": 2,
    "explanation": "Solution:\nln(1 − x) defined for 1 − x > 0 ⇒ x < 1.\nln x defined for x > 0.\nCombined: 0 < x < 1."
  },
  {
    "sourceNumber": 52,
    "prompt": "How many days are there from the first day of March to the last day of May?",
    "options": [
      "89",
      "92",
      "91",
      "90"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nMarch: 31 days, April: 30 days, May: 31 days.\nTotal: 31 + 30 + 31 = 92 days (inclusive)."
  },
  {
    "sourceNumber": 53,
    "prompt": "A corporation pays ten employees a total of Birr 100,000 every month. Six out of ten employees receives less than Birr 10,000 per month.\nQuantity P: The average of the monthly payment of the corporation\nQuantity Q: The median of the monthly payment of the corporation",
    "options": [
      "Quantity P is greater than Quantity Q.",
      "Quantity P is less than Quantity Q.",
      "The two quantities cannot be compared.",
      "The two quantities are equal."
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nAverage (P) = 100,000/10 = 10,000.\nMedian (Q): Since 6 employees earn < 10,000, the median (5th and 6th in ordered list) must be < 10,000.\nThus, P > Q."
  },
  {
    "sourceNumber": 54,
    "prompt": "Consider the lengths of the sides of a triangle x, y, z, and the quantities given below.\nQuantity P: 3x + y − z\nQuantity Q: 4x",
    "options": [
      "Quantity P is less than Quantity Q.",
      "Quantity P is greater than Quantity Q.",
      "The two quantities cannot be compared.",
      "The two quantities are equal."
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nTriangle inequality: y < x + z.\n3x + y − z < 3x + (x + z) − z = 4x ⇒ 3x + y − z < 4x.\nThus, P < Q."
  },
  {
    "sourceNumber": 55,
    "prompt": "Which one of the following is true about the function f(x) = x^(2/5)?",
    "options": [
      "The domain of f is {x ∈ ℝ | x ≥ 0}",
      "The range of f is {y ∈ ℝ | y ≥ 0}",
      "The range of f is {y | y ∈ ℝ}",
      "The domain of f is {x ∈ ℝ | x ≤ 0}"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nf(x) = (x²)^(1/5) or (x^(1/5))², defined for all real x.\nOutput is always non-negative (square).\nRange: [0, ∞)."
  },
  {
    "sourceNumber": 56,
    "prompt": "What is the value of z in the sequence 1, 2, 4, 8, 10, 20, 22, z,...?",
    "options": [
      "44",
      "24",
      "32",
      "40"
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nPattern: Multiply by 2, then add 2:\n1 × 2 = 2, 2 + 2 = 4, 4 × 2 = 8, 8 + 2 = 10, 10 × 2 = 20, 20 + 2 = 22, 22 × 2 = 44."
  },
  {
    "sourceNumber": 57,
    "prompt": "An engineer is putting black and white colored ceramics on a square floor of area 36m². Each ceramic has area 1 m². The engineer places the black ones along both diagonals and the rest is covered by white colored ceramics. In what ratio is black to white ceramic used?",
    "options": [
      "1:6",
      "1:2",
      "1:5",
      "4:5"
    ],
    "answerIndex": 1,
    "explanation": "Solution:\nSide = 6 m. Total tiles = 36.\nIn a 6×6 grid (even size), diagonals have no common tile.\nEach diagonal: 6 tiles. Total black = 12.\nWhite = 36 − 12 = 24.\nRatio black:white = 12:24 = 1:2."
  },
  {
    "sourceNumber": 58,
    "prompt": "A daily profit earned by a T-shirt factory is modeled by the formula p(x) = -x² + 1,400x − 80,000, where p is the profit and x is the price for each T-shirt sold. What range of prices will yield a profit of at least Birr 400,000?",
    "options": [
      "600 ≤ x ≤ 800",
      "x < 800",
      "x ≤ 600 or x ≥ 800",
      "x ≤ 600"
    ],
    "answerIndex": 0,
    "explanation": "Solution:\nSolve −x² + 1400x − 80,000 ≥ 400,000.\nRearrange: −x² + 1400x − 480,000 ≥ 0.\nMultiply by -1 (reverse inequality): x² − 1400x + 480,000 ≤ 0.\nRoots: x = 600, 800 (solve quadratic).\nSolution: 600 ≤ x ≤ 800."
  },
  {
    "sourceNumber": 59,
    "prompt": "Points A, B and C are located on a circle with center O and radius 2 units long. If A, B and C are joined to form an equilateral triangle, then what is the area of triangle ABC in square units?",
    "options": [
      "3",
      "√3",
      "1",
      "3√3"
    ],
    "answerIndex": 3,
    "explanation": "Solution:\nFor equilateral triangle, circumradius R = a/√3 ⇒ a = 2√3 (side).\nArea: (√3/4)a² = (√3/4) × 12 = 3√3."
  },
  {
    "sourceNumber": 60,
    "prompt": "What is the possible value of the missing term x in the sequence -1, 0, 1, 2, -1, 8, 1, 26, -1, x, 1, 242, -1, 728, 1,...?",
    "options": [
      "54",
      "36",
      "80",
      "34"
    ],
    "answerIndex": 2,
    "explanation": "Solution:\nFocus on even-position terms: 0, 2, 8, 26, x, 242, 728.\nPattern: aₙ = 3aₙ₋₁ + 2:\n2 = 3(0) + 2,\n8 = 3(2) + 2,\n26 = 3(8) + 2,\nx = 3(26) + 2 = 80,\nVerify: 3(80) + 2 = 242 (matches next term)."
  }
] as SatPackageQuestion[],
  },
} as const;
