import type { Question } from './schema';

// Independently audited against both supplied PDFs. Null answerIndex marks an
// ambiguous printed item or one with no valid printed option; see its explanation.
// Source section headings/number ranges are inconsistent; sourceNumber follows
// the actual numbered questions 1–88, as directed by the answer guide.
export type English2018PackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const english2018Packages = {
  'english-2018-v1': {
    title: 'Grade 12 English 2018 E.C. · Round 1',
    year: 2018,
    durationMinutes: 120,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "Aster: Do you prefer reading books or watching movies? Bilen: ______",
    "options": [
      "I prefer read books.",
      "I'd rather watching movies.",
      "I prefer reading books to watching movies.",
      "I like better movies than books."
    ],
    "answerIndex": 2,
    "explanation": "“Prefer A to B” is the correct structure: “I prefer reading books to watching movies.” After “prefer,” use a gerund when describing activities. Key point: Prefer + noun/gerund + to + noun/gerund.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 2,
    "prompt": "Teacher: Global warming is the most serious current issue we face today. Student: ______. The climate changes are visible everywhere.",
    "options": [
      "I totally agree with you",
      "I don't think so",
      "That makes no sense",
      "I completely disagree"
    ],
    "answerIndex": 0,
    "explanation": "The student agrees with the teacher. The following sentence gives supporting evidence: climate changes are visible everywhere. Key point: Use “I totally agree with you” to express strong agreement.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 3,
    "prompt": "Friend: I finally got the scholarship to study abroad! You: ______",
    "options": [
      "Oh no, I am so sorry for your grief.",
      "That's wonderful! I am so happy for you!",
      "Why did you do that?",
      "I disagree with your choice."
    ],
    "answerIndex": 1,
    "explanation": "A scholarship is good news, so the appropriate response is to congratulate the friend and share happiness. Key point: “That's wonderful!” expresses congratulations.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 4,
    "prompt": "Sister: My pet dog just passed away last night. Brother: ______",
    "options": [
      "Congratulations!",
      "I prefer cats anyway.",
      "Oh, I am so sorry to hear that. My deepest condolences.",
      "That's a great current issue."
    ],
    "answerIndex": 2,
    "explanation": "The dog has died, so the speaker should express sympathy, not congratulations or disagreement. Key point: “I'm sorry to hear that” is used to express sympathy.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 5,
    "prompt": "John: I believe social media does more harm than good to teenagers. Sara: ______. It helps them connect with peers globally.",
    "options": [
      "I couldn't agree more",
      "I completely disagree",
      "You are absolutely right",
      "No doubt about it"
    ],
    "answerIndex": 1,
    "explanation": "Sara gives a contrasting opinion: she says social media helps people connect, so she disagrees with John's negative view. Key point: “I completely disagree” introduces an opposing opinion.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 6,
    "prompt": "Waiter: Are you ready to order, sir? Customer: ______",
    "options": [
      "Yes, I will have the roasted chicken, please.",
      "Yes, the kitchen is big.",
      "No, I prefer eating out.",
      "I bought this shirt yesterday."
    ],
    "answerIndex": 0,
    "explanation": "The waiter asks whether the customer is ready to order. Option A politely names a meal. Key point: “I will have …, please” is a polite way to order food.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 7,
    "prompt": "Receptionist: Good morning, how can I help you? Guest: ______",
    "options": [
      "I'd like to book a room for two nights.",
      "Yes, you can help me tomorrow.",
      "I don't know your name.",
      "The weather is nice."
    ],
    "answerIndex": 0,
    "explanation": "The receptionist asks how to help the guest. Booking a room is a relevant request. Key point: “I'd like to …” is a polite way to make a request.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 8,
    "prompt": "Stranger: Excuse me, could you tell me where the nearest bank is? You: ______",
    "options": [
      "Yes, I need some money.",
      "Go straight and turn left at the corner.",
      "The bank is closed yesterday.",
      "I agree with you."
    ],
    "answerIndex": 1,
    "explanation": "The stranger asks for directions. Option B gives clear directions to the bank. Key point: Directions commonly use imperatives: “Go straight” and “turn left.”\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 9,
    "prompt": "Manager: Why were you late for the meeting? Employee: ______",
    "options": [
      "Because I prefer meetings in the morning.",
      "I'm sorry, my car broke down on the way.",
      "Yes, the meeting was very productive.",
      "I am happy you asked."
    ],
    "answerIndex": 1,
    "explanation": "The employee explains the reason for being late and apologizes. A car breaking down is a relevant explanation. Key point: “My car broke down” means the car stopped working.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 10,
    "prompt": "Ali: Would you mind opening the window? Beti: ______",
    "options": [
      "Yes, please open it.",
      "No, not at all. I'll open it right away.",
      "I agree with you completely.",
      "Yes, I mind opening the door."
    ],
    "answerIndex": 1,
    "explanation": "“Would you mind…?” is a polite request. “No, not at all” means the person does not object and will do it. Key point: When accepting “Would you mind…?”, say “No, not at all.”\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 11,
    "prompt": "Mother: Don't forget to wash your hands before dinner. Son: ______",
    "options": [
      "I already did, mom.",
      "I don't like dinner.",
      "My hands are not in the kitchen.",
      "I prefer breakfast."
    ],
    "answerIndex": 0,
    "explanation": "The mother gives a reminder. “I already did” confirms that the son has completed the action. Key point: “Already” shows that an action happened before now.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 12,
    "prompt": "Shopkeeper: ______ Customer: I am just browsing, thank you.",
    "options": [
      "Can I help you find something?",
      "Do you want to leave?",
      "Are you buying or not?",
      "What is your name?"
    ],
    "answerIndex": 0,
    "explanation": "“I am just browsing” is a natural response to a shopkeeper offering assistance. Key point: “Can I help you find something?” is a common shop greeting.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 13,
    "prompt": "Patient: Doctor, I have been suffering from a severe headache for two days. Doctor: ______",
    "options": [
      "I prefer headaches to stomachaches.",
      "Take this medicine and get some rest.",
      "You should go to a restaurant.",
      "I completely disagree."
    ],
    "answerIndex": 1,
    "explanation": "The doctor responds to the patient's complaint with advice. The other options are irrelevant or inappropriate. Key point: Choose the response that directly addresses the problem.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 14,
    "prompt": "Passenger: How long does the flight to Nairobi take? Flight Attendant: ______",
    "options": [
      "It takes about two hours.",
      "Nairobi is a beautiful city.",
      "I am flying there too.",
      "The flight is delayed."
    ],
    "answerIndex": 0,
    "explanation": "The passenger asks about the duration of the flight. Option A gives a time estimate. Key point: “How long…?” asks about duration.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 15,
    "prompt": "Interviewer: What do you consider to be your greatest strength? Candidate: ______",
    "options": [
      "I am very bad at teamwork.",
      "I consider myself a very dedicated and hard-working person.",
      "I don't know anything about this job.",
      "My strength is not important."
    ],
    "answerIndex": 1,
    "explanation": "The interviewer asks for a strength. Being dedicated and hard-working is a positive, relevant answer. Key point: In an interview, describe a genuine positive quality.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 16,
    "prompt": "a. Art is a universal expression of human emotion and creativity. b. Furthermore, it connects people across different cultures and eras. c. It takes many forms, such as painting, music, and literature. d. For instance, a simple painting can evoke deep feelings in a viewer.",
    "options": [
      "a c d b",
      "a d c b",
      "c a b d",
      "b c d a"
    ],
    "answerIndex": 0,
    "explanation": "Sentence a introduces the topic of art. Sentence c gives its forms; d gives an example; b adds a broader connecting point with “Furthermore.” Key point: A coherent paragraph usually moves from topic → explanation → example → additional point.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 17,
    "prompt": "a. However, luck and timing also play a significant role. b. Success is generally believed to require immense hard work. c. Ultimately, it is the combination of preparation and opportunity. d. Many highly successful individuals emphasize their early morning routines.",
    "options": [
      "b d a c",
      "b a d c",
      "d b a c"
    ],
    "answerIndex": 0,
    "explanation": "Sentence b introduces hard work. Sentence d gives an example of preparation; a contrasts it with luck and timing; c concludes by combining preparation and opportunity. Key point: “However” signals a contrast, and “Ultimately” introduces a conclusion. Source note: only three options are printed; the D line is an annotation, not a fourth option.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 18,
    "prompt": "a. Next, you must draft your ideas into full paragraphs. b. Finally, proofreading ensures your work is free of errors. c. Writing a good essay involves several key steps. d. First, you should outline your main points clearly.",
    "options": [
      "c d a b",
      "c a d b",
      "d a b c",
      "c d b a"
    ],
    "answerIndex": 0,
    "explanation": "Sentence c introduces the essay-writing process. “First” (d), “Next” (a), and “Finally” (b) establish the correct sequence. Key point: Sequence markers determine the order: first → next → finally.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 19,
    "prompt": "friends / prefer / surrounded / some / people / being / their / by",
    "options": [
      "Some people prefer being surrounded by their friends.",
      "Being surrounded by their friends prefer some people.",
      "Some friends prefer being surrounded by their people.",
      "People prefer being some friends surrounded by their."
    ],
    "answerIndex": 0,
    "explanation": "The correct word order is subject + verb phrase + complement: “Some people prefer being surrounded by their friends.” Key point: “Prefer being” is grammatical; “surrounded by” is the correct passive phrase.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 20,
    "prompt": "summer / away / moved / family / in / his / he / from",
    "options": [
      "In his family he moved away from summer.",
      "He moved away from his family in summer.",
      "From his family in summer he moved away.",
      "He in summer away from his family moved."
    ],
    "answerIndex": 1,
    "explanation": "The sentence follows subject + verb + phrase of movement + time: “He moved away from his family in summer.” Key point: “Move away from” means to leave or live at a distance from someone/place.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 21,
    "prompt": "In a formal or semi-formal letter, the phrase \"Best regards,\" is used as the:",
    "options": [
      "Salutation",
      "Body",
      "Complimentary close",
      "Subject line"
    ],
    "answerIndex": 2,
    "explanation": "“Best regards” appears at the end of a letter before the writer's name. It is the complimentary close. Key point: A salutation is the greeting at the beginning, such as “Dear …”.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 22,
    "prompt": "The address of the person to whom we are writing the letter is known as the:",
    "options": [
      "Sender's address",
      "Receiver's address",
      "Salutation",
      "Reference line"
    ],
    "answerIndex": 1,
    "explanation": "The address of the person receiving the letter is the receiver's address. Key point: The sender's address belongs to the person writing; the receiver's address belongs to the recipient.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 23,
    "prompt": "\"The young man glanced behind him, his heart pounding in his chest as he sprinted into the dark alley, desperately trying to run away from the police.\" This type of writing is most likely:",
    "options": [
      "Descriptive",
      "Argumentative",
      "Narrative",
      "Expository"
    ],
    "answerIndex": 2,
    "explanation": "The sentence presents a character and a sequence of actions in a developing event. This is narrative writing. Key point: Narrative writing tells a story or recounts events.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 24,
    "prompt": "Which one of the following has correct capitalization?",
    "options": [
      "My uncle speaks English, french, and Amharic.",
      "My uncle speaks english, French, and Amharic.",
      "My uncle speaks English, French, and Amharic.",
      "my uncle speaks English, French, and amharic."
    ],
    "answerIndex": 2,
    "explanation": "The first word of the sentence and all language names are capitalized: English, French, and Amharic. Key point: Names of languages and nationalities begin with capital letters.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 25,
    "prompt": "Which sentence is correctly punctuated?",
    "options": [
      "Addis Ababa the capital of Ethiopia is growing fast.",
      "Addis Ababa, the capital of Ethiopia, is growing fast.",
      "Addis Ababa the capital of Ethiopia, is growing fast.",
      "Addis Ababa, the capital of Ethiopia is growing fast."
    ],
    "answerIndex": 1,
    "explanation": "“The capital of Ethiopia” is extra information about Addis Ababa. It must be enclosed by commas. Key point: A nonessential appositive is set off with commas on both sides.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 26,
    "prompt": "Choose the correctly punctuated sentence.",
    "options": [
      "We need to buy: milk, bread and sugar.",
      "We need to buy milk, bread, and sugar.",
      "We need to buy; milk, bread and sugar.",
      "We need to buy milk bread and, sugar."
    ],
    "answerIndex": 1,
    "explanation": "Items in a series are separated by commas: milk, bread, and sugar. Key point: Use commas to separate items in a list.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 27,
    "prompt": "\"She was a tall, blonde girl with careless hair that blew wildly in the wind, and her bright blue eyes sparkled under the afternoon sun.\" What kind of paragraph is this?",
    "options": [
      "Narrative",
      "Descriptive",
      "Argumentative",
      "Expository"
    ],
    "answerIndex": 1,
    "explanation": "The sentence focuses on the girl's appearance, including her hair and eyes. It describes rather than tells a sequence of events. Key point: Descriptive writing creates a picture using details about people, places, or things.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 28,
    "prompt": "\"Teachers should take more responsibility for shaping the moral character of their students, as they spend a majority of their waking hours in the classroom.\" This sentence is most likely taken from an ______ essay.",
    "options": [
      "Argumentative",
      "Descriptive",
      "Narrative",
      "Instructional"
    ],
    "answerIndex": 0,
    "explanation": "The sentence expresses a claim about what teachers should do and gives a reason. This is argumentative writing. Key point: An argumentative essay presents a position and supports it with reasons.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 29,
    "prompt": "In summer, she usually moves away ______ her family to attend a special camp.",
    "options": [
      "from",
      "of",
      "in",
      "at"
    ],
    "answerIndex": 0,
    "explanation": "The correct expression is “move away from someone.” Key point: “Away from” is the fixed prepositional phrase.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 30,
    "prompt": "Extroverts typically prefer being surrounded ______ their friends.",
    "options": [
      "with",
      "by",
      "around",
      "among"
    ],
    "answerIndex": 1,
    "explanation": "The correct expression is “surrounded by.” Key point: Use “by” in the passive construction “be surrounded by.”\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 31,
    "prompt": "The committee ______ seven experienced members.",
    "options": [
      "consists in",
      "consists of",
      "consists with",
      "consists from"
    ],
    "answerIndex": 1,
    "explanation": "“Consist of” means to be made up of. The committee consists of seven members. Key point: Remember the fixed expression: consist of, not consist in/with/from.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 32,
    "prompt": "If she had studied harder, she ______ the exam.",
    "options": [
      "would pass",
      "will pass",
      "would have passed",
      "passed"
    ],
    "answerIndex": 2,
    "explanation": "This is the third conditional: If + past perfect, would have + past participle. The result is “would have passed.” Key point: Third conditional describes an unreal past condition and its imagined past result.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 33,
    "prompt": "If you mix red and yellow, you ______ orange. (Zero Conditional)",
    "options": [
      "will get",
      "would get",
      "get",
      "got"
    ],
    "answerIndex": 2,
    "explanation": "A zero conditional states a general fact: present simple in both clauses. Red and yellow make orange. Key point: Zero conditional: If + present simple, present simple.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 34,
    "prompt": "If it rains tomorrow, we ______ the picnic.",
    "options": [
      "would cancel",
      "will cancel",
      "canceled",
      "cancel"
    ],
    "answerIndex": 1,
    "explanation": "This is the first conditional for a real possible future situation: If it rains, we will cancel the picnic. Key point: First conditional: If + present simple, will + base verb.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 35,
    "prompt": "\"Do you clean your room?\" my mother asked. My mother asked me if I ______ my room.",
    "options": [
      "clean",
      "cleaned",
      "was cleaning",
      "had cleaned"
    ],
    "answerIndex": 1,
    "explanation": "In reported speech, present simple “do you clean” normally changes to past simple “cleaned” after a past reporting verb. Key point: Reported yes/no questions use “if” or “whether” and statement word order.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 36,
    "prompt": "\"I will call you later,\" he said. He said that he ______ call me later.",
    "options": [
      "will",
      "would",
      "can",
      "shall"
    ],
    "answerIndex": 1,
    "explanation": "“Will” commonly changes to “would” in reported speech after a past reporting verb: “He said that he would call.” Key point: Reported speech backshift: will → would.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 37,
    "prompt": "I am so short. I wish I ______ taller.",
    "options": [
      "am",
      "was",
      "were",
      "had been"
    ],
    "answerIndex": 2,
    "explanation": "“Wish” about an unreal present situation takes a past form. “Were” is the standard subjunctive form: “I wish I were taller.” Key point: Wish + past simple expresses a desire for the present to be different.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 38,
    "prompt": "The manager decided to delay ______ the new software until next month.",
    "options": [
      "launch",
      "launching",
      "to launch",
      "launched"
    ],
    "answerIndex": 1,
    "explanation": "“Delay” is followed by a gerund: “delay launching.” Key point: Delay + verb-ing: delay doing something.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 39,
    "prompt": "Despite the challenges, she really wants ______ her degree this year.",
    "options": [
      "finish",
      "finishing",
      "to finish",
      "finished"
    ],
    "answerIndex": 2,
    "explanation": "“Want” is followed by a to-infinitive: “wants to finish.” Key point: Want + to + base verb.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 40,
    "prompt": "The manager, along with his assistants, ______ attending the conference right now.",
    "options": [
      "is",
      "are",
      "were",
      "have been"
    ],
    "answerIndex": 0,
    "explanation": "The main subject is singular “The manager.” The phrase “along with his assistants” does not change the subject, so use “is.” Key point: The verb agrees with the main subject, not with a phrase introduced by “along with.”\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 41,
    "prompt": "We need to buy more fruits, ______ some vegetables for the salad.",
    "options": [
      "as well as",
      "also",
      "in addition",
      "beside"
    ],
    "answerIndex": 0,
    "explanation": "“As well as” correctly adds vegetables to the list of things to buy: “fruits, as well as some vegetables.” Key point: “As well as” means “in addition to.”\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 42,
    "prompt": "Due to the economic crisis, the company had to lay ______ fifty workers.",
    "options": [
      "out",
      "down",
      "off",
      "over"
    ],
    "answerIndex": 2,
    "explanation": "“Lay off” means to dismiss employees because a company has less work or money. Key point: Phrasal verb: lay off workers = make workers redundant.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 43,
    "prompt": "Neither the students nor the teacher ______ aware of the sudden schedule change.",
    "options": [
      "was",
      "were",
      "are",
      "have been"
    ],
    "answerIndex": 0,
    "explanation": "With “neither … nor,” the verb commonly agrees with the nearer subject. The nearer subject is singular “the teacher,” so use “was.” Key point: Neither the students nor the teacher was aware.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 44,
    "prompt": "By the time the police arrived, the thief ______ away.",
    "options": [
      "ran",
      "runs",
      "has run",
      "had run"
    ],
    "answerIndex": 3,
    "explanation": "The thief left before the police arrived. The earlier past action takes past perfect: “had run away.” Key point: Past perfect shows which of two past actions happened first.\nSource key trail: answer guide=D; audited answer=D."
  },
  {
    "sourceNumber": 45,
    "prompt": "The book ______ I borrowed from the library is very interesting.",
    "options": [
      "who",
      "whom",
      "whose",
      "which"
    ],
    "answerIndex": 3,
    "explanation": "“Book” is a thing, so the relative pronoun is “which.” Key point: Use who/whom for people and which for things.\nSource key trail: answer guide=D; audited answer=D."
  },
  {
    "sourceNumber": 46,
    "prompt": "I am looking forward ______ you soon.",
    "options": [
      "to see",
      "seeing",
      "to seeing",
      "see"
    ],
    "answerIndex": 2,
    "explanation": "The expression is “look forward to.” Here “to” is a preposition, so it is followed by the gerund “seeing.” Key point: Look forward to + noun/verb-ing.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 47,
    "prompt": "They are used to ______ up early in the morning.",
    "options": [
      "wake",
      "waking",
      "woke",
      "waken"
    ],
    "answerIndex": 1,
    "explanation": "“Be used to” means be accustomed to, and “to” is a preposition. Therefore use “waking.” Key point: Be used to + noun/gerund. Do not confuse it with “used to + base verb.”\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 48,
    "prompt": "______ he was tired, he finished his assignment.",
    "options": [
      "Because",
      "Although",
      "However",
      "Since"
    ],
    "answerIndex": 1,
    "explanation": "The sentence contrasts being tired with finishing the assignment. “Although” introduces this contrast. Key point: Although + subject + verb; however is an adverb and needs different punctuation.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 49,
    "prompt": "I would rather you ______ home now; it is getting dark.",
    "options": [
      "go",
      "went",
      "going",
      "gone"
    ],
    "answerIndex": 1,
    "explanation": "“Would rather + subject” is followed by a past simple verb when expressing a preference about what someone else does now: “I would rather you went.” Key point: Would rather you + past simple.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 50,
    "prompt": "Selam is ______ intelligent that she easily solved the puzzle.",
    "options": [
      "such",
      "too",
      "so",
      "very"
    ],
    "answerIndex": 2,
    "explanation": "The structure is “so + adjective + that”: “so intelligent that she solved the puzzle.” Key point: So + adjective/adverb + that + result.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 51,
    "prompt": "He asked me where ______ going.",
    "options": [
      "was I",
      "I was",
      "am I",
      "I am"
    ],
    "answerIndex": 1,
    "explanation": "Reported questions use statement word order: subject before verb. Thus: “where I was going.” Key point: Direct: “Where are you going?” Reported: “He asked where I was going.”\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 52,
    "prompt": "The house ______ last year by a famous architect.",
    "options": [
      "builds",
      "built",
      "was built",
      "has built"
    ],
    "answerIndex": 2,
    "explanation": "The house receives the action, and the action happened last year. Use the past simple passive: “was built.” Key point: Passive voice: be + past participle.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 53,
    "prompt": "You had better ______ an umbrella. It looks like it will rain.",
    "options": [
      "take",
      "to take",
      "taking",
      "took"
    ],
    "answerIndex": 0,
    "explanation": "“Had better” is followed by the base form of the verb: “take.” Key point: Had better + base verb, without “to.”\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 54,
    "prompt": "Scarcely had she finished the exam ______ the bell rang.",
    "options": [
      "than",
      "when",
      "then",
      "while"
    ],
    "answerIndex": 1,
    "explanation": "The fixed structure is “Scarcely had … when …”. Key point: Scarcely … when; no sooner … than.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 55,
    "prompt": "She has been living in Addis Ababa ______ 2015.",
    "options": [
      "for",
      "since",
      "in",
      "from"
    ],
    "answerIndex": 1,
    "explanation": "“2015” is a starting point in time, so use “since.” Key point: Since + starting point; for + period of time.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 56,
    "prompt": "I didn't mean to offend you; I just wanted to point ______ the error.",
    "options": [
      "in",
      "up",
      "out",
      "on"
    ],
    "answerIndex": 2,
    "explanation": "“Point out” means to draw attention to or identify something, such as an error. Key point: Phrasal verb: point out = indicate/show.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 57,
    "prompt": "Could you please turn ______ the lights before leaving the room?",
    "options": [
      "off",
      "out",
      "down",
      "up"
    ],
    "answerIndex": 0,
    "explanation": "“Turn off” means to switch off a light or electrical device. Key point: Turn off = stop a device/light operating.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 58,
    "prompt": "The teacher made the students ______ the exercise again.",
    "options": [
      "to do",
      "doing",
      "do",
      "did"
    ],
    "answerIndex": 2,
    "explanation": "“Make” in the causative structure is followed by an object and the base verb: “made the students do.” Key point: Make + object + base verb (without “to”).\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 59,
    "prompt": "If he ______ the truth, I wouldn't be angry now. (Mixed conditional context)",
    "options": [
      "tells",
      "told",
      "has told",
      "had told"
    ],
    "answerIndex": 3,
    "explanation": "The past perfect condition “had told” describes an unreal past cause, while “wouldn't be” describes a present result. This is a mixed conditional. Key point: Mixed conditional: If + past perfect, would + base verb (present result).\nSource key trail: answer guide=D; audited answer=D."
  },
  {
    "sourceNumber": 60,
    "prompt": "\"You will not receive your pension unless you give a written notice prior to your retirement.\"",
    "options": [
      "A written notice is mandatory before retiring in order to get your pension.",
      "You can get your pension without a written notice if you retire early.",
      "You must give written notice after retiring to receive your pension.",
      "Written notice is optional for receiving your pension."
    ],
    "answerIndex": 0,
    "explanation": "“Unless” means “if … not.” The sentence says a written notice is necessary before retirement to receive the pension. Key point: Unless you give notice = if you do not give notice.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 61,
    "prompt": "\"When I was younger, I should not have taken my education for granted.\" (Regression/Regret)",
    "options": [
      "I am proud of how I handled my education when I was young.",
      "I regret that I did not value my education properly in my youth.",
      "My education was granted to me when I was young.",
      "I did not have any education when I was younger."
    ],
    "answerIndex": 1,
    "explanation": "“Should not have taken … for granted” expresses regret about not valuing education in the past. Key point: Should have + past participle is used to criticize or regret a past action/inaction.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 62,
    "prompt": "\"You will not get time off work unless you present a valid doctor's note.\"",
    "options": [
      "A doctor's note guarantees you will be fired from work.",
      "You can take time off without seeing a doctor.",
      "Presenting a doctor's note is a necessary condition for getting time off.",
      "Doctors are not allowed to give notes for time off work."
    ],
    "answerIndex": 2,
    "explanation": "“Unless you present a valid doctor's note” means you cannot get time off without that note. It is a necessary condition. Key point: Unless = if not; identify the condition that must be met.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 63,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. What is the central theme of Passage 1?",
    "options": [
      "The benefits of social media on relationships.",
      "The physical health challenges of the modern world.",
      "The importance of recognizing and addressing mental health.",
      "How to become a professional therapist."
    ],
    "answerIndex": 2,
    "explanation": "The passage focuses on why mental health matters, why it may be neglected, and how it can be addressed. Key point: For a central-theme question, choose the option that covers the whole passage, not just one detail.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 64,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. According to paragraph 1, why do many individuals hide their mental health struggles?",
    "options": [
      "They enjoy suffering in silence.",
      "They believe physical health is less important.",
      "They fear the societal stigma and being seen as weak.",
      "They cannot afford medical treatment."
    ],
    "answerIndex": 2,
    "explanation": "Paragraph 1 says people may hide their struggles because society treats acknowledging emotional or psychological pain as a sign of weakness. Key point: The answer is directly stated in paragraph 1: societal stigma and fear of being seen as weak.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 65,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. In paragraph 2, the word aggravate most likely means:",
    "options": [
      "To improve or heal.",
      "To make a problem worse or more severe.",
      "To completely ignore.",
      "To diagnose quickly."
    ],
    "answerIndex": 1,
    "explanation": "“Aggravate” means to make an existing problem worse or more severe. Key point: Context clue: the factors aggravate mental health conditions.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 66,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. In paragraph 2, the pronoun \"they\" refers to:",
    "options": [
      "Social media platforms.",
      "Individuals.",
      "These issues (factors affecting mental health).",
      "Childhood traumas."
    ],
    "answerIndex": 2,
    "explanation": "In “When these issues are left unaddressed, they can escalate…,” “they” refers to the issues/factors affecting mental health. Key point: A pronoun normally refers back to a nearby noun or noun phrase that agrees in meaning and number.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 67,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. According to the passage, what effect does excessive social media use have on individuals?",
    "options": [
      "It builds strong emotional resilience.",
      "It leads to feelings of isolation and inadequacy.",
      "It helps cure clinical depression.",
      "It replaces the need for professional therapy."
    ],
    "answerIndex": 1,
    "explanation": "The passage says excessive social media use can lead to feelings of inadequacy and isolation. Key point: Find the matching idea in paragraph 2; the other options reverse or contradict the passage.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 68,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. What can be inferred from the passage about the relationship between physical and mental health?",
    "options": [
      "Physical health is much easier to diagnose and treat than mental health.",
      "Mental health is dependent solely on physical exercises.",
      "Physical health is entirely unrelated to emotional well-being.",
      "Mental health is more important than physical health."
    ],
    "answerIndex": 0,
    "explanation": "The passage directly contrasts physical health issues, which are easier to identify and treat, with mental health struggles, which often remain hidden. Key point: Choose the inference supported by the comparison in paragraph 1.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 69,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. According to paragraph 3, what is suggested when self-care methods are not enough?",
    "options": [
      "To sleep more often.",
      "To quit one's job to avoid stress.",
      "To seek professional support from therapists.",
      "To delete all social media accounts immediately."
    ],
    "answerIndex": 2,
    "explanation": "Paragraph 3 says that when self-care is not enough, people should seek professional support, such as therapists or counselors. Key point: Use the passage's stated recommendation rather than an unsupported suggestion.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 70,
    "prompt": "Passage 1: The Importance of Mental Health (1) Mental health is a crucial component of overall well-being, yet it is frequently neglected in modern society. While physical health issues are easily identified and treated, mental health struggles often remain hidden due to societal stigma. Many individuals suffer in silence, believing that acknowledging their emotional or psychological pain is a sign of weakness. However, mental health is just as important as physical health, and neglecting it can severely impact a person's quality of life, relationships, and professional success. (2) Various factors can negatively affect one's psychological well-being. Chronic stress from work, unresolved childhood trauma, and unhealthy relationships are known to aggravate underlying mental health conditions. Furthermore, in today's fast-paced digital world, excessive use of social media often leads to feelings of inadequacy and isolation. When these issues are left unaddressed, they can escalate into severe anxiety disorders or clinical depression, making everyday tasks feel insurmountable. (3) Addressing mental health requires a proactive approach. Regular exercise, a balanced diet, and sufficient sleep form a strong foundation for emotional resilience. Additionally, engaging in mindfulness practices such as meditation can help manage stress. However, self-care is sometimes not enough. When individuals feel overwhelmed, it is vital to seek professional support. Ultimately, consulting therapists or counselors is the most effective way to navigate deep-rooted psychological challenges and achieve long-term mental stability. Which of the following is NOT mentioned as a foundational practice for emotional resilience?",
    "options": [
      "Regular exercise",
      "Sufficient sleep",
      "Taking strong medication",
      "A balanced diet"
    ],
    "answerIndex": 2,
    "explanation": "Exercise, a balanced diet, and sufficient sleep are named as foundations for emotional resilience. Strong medication is not listed there. Key point: “NOT mentioned” questions require the option absent from the passage. Source layout note: Passage 2 begins after option D on the printed page; it is not part of option D and is used for Q71–74.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 71,
    "prompt": "Passage 2: The Value of Soft Skills (1) In the modern workforce, the criteria for hiring have shifted significantly. Traditionally, employers placed a heavy emphasis on \"hard skills\"—the specific, teachable abilities and technical knowledge required to perform a job. For example, programming, accounting, and fluency in a foreign language are considered hard skills. While these abilities remain essential, extensive researches show that they are no longer sufficient on their own to guarantee career success in today's highly collaborative work environments. (2) Enter \"soft skills,\" which refer to interpersonal attributes, communication abilities, and personality traits that dictate how individuals interact with others. Soft skills include emotional intelligence, teamwork, adaptability, and problem-solving. Unlike hard skills, which are specific to a particular profession, soft skills are highly transferable across different industries. A software engineer, for instance, needs the hard skill of coding, but it is their soft skills that allow them to effectively communicate their progress to their team and adapt to sudden changes in a project. (3) When comparing the two, many human resource experts argue that soft skills are actually more valuable for long-term growth in the current corporate world. An employee lacking a specific technical skill can easily be trained or sent to a workshop. However, it is much more difficult to teach an arrogant employee how to be empathetic or how to collaborate effectively. As artificial intelligence continues to automate routine tasks, the human-centric soft skills will increasingly separate great employees from average ones. What is the main purpose of Passage 2?",
    "options": [
      "To explain why hard skills are completely obsolete.",
      "To compare hard skills and soft skills, highlighting the growing importance of soft skills.",
      "To teach readers how to write a computer program.",
      "To argue that artificial intelligence will replace all human workers."
    ],
    "answerIndex": 1,
    "explanation": "Passage 2 explains hard skills and soft skills, compares them, and emphasizes the increasing value of soft skills in modern work. Key point: The main purpose is the overall message, not an extreme claim such as hard skills being obsolete. Source layout note: the printed prompt repeats Passage 1, but the question and supplied explanation refer to Passage 2; Passage 2 is printed after Q70 and is restored here from the source.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 72,
    "prompt": "Passage 2: The Value of Soft Skills (1) In the modern workforce, the criteria for hiring have shifted significantly. Traditionally, employers placed a heavy emphasis on \"hard skills\"—the specific, teachable abilities and technical knowledge required to perform a job. For example, programming, accounting, and fluency in a foreign language are considered hard skills. While these abilities remain essential, extensive researches show that they are no longer sufficient on their own to guarantee career success in today's highly collaborative work environments. (2) Enter \"soft skills,\" which refer to interpersonal attributes, communication abilities, and personality traits that dictate how individuals interact with others. Soft skills include emotional intelligence, teamwork, adaptability, and problem-solving. Unlike hard skills, which are specific to a particular profession, soft skills are highly transferable across different industries. A software engineer, for instance, needs the hard skill of coding, but it is their soft skills that allow them to effectively communicate their progress to their team and adapt to sudden changes in a project. (3) When comparing the two, many human resource experts argue that soft skills are actually more valuable for long-term growth in the current corporate world. An employee lacking a specific technical skill can easily be trained or sent to a workshop. However, it is much more difficult to teach an arrogant employee how to be empathetic or how to collaborate effectively. As artificial intelligence continues to automate routine tasks, the human-centric soft skills will increasingly separate great employees from average ones. Which of the following is an example of a hard skill according to the passage?",
    "options": [
      "Teamwork",
      "Emotional intelligence",
      "Accounting",
      "Adaptability"
    ],
    "answerIndex": 2,
    "explanation": "Accounting is specifically listed as an example of a hard skill. Teamwork, emotional intelligence, and adaptability are soft skills. Key point: Hard skills are teachable technical abilities or job-specific knowledge. Source layout note: the printed prompt repeats Passage 1, but the question and supplied explanation refer to Passage 2; Passage 2 is printed after Q70 and is restored here from the source.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 73,
    "prompt": "Passage 2: The Value of Soft Skills (1) In the modern workforce, the criteria for hiring have shifted significantly. Traditionally, employers placed a heavy emphasis on \"hard skills\"—the specific, teachable abilities and technical knowledge required to perform a job. For example, programming, accounting, and fluency in a foreign language are considered hard skills. While these abilities remain essential, extensive researches show that they are no longer sufficient on their own to guarantee career success in today's highly collaborative work environments. (2) Enter \"soft skills,\" which refer to interpersonal attributes, communication abilities, and personality traits that dictate how individuals interact with others. Soft skills include emotional intelligence, teamwork, adaptability, and problem-solving. Unlike hard skills, which are specific to a particular profession, soft skills are highly transferable across different industries. A software engineer, for instance, needs the hard skill of coding, but it is their soft skills that allow them to effectively communicate their progress to their team and adapt to sudden changes in a project. (3) When comparing the two, many human resource experts argue that soft skills are actually more valuable for long-term growth in the current corporate world. An employee lacking a specific technical skill can easily be trained or sent to a workshop. However, it is much more difficult to teach an arrogant employee how to be empathetic or how to collaborate effectively. As artificial intelligence continues to automate routine tasks, the human-centric soft skills will increasingly separate great employees from average ones. In paragraph 2, the pronoun \"it\" refers to:",
    "options": [
      "The hard skill of coding.",
      "A software engineer.",
      "Their soft skills.",
      "A particular profession."
    ],
    "answerIndex": null,
    "explanation": "Source audit: In “it is their soft skills that allow them…,” “it” is a dummy (expletive) pronoun in the cleft construction and has no referent. The relative pronoun “that” refers to “their soft skills,” so none of A–D is a valid answer to the question as printed. The supplied guide’s key C is therefore not grammatically valid; answerIndex is null. Source layout note: the printed prompt repeats Passage 1, but the question and supplied explanation refer to Passage 2; Passage 2 is printed after Q70 and is restored here from the source.\nSource key trail: answer guide=C; audited answer=none."
  },
  {
    "sourceNumber": 74,
    "prompt": "Passage 2: The Value of Soft Skills (1) In the modern workforce, the criteria for hiring have shifted significantly. Traditionally, employers placed a heavy emphasis on \"hard skills\"—the specific, teachable abilities and technical knowledge required to perform a job. For example, programming, accounting, and fluency in a foreign language are considered hard skills. While these abilities remain essential, extensive researches show that they are no longer sufficient on their own to guarantee career success in today's highly collaborative work environments. (2) Enter \"soft skills,\" which refer to interpersonal attributes, communication abilities, and personality traits that dictate how individuals interact with others. Soft skills include emotional intelligence, teamwork, adaptability, and problem-solving. Unlike hard skills, which are specific to a particular profession, soft skills are highly transferable across different industries. A software engineer, for instance, needs the hard skill of coding, but it is their soft skills that allow them to effectively communicate their progress to their team and adapt to sudden changes in a project. (3) When comparing the two, many human resource experts argue that soft skills are actually more valuable for long-term growth in the current corporate world. An employee lacking a specific technical skill can easily be trained or sent to a workshop. However, it is much more difficult to teach an arrogant employee how to be empathetic or how to collaborate effectively. As artificial intelligence continues to automate routine tasks, the human-centric soft skills will increasingly separate great employees from average ones. Why do human resource experts consider soft skills more valuable for long-term growth?",
    "options": [
      "Soft skills are much cheaper to learn than hard skills.",
      "Soft skills are harder to teach to an employee than technical skills.",
      "Artificial intelligence possesses high soft skills.",
      "Hard skills cannot be transferred to different industries."
    ],
    "answerIndex": 1,
    "explanation": "The passage says technical skills can be trained more easily, while empathy and collaboration are harder to teach. Key point: The reason is the greater difficulty of developing soft skills in an employee. Source layout note: the printed prompt repeats Passage 1, but the question and supplied explanation refer to Passage 2; Passage 2 is printed after Q70 and is restored here from the source.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 75,
    "prompt": "Because of the sharp drop in sales, the factory had to ______ a large number of employees.",
    "options": [
      "lay off",
      "put off",
      "take over",
      "bring up"
    ],
    "answerIndex": 0,
    "explanation": "“Lay off” means to dismiss employees, which fits a factory responding to falling sales. Key point: Lay off = dismiss from employment; put off = postpone.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 76,
    "prompt": "The new diet plan mostly ______ of fresh vegetables, lean proteins, and whole grains.",
    "options": [
      "consists",
      "contains",
      "involves",
      "comprises"
    ],
    "answerIndex": 0,
    "explanation": "The tested expression is “consists of.” The sentence should read: “The new diet plan mostly consists of…” Key point: Consist of is the standard construction for listing components.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 77,
    "prompt": "The university offers scholarships for mathematics ______ physics students.",
    "options": [
      "as well as",
      "also",
      "in addition",
      "beside"
    ],
    "answerIndex": 0,
    "explanation": "“As well as” joins the two groups of students: mathematics as well as physics students. Key point: Use “as well as” to add a second item or group.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 78,
    "prompt": "The committee decided to ______ her for the prestigious award because of her excellent performance.",
    "options": [
      "terminate",
      "nominate",
      "procrastinate",
      "aggravate"
    ],
    "answerIndex": 1,
    "explanation": "To nominate someone for an award means to formally suggest that person as a candidate. Key point: Nominate = propose someone for a position, prize, or award.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 79,
    "prompt": "Instead of starting his assignment, he continued to ______ until the night before the deadline.",
    "options": [
      "procrastinate",
      "fascinate",
      "accelerate",
      "nominate"
    ],
    "answerIndex": 0,
    "explanation": "To procrastinate means to delay doing something, especially when it should be done. Key point: Procrastinate = put off a task.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 80,
    "prompt": "The view from the top of the mountain at sunrise was absolutely ______.",
    "options": [
      "boring",
      "spectacular",
      "substantive",
      "terrible"
    ],
    "answerIndex": 1,
    "explanation": "A mountain view at sunrise is described positively as “spectacular,” meaning very impressive or beautiful. Key point: Choose the adjective that fits the positive context.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 81,
    "prompt": "The lawyer presented ______ evidence that completely changed the outcome of the trial.",
    "options": [
      "trivial",
      "substantive",
      "weak",
      "irrelevant"
    ],
    "answerIndex": 1,
    "explanation": "“Substantive evidence” means meaningful, substantial, or important evidence that can affect a decision. Key point: Trivial means unimportant; irrelevant means not connected to the matter.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 82,
    "prompt": "The old building was demolished to make way for a new shopping mall.",
    "options": [
      "repaired",
      "constructed",
      "pulled down",
      "painted"
    ],
    "answerIndex": 2,
    "explanation": "“Demolished” means knocked down or destroyed. “Pulled down” has the same meaning. Key point: Demolish = pull down a building.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 83,
    "prompt": "You should look into the matter before making a final decision.",
    "options": [
      "investigate",
      "ignore",
      "forget",
      "hide"
    ],
    "answerIndex": 0,
    "explanation": "“Look into” means to investigate or examine something carefully. Key point: Look into a matter = investigate it.\nSource key trail: answer guide=A; audited answer=A."
  },
  {
    "sourceNumber": 84,
    "prompt": "Her continuous complaints began to annoy everyone in the office.",
    "options": [
      "please",
      "irritate",
      "entertain",
      "assist"
    ],
    "answerIndex": 1,
    "explanation": "“Annoy” means to irritate or bother someone. Key point: Annoy = irritate.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 85,
    "prompt": "The disease is highly contagious, so the patient must be isolated.",
    "options": [
      "curable",
      "harmless",
      "infectious",
      "rare"
    ],
    "answerIndex": 2,
    "explanation": "“Contagious” means capable of spreading from one person to another; “infectious” is the closest synonym. Key point: Contagious = infectious/spreadable.\nSource key trail: answer guide=C; audited answer=C."
  },
  {
    "sourceNumber": 86,
    "prompt": "The students were asked to hand in their exam papers when the bell rang.",
    "options": [
      "distribute",
      "submit",
      "tear up",
      "hide"
    ],
    "answerIndex": 1,
    "explanation": "“Hand in” means to submit or give something to the person in charge. Key point: Hand in an assignment = submit an assignment.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 87,
    "prompt": "The government is trying to eradicate poverty in rural areas.",
    "options": [
      "increase",
      "eliminate",
      "support",
      "ignore"
    ],
    "answerIndex": 1,
    "explanation": "“Eradicate” means to remove or eliminate something completely. Key point: Eradicate poverty = eliminate poverty.\nSource key trail: answer guide=B; audited answer=B."
  },
  {
    "sourceNumber": 88,
    "prompt": "It is vital that you bring your identification card to the exam hall.",
    "options": [
      "optional",
      "unnecessary",
      "crucial",
      "rare"
    ],
    "answerIndex": 2,
    "explanation": "“Vital” means essential or extremely important. “Crucial” has the same meaning. Key point: Vital = crucial = necessary/very important.\nSource key trail: answer guide=C; audited answer=C."
  }
] as English2018PackageQuestion[],
  },
} as const;
