import type { Question } from './schema';

export type SatPackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const sat2018Packages = {
  'sat-2018-v1': {
    title: 'SAT E.C. 2018 · Multiple-Choice Paper',
    year: 2018,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "GOLD : ORNAMENT; Deodorant:",
    "options": [
      "Bracelet",
      "Necklace",
      "Jewellery",
      "Perfume"
    ],
    "answerIndex": 3,
    "explanation": "Gold is used to make ornaments; deodorant is used to provide fragrance, so the closest option is perfume."
  },
  {
    "sourceNumber": 2,
    "prompt": "MINUTE is to TIME as ___ is to Weight.",
    "options": [
      "Light",
      "Heavy",
      "Gram",
      "Measure"
    ],
    "answerIndex": 2,
    "explanation": "A minute is a unit of time; a gram is a unit of weight."
  },
  {
    "sourceNumber": 3,
    "prompt": "WHALE is to FISH as Crow is to:",
    "options": [
      "Feather",
      "Land",
      "Bird",
      "Sky"
    ],
    "answerIndex": 2,
    "explanation": "A crow is a bird. Note: the analogy's first pair is scientifically inaccurate because a whale is a mammal, not a fish."
  },
  {
    "sourceNumber": 4,
    "prompt": "If the epidemic continues unabated, there will be an increased burden on our health care system. Choose the word nearest in meaning to the bolded word.",
    "options": [
      "relieved",
      "undiminished",
      "controlled",
      "unplanned"
    ],
    "answerIndex": 1,
    "explanation": "Unabated means continuing without becoming weaker or less intense; undiminished is the closest synonym."
  },
  {
    "sourceNumber": 5,
    "prompt": "In order to ensure prosperity, the country has to devote more of its wealth to long-term economic development, just as a company called NextGen_12 did this to scale its own global operations.",
    "options": [
      "approve",
      "promise",
      "confirm",
      "allocate"
    ],
    "answerIndex": 3,
    "explanation": "To devote resources to a purpose means to allocate them."
  },
  {
    "sourceNumber": 6,
    "prompt": "The annual rainfall of some arid regions is said to be rather erratic.",
    "options": [
      "reliable",
      "sustainable",
      "irregular",
      "excessive"
    ],
    "answerIndex": 2,
    "explanation": "Erratic means irregular or unpredictable."
  },
  {
    "sourceNumber": 7,
    "prompt": "Marginalization of minority groups is undemocratic and inhuman by all standards. Which word is most nearly OPPOSITE in meaning to the word marginalization?",
    "options": [
      "discrimination",
      "popularization",
      "partiality",
      "equity"
    ],
    "answerIndex": 3,
    "explanation": "Marginalization means pushing a group to the edge of society; equity is the closest opposite among the choices."
  },
  {
    "sourceNumber": 8,
    "prompt": "International universities accommodate a cosmopolitan student body drawn from all over the world regardless of gender and cultural biases. (Antonym)",
    "options": [
      "homogenous",
      "multicultural",
      "worldwide",
      "heterogenous"
    ],
    "answerIndex": 0,
    "explanation": "Cosmopolitan means diverse or international; homogeneous means of the same kind."
  },
  {
    "sourceNumber": 9,
    "prompt": "The boy's behavior in the school has brought disgrace on his family. (Antonym)",
    "options": [
      "shame",
      "humiliation",
      "honor",
      "humility"
    ],
    "answerIndex": 2,
    "explanation": "Disgrace means shame or loss of respect; honor is its opposite."
  },
  {
    "sourceNumber": 10,
    "prompt": "The doctor described drug and alcohol abuse as the greatest calamity of the age. (Synonym)",
    "options": [
      "secret",
      "wonder",
      "risk",
      "remedy"
    ],
    "answerIndex": 2,
    "explanation": "The booklet gives C (risk). Strictly, calamity means disaster or catastrophe, so none of the options is an exact synonym; C is only the closest available choice."
  },
  {
    "sourceNumber": 11,
    "prompt": "The design of the house created ample space for a good-sized kitchen. (Synonym)",
    "options": [
      "proper",
      "sufficient",
      "full",
      "small"
    ],
    "answerIndex": 1,
    "explanation": "Ample means enough or more than enough; sufficient is the synonym."
  },
  {
    "sourceNumber": 12,
    "prompt": "Obesity is a growing physiological issue in many developed and developing nations today. (Antonym of Obesity)",
    "options": [
      "overweight",
      "richness",
      "undernourishment",
      "fatness"
    ],
    "answerIndex": 2,
    "explanation": "The booklet uses undernourishment as the opposite of obesity."
  },
  {
    "sourceNumber": 13,
    "prompt": "Choose a word/phrase that does NOT fit into the group.",
    "options": [
      "The Ethiopian Herald",
      "The New York Times",
      "Addis Reporter",
      "Romeo and Juliet"
    ],
    "answerIndex": 3,
    "explanation": "The first three are newspaper names; Romeo and Juliet is a play."
  },
  {
    "sourceNumber": 14,
    "prompt": "Choose a word that does NOT fit into the group.",
    "options": [
      "Falcons",
      "Eagles",
      "Vultures",
      "Butterflies"
    ],
    "answerIndex": 3,
    "explanation": "Falcons, eagles and vultures are birds; butterflies are insects."
  },
  {
    "sourceNumber": 15,
    "prompt": "Choose a word that does NOT fit into the group.",
    "options": [
      "Mount",
      "Island",
      "Ras Dashen",
      "Kilimanjaro"
    ],
    "answerIndex": 1,
    "explanation": "Ras Dashen and Kilimanjaro are mountains, and 'mount' refers to a mountain; an island is different."
  },
  {
    "sourceNumber": 16,
    "prompt": "Choose a word that does NOT fit into the group.",
    "options": [
      "Cockpit",
      "Airliner",
      "Propeller",
      "Elevator"
    ],
    "answerIndex": 3,
    "explanation": "Cockpit, airliner and propeller are aviation-related; an elevator is associated with buildings."
  },
  {
    "sourceNumber": 17,
    "prompt": "Rearrange the following jumbled parts to make a meaningful sentence: / travel to / Jerusalem and Mecca / pilgrims / at least once a year /",
    "options": [
      "Pilgrims travel to Jerusalem and Mecca at least once a year.",
      "At least once a year Jerusalem and Mecca travel to pilgrims.",
      "Jerusalem and Mecca travel to pilgrims at least once a year.",
      "Pilgrims to Jerusalem and Mecca travel at least once a year."
    ],
    "answerIndex": 0,
    "explanation": "This option places the subject first and forms a grammatical sentence."
  },
  {
    "sourceNumber": 18,
    "prompt": "Rearrange the following jumbled parts to make a meaningful sentence: / was the first / black president / of the USA / Barack Obama /",
    "options": [
      "Barack Obama was the first black president of the USA.",
      "The first black president of the USA was the Barack Obama.",
      "Of the USA the first black president was Barack Obama.",
      "Black president of the USA was the first Barack Obama."
    ],
    "answerIndex": 0,
    "explanation": "This is the correctly ordered sentence."
  },
  {
    "sourceNumber": 19,
    "prompt": "Rearrange the following jumbled parts to make a meaningful sentence: / ancient civilization / the Nile valleys were / the cradles of /",
    "options": [
      "The Nile valleys were the cradles of ancient civilization.",
      "The cradles of the Nile valleys were ancient civilization.",
      "Ancient civilization were the cradles of the Nile valleys.",
      "The Nile valleys were ancient civilization of the cradles."
    ],
    "answerIndex": 0,
    "explanation": "This is the grammatically correct sentence."
  },
  {
    "sourceNumber": 20,
    "prompt": "Rearrange the following jumbled parts to make a meaningful sentence: / in 1497 / and / renamed it the New World / Columbus discovered America /",
    "options": [
      "Columbus discovered America and renamed it the New World in 1497.",
      "In 1497 Columbus renamed it the New World and discovered America.",
      "Columbus discovered America in 1497 and renamed it the New World.",
      "Renamed it the New World in 1497 and Columbus discovered America."
    ],
    "answerIndex": 2,
    "explanation": "This option gives a clear grammatical order: Columbus discovered America in 1497 and renamed it the New World."
  },
  {
    "sourceNumber": 21,
    "prompt": "Passage I: Migration Dynamics\nMigration is a complex global phenomenon driven by various historical and modern factors. Historically, the main types of migration include invasion, conquest, colonization, and emigration/migration. Today, individuals move primarily due to the search for political stability and sense of security, rather than purely economic gain. Demographic factors also play a massive role, with an individual's age group being the variable most likely associated with the propensity to migrate. In international law, there is a clear distinction between voluntary migrants and forced refugees: refugees are granted a legal status that affords them certain protections and rights not automatically given to economic migrants.\n\nAccording to the passage, what is the difference between migrants and refugees?",
    "options": [
      "Migrants are legally recognized.",
      "There is no difference whatsoever.",
      "Migrants and immigrants enjoy equal privileges.",
      "Refugees are granted a legal status."
    ],
    "answerIndex": 3,
    "explanation": "The passage says refugees are granted a legal status that provides protections and rights."
  },
  {
    "sourceNumber": 22,
    "prompt": "Passage I: Migration Dynamics\nMigration is a complex global phenomenon driven by various historical and modern factors. Historically, the main types of migration include invasion, conquest, colonization, and emigration/migration. Today, individuals move primarily due to the search for political stability and sense of security, rather than purely economic gain. Demographic factors also play a massive role, with an individual's age group being the variable most likely associated with the propensity to migrate. In international law, there is a clear distinction between voluntary migrants and forced refugees: refugees are granted a legal status that affords them certain protections and rights not automatically given to economic migrants.\n\nBased on Passage I, which one of the following variables is most likely associated with migration?",
    "options": [
      "educational qualification",
      "age group",
      "social class",
      "prevalence of security"
    ],
    "answerIndex": 1,
    "explanation": "The passage identifies age group as the variable most associated with the propensity to migrate."
  },
  {
    "sourceNumber": 23,
    "prompt": "Passage I: Migration Dynamics\nMigration is a complex global phenomenon driven by various historical and modern factors. Historically, the main types of migration include invasion, conquest, colonization, and emigration/migration. Today, individuals move primarily due to the search for political stability and sense of security, rather than purely economic gain. Demographic factors also play a massive role, with an individual's age group being the variable most likely associated with the propensity to migrate. In international law, there is a clear distinction between voluntary migrants and forced refugees: refugees are granted a legal status that affords them certain protections and rights not automatically given to economic migrants.\n\nBased on the context of Passage I, what are the driving forces of internal and external migrations?",
    "options": [
      "the quest for individualism",
      "poverty reduction and religious persecution",
      "political stability and sense of security",
      "gender diversity"
    ],
    "answerIndex": 2,
    "explanation": "The passage says people move primarily in search of political stability and security."
  },
  {
    "sourceNumber": 24,
    "prompt": "Passage I: Migration Dynamics\nMigration is a complex global phenomenon driven by various historical and modern factors. Historically, the main types of migration include invasion, conquest, colonization, and emigration/migration. Today, individuals move primarily due to the search for political stability and sense of security, rather than purely economic gain. Demographic factors also play a massive role, with an individual's age group being the variable most likely associated with the propensity to migrate. In international law, there is a clear distinction between voluntary migrants and forced refugees: refugees are granted a legal status that affords them certain protections and rights not automatically given to economic migrants.\n\nWhat are the main types of migration according to Passage I?",
    "options": [
      "invasion, conquest, colonization and emigration/migration",
      "immigration, repatriation, asylum and refugees",
      "displacement, persecution, resettlement and evacuation",
      "exodus, immigration, conquest and dislocation"
    ],
    "answerIndex": 0,
    "explanation": "The passage lists invasion, conquest, colonization and emigration/migration."
  },
  {
    "sourceNumber": 25,
    "prompt": "Passage II: The Ethiopian Intellectuals\nThe history of Ethiopian intellectuals can be divided into distinct generations. The writer contrasts First World and Third World intellectuals in an attempt to define their societal impacts. A key difference is that Third World intellectuals are known to have assumed political power, taking active roles in government, unlike their First World counterparts who often remain strictly in academia. The writer's reference to Third World intellectuals like Kwame Nkrumah serves as supportive evidence. The writer seems to heavily undermine the role of the second generation of Ethiopian intellectuals, criticizing them for their adoption of socialist ideology and the separation of Eritrea.\n\nAccording to the passage, what is the difference between the First World and Third World intellectuals?",
    "options": [
      "There is no difference between Third World and First World intellectuals.",
      "The responsibility of Third World intellectuals is restricted to political leadership.",
      "The Third World intellectuals are known to have assumed political power.",
      "The Third World intellectuals are more educated than those of the First World."
    ],
    "answerIndex": 2,
    "explanation": "The passage says Third World intellectuals are known to have assumed political power."
  },
  {
    "sourceNumber": 26,
    "prompt": "Passage II: The Ethiopian Intellectuals\nThe history of Ethiopian intellectuals can be divided into distinct generations. The writer contrasts First World and Third World intellectuals in an attempt to define their societal impacts. A key difference is that Third World intellectuals are known to have assumed political power, taking active roles in government, unlike their First World counterparts who often remain strictly in academia. The writer's reference to Third World intellectuals like Kwame Nkrumah serves as supportive evidence. The writer seems to heavily undermine the role of the second generation of Ethiopian intellectuals, criticizing them for their adoption of socialist ideology and the separation of Eritrea.\n\nWhat is the supportive evidence for your answer to question 25?",
    "options": [
      "the example of the post-war Ethiopian intellectuals",
      "the case of the pre-war Ethiopian intellectuals",
      "the writer's sole emphasis on the First World intellectuals",
      "the writer's reference to Third World intellectuals like Kwame Nkrumah"
    ],
    "answerIndex": 3,
    "explanation": "Kwame Nkrumah is cited in the passage as an example supporting the claim."
  },
  {
    "sourceNumber": 27,
    "prompt": "Passage II: The Ethiopian Intellectuals\nThe history of Ethiopian intellectuals can be divided into distinct generations. The writer contrasts First World and Third World intellectuals in an attempt to define their societal impacts. A key difference is that Third World intellectuals are known to have assumed political power, taking active roles in government, unlike their First World counterparts who often remain strictly in academia. The writer's reference to Third World intellectuals like Kwame Nkrumah serves as supportive evidence. The writer seems to heavily undermine the role of the second generation of Ethiopian intellectuals, criticizing them for their adoption of socialist ideology and the separation of Eritrea.\n\nThe writer seems to undermine the role of the second generation of Ethiopian intellectuals. What is the justification for his disapproval?",
    "options": [
      "the intervention of student movement that led monarchy to power",
      "the adoption of socialist ideology and the separation of Eritrea",
      "the overthrow of the oldest monarchy in Africa",
      "the Fascist liquidation of the pre-war progressive intellectuals"
    ],
    "answerIndex": 1,
    "explanation": "The passage says the writer disapproves of the second generation because of socialist ideology and the separation of Eritrea."
  },
  {
    "sourceNumber": 28,
    "prompt": "Statement: Guerrilla warfare was traditionally linked with mountain ranges. Amilcar Cabral asserts that there are no mountains in Guinea-Bissau but heroic fighters. Deduction I: Mountain ranges are more important than guerrilla fighters. Deduction II: Fighting spirit is more decisive than war machine. Deduction III: Victory is solely determined by one's military strategy. Which one of the deductions is logical?",
    "options": [
      "Deductions I and III",
      "Deduction II",
      "Deduction I",
      "Deductions II and III"
    ],
    "answerIndex": 1,
    "explanation": "The intended deduction is that fighting spirit can be more decisive than the presence of mountains or war machinery."
  },
  {
    "sourceNumber": 29,
    "prompt": "Statement: The seventeenth-century writers were not happy with their contemporary period. Assumption I: Perhaps, they were interested in their past. Assumption II: They were probably dreaming of a better future. Assumption III: They were not critical of their own period. Which one of the following options is logical?",
    "options": [
      "Assumptions III and IV",
      "Assumptions I and III",
      "Assumptions I and II",
      "Assumptions I and IV"
    ],
    "answerIndex": 2,
    "explanation": "The intended interpretation is that dissatisfaction with the present may suggest interest in the past or hopes for a better future. Note: the choices refer to Assumption IV although only I–III are listed; the question appears misprinted."
  },
  {
    "sourceNumber": 30,
    "prompt": "Statement: Standard English dictionaries contain much more than the definition of words. Assumption I: Standard English dictionaries are limited to word definition and pronunciation key. Assumption II: Standard English dictionaries contain other entries like pronunciation key and spelling conventions. Assumption III: Standard English dictionaries do not provide etymological explanation or the origin of each word. Based on the statement, which one of the following assumptions is valid?",
    "options": [
      "Assumption I and II",
      "Assumption I and III",
      "Assumption II",
      "Assumption III"
    ],
    "answerIndex": 2,
    "explanation": "The statement that dictionaries contain more than definitions supports Assumption II, which mentions additional entries."
  },
  {
    "sourceNumber": 31,
    "prompt": "Students E, F, G, H, and I are friends. E completed Grade 8 two years ago, when F sat for the Grade 6 national exam. G is currently in Grade 7. H and I are classmates in Grade 9. All the friends are sharing a pizza which has eight slices. After each one has picked a slice, the three slices left are to be given to the most senior on their grade level. Who should get the three extra pieces?",
    "options": [
      "H, I and F",
      "E, H and F",
      "E, H and I",
      "F, G and E"
    ],
    "answerIndex": 2,
    "explanation": "From the stated grades: E is now in Grade 10; H and I are in Grade 9; F is now in Grade 8; G is in Grade 7. The three most senior are E, H and I. The booklet's printed answer key says A, which conflicts with the question's own grade information."
  },
  {
    "sourceNumber": 32,
    "prompt": "Statement: The flowering of art and literature is believed to be the measure of civilization. Conclusion I: Civilization is associated with the development of literary art. Conclusion II: Ancient civilization and modernism are identical. Conclusion III: Mechanical civilization is the measure of civilization as a whole. Based on the statement, which one of the following conclusions is valid?",
    "options": [
      "Conclusions I and II",
      "Conclusion I",
      "Conclusions II and III",
      "Conclusion III"
    ],
    "answerIndex": 1,
    "explanation": "Only Conclusion I follows: the statement connects civilization with the development of art and literature."
  },
  {
    "sourceNumber": 33,
    "prompt": "If the word SYNONYM is coded as TZPOPZN, what could be ANTONYM?",
    "options": [
      "BOUPOZN",
      "BPUQOZN",
      "TZPOPZN",
      "CQUQOAO"
    ],
    "answerIndex": 1,
    "explanation": "The booklet's key gives B (BPUQOZN). The example does not make the coding rule sufficiently clear, so this answer cannot be independently verified from the stated pattern."
  },
  {
    "sourceNumber": 34,
    "prompt": "Statement I: The skin-color variation among the people of the world is attributed to climate and hereditary traits. Statement II: People living in the tropical zones have predominantly a darker skin. Statement III: People living in the polar regions have predominantly a fair skin. What is the relationship among the above statements?",
    "options": [
      "Statement II cause; statement I effect",
      "Statement I cause; statements II and III effects",
      "No relationship exists among the three statements",
      "Statement II effect; statement I cause"
    ],
    "answerIndex": 1,
    "explanation": "Statement I gives the proposed cause (climate and hereditary traits); Statements II and III describe associated effects in tropical and polar regions."
  },
  {
    "sourceNumber": 35,
    "prompt": "BIRD is to AVIAN as DOG is to:",
    "options": [
      "Canine",
      "Feline",
      "Bovine",
      "Equine"
    ],
    "answerIndex": 0,
    "explanation": "Avian relates to birds; canine relates to dogs."
  },
  {
    "sourceNumber": 36,
    "prompt": "An investor puts money into a business venture that yields a 20% return on the initial investment. If the total value of the investment after returns is Birr 512,400, what is the profit generated?",
    "options": [
      "112,480",
      "102,480",
      "92,480",
      "122,480"
    ],
    "answerIndex": 1,
    "explanation": "The booklet's key says B (Birr 102,480), calculated as 20% of Birr 512,400. However, the question says 512,400 is the total after a 20% return on the initial investment. On that wording, initial investment = 512,400 ÷ 1.2 = 427,000, so profit = 85,400. None of the listed choices is correct under the stated wording."
  },
  {
    "sourceNumber": 37,
    "prompt": "Which of the following is the solution set of the equation (10x - 12)/3 = (3x + 68)/3, where x is a real number?",
    "options": [
      "{15/2}",
      "{80/7}",
      "{8/3}",
      "empty set"
    ],
    "answerIndex": 1,
    "explanation": "Multiply both sides by 3: 10x − 12 = 3x + 68. Thus 7x = 80 and x = 80/7."
  },
  {
    "sourceNumber": 38,
    "prompt": "Let f(x) = x^3 - 2x^2 - x + 2. What are the roots of the polynomial f(x) = 0?",
    "options": [
      "-1, 1, 2",
      "1, 2, 3",
      "-2, 1, 1",
      "-1, -2, 2"
    ],
    "answerIndex": 0,
    "explanation": "Factor by grouping: x³ − 2x² − x + 2 = x²(x − 2) − 1(x − 2) = (x² − 1)(x − 2) = (x − 1)(x + 1)(x − 2). Roots: −1, 1 and 2."
  },
  {
    "sourceNumber": 39,
    "prompt": "If the area of a right-angled triangular-shaped garden of leg lengths (2x + 2) meters and (x + 8) meters is equal to 30 m^2, which one of the following is the length of the longest side of the garden in meters?",
    "options": [
      "2√17",
      "√409",
      "√109",
      "2√34"
    ],
    "answerIndex": 3,
    "explanation": "The legs are 2x + 2 and x + 8. Since their area is 30, (1/2)(2x + 2)(x + 8) = 30. This gives (x + 1)(x + 8) = 30, so x² + 9x − 22 = 0 and x = 2 (the positive solution). The legs are 6 m and 10 m. The hypotenuse is √(6² + 10²) = √136 = 2√34 m."
  },
  {
    "sourceNumber": 40,
    "prompt": "For what value of k is the system of linear equations consistent? -x + 7y = 3k 4x - 28y = -12",
    "options": [
      "-2",
      "14",
      "5",
      "1"
    ],
    "answerIndex": 3,
    "explanation": "For the system −x + 7y = 3k and 4x − 28y = −12, the left side of the second equation is −4 times the left side of the first. For consistency, the right side must also be −4 times 3k: −12 = −12k, so k = 1."
  },
  {
    "sourceNumber": 41,
    "prompt": "What is 20% of 23,000?",
    "options": [
      "2,300",
      "4,000",
      "4,600",
      "5,000"
    ],
    "answerIndex": 2,
    "explanation": "20% × 23,000 = 0.20 × 23,000 = 4,600."
  },
  {
    "sourceNumber": 42,
    "prompt": "Evaluate the expression 121 + √(14641 × 3).",
    "options": [
      "121",
      "121√3",
      "121(1 + √3)",
      "144"
    ],
    "answerIndex": 2,
    "explanation": "√(14,641 × 3) = √14,641 × √3 = 121√3. Therefore 121 + 121√3 = 121(1 + √3)."
  },
  {
    "sourceNumber": 43,
    "prompt": "What is the slope of the line described by the equation 8x + y = 5?",
    "options": [
      "-8",
      "3",
      "8",
      "-3"
    ],
    "answerIndex": 0,
    "explanation": "Rearrange 8x + y = 5 as y = −8x + 5. The slope is −8."
  },
  {
    "sourceNumber": 44,
    "prompt": "Quantity A: 50% of 100 Quantity B: 100% of 50 Compare the two quantities.",
    "options": [
      "Quantity A is greater.",
      "Quantity B is greater.",
      "The two quantities are equal.",
      "The relationship cannot be determined."
    ],
    "answerIndex": 2,
    "explanation": "50% of 100 = 50, and 100% of 50 = 50. The quantities are equal."
  },
  {
    "sourceNumber": 45,
    "prompt": "A bag contains 2 red, 3 blue, and 4 green marbles. If one marble is drawn at random, what is the probability that it is blue?",
    "options": [
      "1/9",
      "2/3",
      "1/3",
      "1/4"
    ],
    "answerIndex": 2,
    "explanation": "There are 2 + 3 + 4 = 9 marbles in total. The probability of drawing blue is 3/9 = 1/3."
  },
  {
    "sourceNumber": 46,
    "prompt": "Quantity H: x + 10 Quantity M: 3x For what value of x are the two quantities equal?",
    "options": [
      "x = 3",
      "x = 5",
      "x = 7",
      "x = 0"
    ],
    "answerIndex": 1,
    "explanation": "Set x + 10 = 3x. Then 10 = 2x, so x = 5."
  },
  {
    "sourceNumber": 47,
    "prompt": "Let f(x) = 2x² - x - 1. Which of the following is the solution set for the roots of f(x) = 0?",
    "options": [
      "{1/2, -1}",
      "{-1/2, -1}",
      "{-1/2, 1}",
      "{1, 2}"
    ],
    "answerIndex": 2,
    "explanation": "Solve 2x² − x − 1 = 0 by factoring: (2x + 1)(x − 1) = 0. Thus x = −1/2 or x = 1."
  },
  {
    "sourceNumber": 48,
    "prompt": "What is the value of 4! (four factorial)?",
    "options": [
      "12",
      "24",
      "16",
      "48"
    ],
    "answerIndex": 1,
    "explanation": "4! = 4 × 3 × 2 × 1 = 24."
  },
  {
    "sourceNumber": 49,
    "prompt": "Which one of the following is true about the graph of a polynomial function of degree n?",
    "options": [
      "Its range is the set of all real numbers.",
      "It crosses the x-axis n times.",
      "It has a maximum of n - 1 turning points.",
      "It has the same end behaviors."
    ],
    "answerIndex": 2,
    "explanation": "A polynomial function of degree n has at most n − 1 turning points."
  },
  {
    "sourceNumber": 50,
    "prompt": "Evaluate log₂(8).",
    "options": [
      "2",
      "3",
      "4",
      "8"
    ],
    "answerIndex": 1,
    "explanation": "Since 2³ = 8, log₂(8) = 3."
  },
  {
    "sourceNumber": 51,
    "prompt": "Which of the following pairs are the only prime numbers between 25 and 35?",
    "options": [
      "27 and 29",
      "29 and 31",
      "31 and 33",
      "29 and 33"
    ],
    "answerIndex": 1,
    "explanation": "The prime numbers strictly between 25 and 35 are 29 and 31."
  },
  {
    "sourceNumber": 52,
    "prompt": "What is the 10th term of the arithmetic sequence: 18, 38, 58, 78, ...?",
    "options": [
      "178",
      "188",
      "198",
      "208"
    ],
    "answerIndex": 2,
    "explanation": "The common difference is 20. The 10th term is a₁₀ = 18 + (10 − 1)20 = 198."
  },
  {
    "sourceNumber": 53,
    "prompt": "If the apothem and radius of a regular 7-sided polygon are respectively 8 cm and 2√59 cm, what is the area of the polygon in cm²?",
    "options": [
      "112√43",
      "112√23",
      "16√33",
      "112√33"
    ],
    "answerIndex": 0,
    "explanation": "Using the given apothem 8 cm and radius 2√59 cm, half a side is √(r² − a²) = √(236 − 64) = √172 = 2√43. So each side is 4√43 cm. Perimeter = 7 × 4√43 = 28√43 cm. Area = (1/2) × apothem × perimeter = (1/2) × 8 × 28√43 = 112√43 cm²."
  },
  {
    "sourceNumber": 54,
    "prompt": "What is the cube root of 512?",
    "options": [
      "8",
      "6",
      "12",
      "4"
    ],
    "answerIndex": 0,
    "explanation": "8³ = 512, so the cube root of 512 is 8."
  },
  {
    "sourceNumber": 55,
    "prompt": "Solve the equation 2a - 7 = 0.",
    "options": [
      "a = 7/2",
      "a = 2/7",
      "a = -7/2",
      "0"
    ],
    "answerIndex": 0,
    "explanation": "2a − 7 = 0 gives 2a = 7, so a = 7/2."
  },
  {
    "sourceNumber": 56,
    "prompt": "Evaluate the mathematical expression: 3² + 5 × 2.",
    "options": [
      "28",
      "16",
      "25",
      "19"
    ],
    "answerIndex": 3,
    "explanation": "Apply order of operations: 3² + 5 × 2 = 9 + 10 = 19."
  },
  {
    "sourceNumber": 57,
    "prompt": "What is the median of the following data set: {2, 4, 6, 8, 10}?",
    "options": [
      "4",
      "6",
      "8",
      "5"
    ],
    "answerIndex": 1,
    "explanation": "The data are already in order. The middle (third) value is 6."
  },
  {
    "sourceNumber": 58,
    "prompt": "A car travels a total distance of 550 km in 2 hours. What is its average speed in km/h?",
    "options": [
      "225",
      "300",
      "275",
      "250"
    ],
    "answerIndex": 2,
    "explanation": "Average speed = distance ÷ time = 550 ÷ 2 = 275 km/h."
  },
  {
    "sourceNumber": 59,
    "prompt": "If x, y, and z are positive integers such that y - z > x holds true, which of the following inequalities is equivalent?",
    "options": [
      "y < x + z",
      "y = x + z",
      "y > x + z",
      "z > x + y"
    ],
    "answerIndex": 2,
    "explanation": "Starting with y − z > x, add z to both sides to obtain y > x + z."
  },
  {
    "sourceNumber": 60,
    "prompt": "A property is originally bought for Birr 100,000. If its market value appreciates by 30%, what is its new value?",
    "options": [
      "130,000",
      "120,000",
      "150,000",
      "100,030"
    ],
    "answerIndex": 0,
    "explanation": "30% of 100,000 is 30,000. New value = 100,000 + 30,000 = Birr 130,000."
  }
] as SatPackageQuestion[],
  },
} as const;
