import type { Question } from './schema';

export type BiologyPackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const biology2017Packages = {
  'biology-2017-v1': {
    title: 'Biology UEE 2017 · Multiple-Choice Paper',
    year: 2017,
    durationMinutes: 0,
    questions: [
      {
          "sourceNumber": 1,
          "prompt": "Which one of the following Ethiopian biological research institutes is known for housing a major gene bank in Africa?",
          "options": [
            "Addis Ababa University Biology Department",
            "Institute of Biodiversity Conservation",
            "Aklilu Lemma Institute of Pathobiology",
            "Armauer Hansen Research Institute"
          ],
          "answerIndex": 1,
          "explanation": "The Institute of Biodiversity Conservation (IBC) runs Ethiopia's national gene bank, one of the major gene banks in Africa."
        },
        {
          "sourceNumber": 2,
          "prompt": "A grade 12 student marked two dots close to each other using a pen on a piece of paper and observed them under a microscope. The two dots appeared well separated under the microscope. This was due to",
          "options": [
            "resolution",
            "magnification.",
            "staining",
            "mounting."
          ],
          "answerIndex": 0,
          "explanation": "Resolution (resolving power) is the ability to show two close points as separate. Magnification only makes the image bigger."
        },
        {
          "sourceNumber": 3,
          "prompt": "From the following alternatives select the common features that are found both in animal and plant cells.",
          "options": [
            "Cell membrane, nucleus, cytoplasm, lysosome and Golgi apparatus",
            "Cell membrane, nucleus, cytoplasm, mitochondria and endoplasmic reticulum",
            "Cell membrane, nucleus, cytoplasm, chloroplast and Golgi apparatus",
            "Cell membrane, nucleus, cytoplasm, large vacuole and Golgi apparatus"
          ],
          "answerIndex": 1,
          "explanation": "Animal and plant cells both have a cell membrane, nucleus, cytoplasm, mitochondria and endoplasmic reticulum. Chloroplasts and large central vacuoles are typical of plant cells, and lysosomes are characteristic of animal cells."
        },
        {
          "sourceNumber": 4,
          "prompt": "A biology teacher grouped his students in to two groups and ordered group I to place a slice of potato in hypertonic solution and group II in hypotonic solution. What will happen to the potato slice in group I and group II? For group I, the potato slice will be",
          "options": [
            "turgid while for group II it will be flaccid.",
            "haemolyzed while for group II it will be flaccid.",
            "flaccid while for group II it will be turgid.",
            "turgid while for group II there will be no change."
          ],
          "answerIndex": 2,
          "explanation": "In a hypertonic solution water leaves the cells by osmosis, so the potato slice becomes flaccid. In a hypotonic solution water enters, so the slice becomes turgid."
        },
        {
          "sourceNumber": 5,
          "prompt": "A man eats only vegetables, beans, banana and orange for one week continuously in his lunch and dinner. For this man, what nutrients are most likely missed in his meal to be a balanced diet?",
          "options": [
            "Carbohydrates",
            "Lipids",
            "Proteins",
            "Minerals"
          ],
          "answerIndex": 1,
          "explanation": "Vegetables, beans, banana and orange supply carbohydrates, some protein, vitamins and minerals, but almost no fat. Lipids are the nutrient most likely missing."
        },
        {
          "sourceNumber": 6,
          "prompt": "Which of the following is correct about the process of digestion or absorption of food in the small intestine?",
          "options": [
            "Proteins are converted into amino acids by the action of hydrochloric acid and amylase.",
            "Bile emulsifies fats to increase the surface area to make it easier for lipase.",
            "Water is reabsorbed into the small intestine and metabolic wastes are excreted.",
            "Glucose and non-hydrolyzed starch molecules are absorbed through the lacteal."
          ],
          "answerIndex": 1,
          "explanation": "Bile (from the liver) emulsifies fats into small droplets, increasing the surface area for lipase to digest them."
        },
        {
          "sourceNumber": 7,
          "prompt": "In an experiment, students wanted to prove that enzymatic digestion begins in the mouth using certain chewed food coated with their own saliva. In order to get a positive result for their experiment, what type of food sample and testing solution should the students use?",
          "options": [
            "Potato and iodine solution",
            "Meat and Benedict's solution",
            "Fish and sodium hydroxide solution",
            "Bread and copper sulphate solution"
          ],
          "answerIndex": 0,
          "explanation": "Saliva contains amylase, which digests starch. Potato is rich in starch, and iodine turns starch blue-black, so loss of the blue-black colour shows starch digestion has begun in the mouth."
        },
        {
          "sourceNumber": 8,
          "prompt": "Compared to the inhaled air what are the percentage of nitrogen, oxygen and carbon dioxide gases in exhaled air, respectively?",
          "options": [
            "80%, 16% and 4%",
            "80%, 4% and 16%",
            "16%, 4% and 80%",
            "4%, 16% and 80%"
          ],
          "answerIndex": 0,
          "explanation": "Exhaled air still has about 80% nitrogen (it isn't used), about 16% oxygen (down from 21%) and about 4% carbon dioxide (up from 0.04%)."
        },
        {
          "sourceNumber": 9,
          "prompt": "Three students carried out different experiments in exhaled air as indicated below. Student I – uses cold glass and blue cobalt chloride paper Student II – uses ice cubes Student III – uses tube containing lime solution and straw Based on their setup of their preparation, which student plan to demonstrate the presence of water vapour and carbon dioxide, respectively?",
          "options": [
            "II and III",
            "I and II",
            "II and I",
            "I and III"
          ],
          "answerIndex": 3,
          "explanation": "Water vapour is shown by a cold glass (condensation) and blue cobalt chloride paper turning pink (student I). Carbon dioxide is shown by lime water turning milky (student III). Ice cubes alone show nothing."
        },
        {
          "sourceNumber": 10,
          "prompt": "Consider the following structure of the human heart.\nIn the above diagram, which part is used for forcing oxygenated blood out of the heart and around the body?",
          "options": [
            "I",
            "II",
            "III",
            "IV"
          ],
          "answerIndex": 3,
          "explanation": "Oxygenated blood is forced out of the left side of the heart (the left ventricle and its outlet to the aorta) to the rest of the body. In this diagram that part is labelled IV.",
          "figure": "/biology-2017/figures/q10.png"
        },
        {
          "sourceNumber": 11,
          "prompt": "If your body cannot make enough red blood cells, which one of the following mineral rich foods can correct this problem?",
          "options": [
            "Iron-rich food",
            "Calcium-rich food",
            "Iodine-rich food",
            "Sodium-rich food"
          ],
          "answerIndex": 0,
          "explanation": "Red blood cells need haemoglobin, which contains iron. Iron-rich food helps correct this problem (anaemia)."
        },
        {
          "sourceNumber": 12,
          "prompt": "A biology teacher provided common names of three organisms; human being, dog and housefly to his students to write the correct scientific names of each organism. In which of the following ways should the students write the correct scientific names, respectively?",
          "options": [
            "Homo Sapiens, Canis Familiaris and Musca Domestica",
            "Homo sapiens, Canis familiaris and Musca domestica",
            "homo sapiens, Canis familiaris and Musca domestica",
            "Homo sapiens, Canis familiaris and musca domestica"
          ],
          "answerIndex": 1,
          "explanation": "Scientific names use binomial nomenclature: the genus begins with a capital letter and the species name is in lowercase (Homo sapiens, Canis familiaris, Musca domestica)."
        },
        {
          "sourceNumber": 13,
          "prompt": "Identify the typical examples for division Gymnospermae and Angiospermae, respectively?",
          "options": [
            "Mosses and ferns",
            "Liverworts and palm trees",
            "Grasses and legumes",
            "Juniper and roses"
          ],
          "answerIndex": 3,
          "explanation": "Juniper is a gymnosperm (a conifer with naked seeds). Roses are angiosperms (flowering plants). Mosses, ferns and liverworts have no seeds."
        },
        {
          "sourceNumber": 14,
          "prompt": "A student made a collection of plants having flowers and seeds from his locality and compared their embryo, leaves and stems using hand lens. He found that all his collections contain a single seed leaf embryo, long and thin with parallel veins of leaves and stem contains scattered vascular bundles. Which option contains plants that can be categorized under his collection?",
          "options": [
            "Grasses, orchids, teff and roses",
            "Grasses, orchids, teff and beans",
            "Grasses, sunflowers, teff and maize",
            "Grasses, orchids, teff and maize"
          ],
          "answerIndex": 3,
          "explanation": "One seed leaf, parallel leaf veins and scattered vascular bundles are features of monocots such as grasses, orchids, teff and maize. Roses, beans and sunflowers are dicots."
        },
        {
          "sourceNumber": 15,
          "prompt": "Consider the following diagram of pyramid of biomass.\n\nWhich one of the following statements is correct about the above pyramid of biomass?",
          "options": [
            "The whole organisms at first trophic level is eaten by the organisms above.",
            "When organisms in stage II eat the producers, most of the producer's materials are turned into new secondary consumers.",
            "Much of the biomass from stage II is used by stage III to release energy for living.",
            "At each stage of trophic level, the amount of biomass, which is passed on, supports a large amount of organism in the stage above."
          ],
          "answerIndex": 2,
          "explanation": "In a pyramid of biomass each level holds less biomass than the one below. Much of the biomass eaten by the next stage is used in respiration to release energy for living, and only a small fraction is built into new tissue.",
          "figure": "/biology-2017/figures/q15.png"
        },
        {
          "sourceNumber": 16,
          "prompt": "This item is based on the following diagram of simple food chain.\nLeaves → Grasshoppers → Rodents → Leopards\nWhat will happen if the number of rodents significantly decrease? There will be",
          "options": [
            "an increase in the number of leopards.",
            "fewer grasshoppers in the chain.",
            "no change in the number of leopard.",
            "an increase in the number of grasshoppers."
          ],
          "answerIndex": 3,
          "explanation": "If rodents decrease, fewer grasshoppers are eaten, so the grasshopper population increases. Leopards would decrease because of less food."
        },
        {
          "sourceNumber": 17,
          "prompt": "Which of the following is NOT a key process involved in carbon cycle?",
          "options": [
            "Evaporation",
            "Cellular respiration",
            "Photosynthesis",
            "Decomposition"
          ],
          "answerIndex": 0,
          "explanation": "Evaporation is part of the water cycle. Photosynthesis, respiration and decomposition are key carbon cycle processes."
        },
        {
          "sourceNumber": 18,
          "prompt": "Which of the following is correct about mitosis? It is a division of",
          "options": [
            "somatic cells to make daughter cells with half chromosome.",
            "sex cells to make identical daughter cells with doubled chromosome.",
            "somatic cells to make identical daughter cells.",
            "sex cells to make different daughter cells."
          ],
          "answerIndex": 2,
          "explanation": "Mitosis is the division of somatic (body) cells that produces genetically identical daughter cells with the same chromosome number."
        },
        {
          "sourceNumber": 19,
          "prompt": "Which one of the following features is common for mitosis and meiosis? They both involve",
          "options": [
            "replication of DNA and the formation of daughter cells.",
            "production of daughter cells identical to the parent cell.",
            "formation of cells with the same chromosome number as parent cell.",
            "spermatogenesis and oogenesis processes in males and females."
          ],
          "answerIndex": 0,
          "explanation": "Both mitosis and meiosis involve DNA replication before division and form daughter cells. Only mitosis gives identical cells with the same chromosome number."
        },
        {
          "sourceNumber": 20,
          "prompt": "Which tissues of plant leaves are involved in waterproofing, major photosynthetic and major gas exchange activities, respectively?",
          "options": [
            "Guard cells, palisade mesophyll and epidermis",
            "Guard cells, palisade mesophyll and spongy mesophyll",
            "Waxy cuticle, palisade mesophyll and spongy mesophyll",
            "Waxy cuticle, palisade mesophyll and epidermis"
          ],
          "answerIndex": 2,
          "explanation": "The waxy cuticle waterproofs the leaf, palisade mesophyll is the main photosynthetic tissue, and the spongy mesophyll with its air spaces is the main site of gas exchange within the leaf."
        },
        {
          "sourceNumber": 21,
          "prompt": "Which of the following is correct about the movement of water in plants? It moves",
          "options": [
            "against a water potential gradient.",
            "across the phloem tissue by diffusion.",
            "across the tissues of a plant by osmosis.",
            "by using energy until it reaches to the xylem."
          ],
          "answerIndex": 2,
          "explanation": "Water moves from cell to cell through plant tissues by osmosis, down a water potential gradient. It does not need energy, and the phloem carries sugars, not water."
        },
        {
          "sourceNumber": 22,
          "prompt": "What will happen to the growth of the plant when you remove indole-acetic acid from the main shoot part of the plant?",
          "options": [
            "The plant will bush out.",
            "It stimulates dropping of leaves.",
            "The main shoot of the plant elongates.",
            "The growth of side shoots will slow down."
          ],
          "answerIndex": 0,
          "explanation": "Auxin (IAA) from the main shoot tip suppresses side shoots (apical dominance). Removing it lets the side shoots grow, so the plant becomes bushy."
        },
        {
          "sourceNumber": 23,
          "prompt": "In which one of the following alternatives the whole list contains characteristics of animals?",
          "options": [
            "Respire, excrete, autotrophic and reproduce",
            "Unicellular, excrete, heterotrophic and motility",
            "Heterotrophic, excrete, motility and grow",
            "Respire, multicellular, autotrophic and reproduce"
          ],
          "answerIndex": 2,
          "explanation": "Animals are heterotrophic, excrete wastes, move (motility) and grow. They are multicellular and not autotrophic, and not all are unicellular."
        },
        {
          "sourceNumber": 24,
          "prompt": "A grade 11 student observed and identified some animals group having closed circulatory system, centralized nervous system with brain and sensory organs. Based on their identification select one of the following animals that can belong to this group?",
          "options": [
            "Snails",
            "Earthworm",
            "Squid",
            "Snake"
          ],
          "answerIndex": 2,
          "explanation": "Squid (cephalopod molluscs) have a closed circulatory system and a well-developed brain with sensory organs, unlike snails, which have an open system. Earthworms have only a simple brain. Snakes are vertebrates."
        },
        {
          "sourceNumber": 25,
          "prompt": "What does it mean if an animal is poikilothermic? It",
          "options": [
            "changes its body temperature with environmental condition.",
            "increases its metabolic rate during cold and hot conditions.",
            "keeps its body temperature constant regardless of external changes.",
            "produces heat when temperature falls by activating the hypothalamus."
          ],
          "answerIndex": 0,
          "explanation": "Poikilothermic (ectothermic) animals have a body temperature that changes with the temperature of the environment."
        },
        {
          "sourceNumber": 26,
          "prompt": "Which one of the following statements is correct about the catalytic activities of enzymes? They",
          "options": [
            "change the overall nature of the products.",
            "allow reactions in cells to take place quickly.",
            "alter themselves at the end of biochemical reactions.",
            "increase the energy required to start a reaction."
          ],
          "answerIndex": 1,
          "explanation": "Enzymes are biological catalysts. They lower the activation energy so reactions occur quickly, and they are not changed or used up in the reaction."
        },
        {
          "sourceNumber": 27,
          "prompt": "Four students draw four different big protein structure posters. The contents of each of their structure are displayed in the following table.\n\nStudent | Main contents indicated in the structure\nI | Polypeptide folded into alpha-helix and beta-sheet, and hydrogen bond\nII | Amino acid sequences and peptide bonds\nIII | Multiple folded protein subunits in a multi-subunit complex and haem group\nIV | Side chain interaction of amino acids and overall 3-D shape\n\nBased on the above information, which student draw secondary and quaternary structures, respectively?",
          "options": [
            "I and IV",
            "II and III",
            "I and III",
            "II and IV"
          ],
          "answerIndex": 2,
          "explanation": "Student I shows the alpha-helix and beta-sheet with hydrogen bonds (secondary structure). Student III shows multiple folded subunits in a complex (quaternary structure). II is primary and IV is tertiary."
        },
        {
          "sourceNumber": 28,
          "prompt": "How does the induced-fit model explain enzyme specificity? They",
          "options": [
            "change the shape of active site slightly to fit substrates precisely.",
            "have a rigid active site that can just bind to single substrate.",
            "have multiple active sites that can fit to different substrates.",
            "bind to whatever the shape of substrate that fits to allosteric site."
          ],
          "answerIndex": 0,
          "explanation": "In the induced-fit model, the active site changes shape slightly when the substrate binds, so it fits the substrate precisely."
        },
        {
          "sourceNumber": 29,
          "prompt": "What happens to the substrate molecule when competitive inhibitor binds with an enzyme? It",
          "options": [
            "undergoes conformational change.",
            "cannot bind with the active site.",
            "binds to the allosteric site temporarily.",
            "easily binds with the active site."
          ],
          "answerIndex": 1,
          "explanation": "A competitive inhibitor looks like the substrate and occupies the active site, so the substrate cannot bind."
        },
        {
          "sourceNumber": 30,
          "prompt": "What will happen to the reaction if you add a certain inhibitor or activator to the substrate having allosteric enzyme set up?",
          "options": [
            "Inhibitor binds to active site to speed up the reaction.",
            "Inhibitor binds to regulatory site to increase rate of reaction.",
            "Activator binds to active site to initiate the reaction.",
            "Activator binds to regulatory site to activate the reaction."
          ],
          "answerIndex": 3,
          "explanation": "Allosteric enzymes have a regulatory (allosteric) site. An activator binding there activates the enzyme and an inhibitor binding there reduces its activity."
        },
        {
          "sourceNumber": 31,
          "prompt": "Which one of the following classes of enzyme and type of reactions they catalyze is correctly matched?",
          "options": [
            "Oxidoreductases - transfer functional groups from donor to acceptor",
            "Transferases - transfer of electrons from one molecule to another",
            "Lyases - cleave bonds by other means rather than hydrolysis",
            "Lyases - catalyze the hydrolysis of various bonds"
          ],
          "answerIndex": 2,
          "explanation": "Lyases cleave bonds by means other than hydrolysis (and oxidation). The other options are mismatched: oxidoreductases transfer electrons (not functional groups), transferases transfer functional groups (not electrons), and hydrolases (not lyases) catalyze hydrolysis. Ligases join molecules using ATP."
        },
        {
          "sourceNumber": 32,
          "prompt": "If a given enzyme works only at temperature range of 20 and 45°C and the potential of hydrogen ions that ranges from 4 to 9. Which one of the following works best during the optimization of these two factors for the enzyme activity?",
          "options": [
            "Adjusting the temperature below 20°C makes the enzyme more active, hence the temperature at this value is optimal.",
            "Adjusting the pH above 9 can increase the probability of collisions between the enzyme and the substrate.",
            "Adjusting the temperature between 20°C and 45°C results little denaturation and increased number of collisions.",
            "The optimum pH under which this enzyme is most active is found below 4."
          ],
          "answerIndex": 2,
          "explanation": "The enzyme only works between 20 and 45 degrees C and pH 4 to 9. Working inside these ranges means little denaturation and more frequent collisions between enzyme and substrate."
        },
        {
          "sourceNumber": 33,
          "prompt": "All of the following features define a chromosome EXCEPT",
          "options": [
            "contains hundreds to thousands of genes.",
            "exists in pairs in diploid organisms.",
            "made up of DNA and protein.",
            "functional unit of inheritance."
          ],
          "answerIndex": 3,
          "explanation": "The gene, not the chromosome, is the functional unit of inheritance. Chromosomes carry many genes, are made of DNA and protein, and occur in pairs in diploid cells."
        },
        {
          "sourceNumber": 34,
          "prompt": "Which structural and functional difference is observed between DNA and RNA?",
          "options": [
            "Both DNA and RNA have the same nitrogenous bases but differ in pentose sugar.",
            "RNA produces DNA through the process of transcription.",
            "RNA stores the genetic material while DNA involves in protein synthesis.",
            "DNA is very stable molecule while RNA is degraded quickly."
          ],
          "answerIndex": 3,
          "explanation": "DNA is a stable double-stranded molecule, while RNA is single-stranded and degraded quickly. The bases differ (thymine in DNA, uracil in RNA), DNA is transcribed into RNA, and DNA stores the genetic information."
        },
        {
          "sourceNumber": 35,
          "prompt": "All of the following events occur during telophase I of meiosis I cell division EXCEPT",
          "options": [
            "crossing over takes place.",
            "each of the spindle fibers disappears.",
            "set of chromosomes come together.",
            "nuclear envelope reforms."
          ],
          "answerIndex": 0,
          "explanation": "Crossing over takes place in prophase I, not telophase I."
        },
        {
          "sourceNumber": 36,
          "prompt": "Suppose there was a cross between pea plants with flower positions axial (AA) and terminal (aa) and produced F1 generation. What will be the most probable number of heterozygous dominant individuals obtained if 1000 offspring were produced by self-crossing of F1 generation?",
          "options": [
            "200",
            "750",
            "500",
            "250"
          ],
          "answerIndex": 2,
          "explanation": "AA x aa gives F1 = Aa. Aa x Aa gives 1 AA : 2 Aa : 1 aa, so 50% are heterozygous. 50% of 1000 = 500."
        },
        {
          "sourceNumber": 37,
          "prompt": "If you have a pea plant of unknown genotype with a green pod color, you obtained all green pod colors of offspring phenotype after a test cross. What was the unknown genotype of the parent? It was",
          "options": [
            "homozygous dominant.",
            "homozygous recessive.",
            "heterozygous dominant.",
            "incomplete dominant."
          ],
          "answerIndex": 0,
          "explanation": "If a test cross gives only dominant (green) offspring, the unknown parent must be homozygous dominant."
        },
        {
          "sourceNumber": 38,
          "prompt": "This item is based on the following examples of genetic inheritance patterns.\n\n1 Inflated and pinched pod forms will have inflated pod form.\n2 Red cow and white bull will have roan calf.\n3 AA and BB blood type people will have a child with AB blood type.\n4 Red and white roses will have a pink rose offspring.\n\nFrom the above patterns of inheritance, which of the following are exemplary for nonMendelian inheritance?",
          "options": [
            "1, 2, 3",
            "1, 3, 4",
            "1, 2, 4",
            "2, 3, 4"
          ],
          "answerIndex": 3,
          "explanation": "Non-Mendelian patterns are incomplete dominance and codominance. 2 (roan calf) and 3 (AB blood group) show codominance, and 4 (pink roses) shows incomplete dominance. 1 is simple dominance, a Mendelian pattern."
        },
        {
          "sourceNumber": 39,
          "prompt": "This item is based on the following pedigree diagram for color blindness, X-linked recessive trait.\n\nBased on the above diagram, if the family in the second generation has children, what is the probability that they will have carrier female and color blind male, respectively?",
          "options": [
            "1/4 and 1/4",
            "1/2 and 1/2",
            "3/4 and 1/4",
            "1/4 and 1/2"
          ],
          "answerIndex": 0,
          "explanation": "The cross in generation II is a carrier female (X^C X^c) x a colour-blind male (X^c Y). Offspring: 1/4 carrier female, 1/4 colour-blind female, 1/4 normal male, 1/4 colour-blind male. So carrier female is 1/4 and colour-blind male is 1/4.",
          "figure": "/biology-2017/figures/q39.png"
        },
        {
          "sourceNumber": 40,
          "prompt": "Farmers want to maintain their sheep with long tails for the next generation through similar sheep from their locality in their breeding program. What process do these farmers apply to keep the desired traits in their program?",
          "options": [
            "Inbreeding",
            "Crossbreeding",
            "Genetic engineering",
            "Cloning"
          ],
          "answerIndex": 0,
          "explanation": "Inbreeding (mating closely related sheep from the same locality) keeps and fixes desired traits."
        },
        {
          "sourceNumber": 41,
          "prompt": "If progesterone remains high after ovulation, what will be the most likely outcome?",
          "options": [
            "FSH will be produced rapidly which leads to a new cycle.",
            "Oestrogen will be decreased, closing down the lining of the uterus.",
            "Uterus lining will be maintained and prepared for pregnancy.",
            "Corpus luteum will be regenerated, inhibiting hormone production."
          ],
          "answerIndex": 2,
          "explanation": "High progesterone after ovulation maintains the uterine lining and prepares it for pregnancy."
        },
        {
          "sourceNumber": 42,
          "prompt": "The most reliable contraceptive method that prevents travelling of ovum from the ovaries through the fallopian tubes, but requires surgery is",
          "options": [
            "contraceptive injection.",
            "spermicide.",
            "intrauterine device.",
            "sterilization."
          ],
          "answerIndex": 3,
          "explanation": "Sterilization (tubal ligation) is a surgical method that blocks the fallopian tubes so the ovum cannot travel."
        },
        {
          "sourceNumber": 43,
          "prompt": "Among the following, which one increases the risk to be infected by sexually transmitted infections?",
          "options": [
            "Have no history of sexually transmitted infections",
            "Misuse of drugs that inhibit your judgment",
            "Protective sexual contact and medical treatment",
            "Consistent use of condoms during intercourse"
          ],
          "answerIndex": 1,
          "explanation": "Misusing drugs and alcohol impairs judgment and leads to risky sex, which raises the risk of STIs. The other options are protective or neutral."
        },
        {
          "sourceNumber": 44,
          "prompt": "Two women were decided not to have pregnancy in the near future and they were offered two different contraceptive options. In woman I, the material fitted in her uterus did not allow the sperm to fertilize the egg. In woman II, the contraceptive prevented hormone production and the releasing of eggs from the ovaries. Which type of contraceptive methods did woman I and II used, respectively?",
          "options": [
            "Sterilization and Injectable contraceptives Depo-Provera",
            "Post pill and copper-coated intrauterine device",
            "Contraceptive injection and contraceptive implant",
            "Copper-coated intrauterine device and contraceptive injection"
          ],
          "answerIndex": 3,
          "explanation": "A copper-coated IUD in the uterus prevents fertilization (woman I). A contraceptive injection prevents hormone production and ovulation (woman II)."
        },
        {
          "sourceNumber": 45,
          "prompt": "The finding of the study conducted in two different villages showed that there are harmful practices that affect reproductive health. The common practices in village 1 were forcing underage girls to get married based norms and sexual abuse or harassment. In village 2 abduction to make the girl a wife unwillingly was very common. Which one of the following options is correct about the two villages?",
          "options": [
            "In village 1, gender-based violence, kidnapping and female genital mutilation are common.",
            "In village 1, gender-based violence and early marriage are common.",
            "In village 2, kidnapping and female genital mutilation are common.",
            "In village 2, gender-based violence and female genital mutilation are common."
          ],
          "answerIndex": 1,
          "explanation": "Village 1: forced marriage of underage girls (early marriage) and sexual abuse or harassment (gender-based violence). Village 2: abduction (kidnapping)."
        },
        {
          "sourceNumber": 46,
          "prompt": "How drinking alcohol can contribute for HIV transmission? By",
          "options": [
            "improving the decision making ability of a person",
            "driving more willingly to participate in risky behaviors",
            "impotency or loss of sexual drive both in male and female",
            "increasing rate of the retrovirus multiplication capacity"
          ],
          "answerIndex": 1,
          "explanation": "Alcohol lowers inhibition and judgment, which drives people to take part in risky sexual behaviour. This increases the risk of HIV transmission."
        },
        {
          "sourceNumber": 47,
          "prompt": "Select the option that the whole lists contain renewable natural resources.",
          "options": [
            "Coal, oil, natural gas and minerals",
            "Coal, wind, hydro power and biomass",
            "Sunlight, wind, hydro power and biomass",
            "Sunlight, wind, hydro power and natural gas"
          ],
          "answerIndex": 2,
          "explanation": "Sunlight, wind, hydropower and biomass are renewable. Coal, oil, natural gas and minerals are non-renewable."
        },
        {
          "sourceNumber": 48,
          "prompt": "This item is based on the following list of activities.\n\nI. Establishing national parks\nII. Wild sanctuaries\nIII. Preparing wild life reserves\nIV. Practicing overgrazing\n\nWhich of the above activities CANNOT be used for the conservation of wild life?",
          "options": [
            "II",
            "I",
            "III",
            "IV"
          ],
          "answerIndex": 3,
          "explanation": "Overgrazing damages habitats and cannot be used to conserve wildlife. National parks, sanctuaries and reserves are conservation methods."
        },
        {
          "sourceNumber": 49,
          "prompt": "Among the following options, identify the air pollutants that can cause acid rain and its effects, respectively.",
          "options": [
            "Carbon dioxide and methane - melting of ice caps and rising of oceans",
            "Sulphur dioxides and nitrogen dioxides - damaging plants and water",
            "Perflourocarbons - causing skin cancer and cataracts",
            "Chloroflourocarbons - increasing UV rays and respiratory disease"
          ],
          "answerIndex": 1,
          "explanation": "Sulphur dioxide and nitrogen dioxide form acid rain, which damages plants, soil, buildings and water bodies."
        },
        {
          "sourceNumber": 50,
          "prompt": "Which of the following is the cause and effect of global warming, respectively?",
          "options": [
            "Greenhouse gases and dropping of sea levels",
            "Greenhouse gases and loss of biodiversity",
            "Burning of fossil fuels and increase in species diversity",
            "Burning of fossil fuels and dropping of sea level"
          ],
          "answerIndex": 1,
          "explanation": "Greenhouse gases cause global warming, and an effect is loss of biodiversity. (Sea level rises, it does not drop.)"
        },
        {
          "sourceNumber": 51,
          "prompt": "What is the primary purpose of creating transgenic organisms? To",
          "options": [
            "generate pathogenic organisms that fight against non-pathogenic ones",
            "produce organisms that mimic human beings in every aspect of behaviors",
            "promote expression of desired genes that improve nutritional quality of organisms",
            "produce novel organisms that can affect reproduction across different species"
          ],
          "answerIndex": 2,
          "explanation": "Transgenic organisms are made to express desired genes, for example for better nutrition, higher yield or disease resistance."
        },
        {
          "sourceNumber": 52,
          "prompt": "What is the role of biology in the investigation of a criminal case? To",
          "options": [
            "detect flavor compounds in food and monitor environmental pollutants",
            "examine potential sources of evidences using blood, saliva and hair",
            "sense pathogens and herbicides using immunochemical detection system",
            "determine the production of complex organic compounds using mold fungus"
          ],
          "answerIndex": 1,
          "explanation": "In forensic investigations biologists examine evidence such as blood, saliva and hair (DNA)."
        },
        {
          "sourceNumber": 53,
          "prompt": "How does biological washing powder save energy? Because they",
          "options": [
            "use lipase enzyme without other combination for any stain in clothes.",
            "are effective in cleaning clothes at lower temperatures without boiling water.",
            "are effective in removing dirty ores in clothes without spraying acidic water.",
            "use protease enzyme without other combination for any stain in clothes."
          ],
          "answerIndex": 1,
          "explanation": "Biological washing powders contain enzymes that work at low temperatures, so clothes can be washed without boiling water, which saves energy."
        },
        {
          "sourceNumber": 54,
          "prompt": "What is biological warfare? The use of",
          "options": [
            "selective genes to produce genetically modified organisms",
            "cloning technique to make exact genetic copies of an organism",
            "bacteria, fungi and viruses as a biological agent to control pests",
            "infectious agents with the intent to kill humans, animals or plants"
          ],
          "answerIndex": 3,
          "explanation": "Biological warfare is the intentional use of infectious agents (bacteria, viruses, toxins) to kill or harm humans, animals or plants."
        },
        {
          "sourceNumber": 55,
          "prompt": "Which of the following correctly describes the general features of bacteria? They are unicellular microbes with",
          "options": [
            "true nucleus and are omnipresent in nature.",
            "rigid cell wall and a diverse mode of nutrition.",
            "mitochondria and a special type of chlorophyll.",
            "Golgi bodies and genetic materials of a cell."
          ],
          "answerIndex": 1,
          "explanation": "Bacteria are unicellular prokaryotes with a rigid cell wall and varied modes of nutrition. They have no true nucleus, mitochondria or Golgi bodies."
        },
        {
          "sourceNumber": 56,
          "prompt": "Which group of archaea are found in volcanic vents and hot vapors that contain either obligate aerobes, facultative aerobes or obligate anaerobes?",
          "options": [
            "Hyperthermophiles",
            "Acidophiles",
            "Halophiles",
            "Psychrophiles"
          ],
          "answerIndex": 0,
          "explanation": "Hyperthermophiles live in extremely hot places such as volcanic vents and hot springs."
        },
        {
          "sourceNumber": 57,
          "prompt": "From the fungal disease given below, which one is transmitted sexually?",
          "options": [
            "Candidiasis",
            "Aspergillosis",
            "Tineas",
            "Dermatophytosis"
          ],
          "answerIndex": 0,
          "explanation": "Candidiasis (Candida infection) can be transmitted sexually. The others are spread by spores or contact."
        },
        {
          "sourceNumber": 58,
          "prompt": "This item is based on the following choices of feeding habit employed by organisms.\n\nI. Using nutrients dissolved in the surrounding medium\nII. Manufacturing own nutrients by photosynthesis\nIII. Depending on other plants or animals for food\n\nWhich method/s the protozoan used to get their nutrition? They employed",
          "options": [
            "I only.",
            "I and II only.",
            "II and III only.",
            "I, II and III."
          ],
          "answerIndex": 3,
          "explanation": "Protozoa obtain nutrition in different ways: absorbing dissolved nutrients (I), photosynthesis (II, as in Euglena) and feeding on other organisms (III)."
        },
        {
          "sourceNumber": 59,
          "prompt": "Which one of the following diseases is correctly matched with its symptoms and method of transmission?",
          "options": [
            "Chickenpox - runny and stuffy nose - respiratory droplets",
            "Measles - paralysis and hydrophobia - bite from infected animals",
            "Polio - commonly no sign and symptoms - fecal-oral-route",
            "Rabies - swollen and painful protid glands - through infected saliva"
          ],
          "answerIndex": 2,
          "explanation": "Polio often has no symptoms and spreads by the faecal-oral route. Chickenpox spreads by respiratory droplets, rabies by saliva from infected animals, and mumps causes swollen parotid glands."
        },
        {
          "sourceNumber": 60,
          "prompt": "In order to link a specific microorganism to a specific disease, Koch used mouse as experimental animal. He took a small amount of blood from a diseased mouse and injected into a healthy mouth, the latter quickly developed anthrax. Again he took blood from this second mouse and then injected it into another, again he observed the symptoms of anthrax. What was his first postulate related with this procedure?",
          "options": [
            "The same microorganisms are present in every case of the diseases.",
            "The isolated microorganisms can cause the same disease to susceptible animal.",
            "The same pathogens are isolated and re-cultivated from experimental animal.",
            "The microorganisms are isolated from the tissue of a dead animal and pure culture is prepared."
          ],
          "answerIndex": 0,
          "explanation": "Koch's first postulate is that the same microorganism is present in every case of the disease. Repeatedly finding the anthrax bacillus in the blood of each diseased mouse illustrates it."
        },
        {
          "sourceNumber": 61,
          "prompt": "Sleeping sickness is transmitted by",
          "options": [
            "biting of tsetse flies.",
            "sexual intercourse.",
            "eating contaminated food.",
            "droplet infection."
          ],
          "answerIndex": 0,
          "explanation": "Sleeping sickness is spread by the bite of the tsetse fly (it carries Trypanosoma)."
        },
        {
          "sourceNumber": 62,
          "prompt": "Considering the diverse application of microorganisms, which of the following best evaluates their overall importance? They have",
          "options": [
            "abundant benefits that are essential for life on Earth.",
            "a great disadvantage and limited advantage.",
            "limited impact on the environment.",
            "few applications in the areas of biotechnology and medicine."
          ],
          "answerIndex": 0,
          "explanation": "Microorganisms have many benefits (nutrient cycling, food, medicine, biotechnology) that are essential for life on Earth."
        },
        {
          "sourceNumber": 63,
          "prompt": "Suppose a clinical nurse used a needle to treat a person with HIV/AIDS. What would be the most appropriate method of controlling such microbial infection?",
          "options": [
            "Incineration",
            "Tyndallization",
            "Sanitization",
            "Preservation"
          ],
          "answerIndex": 0,
          "explanation": "A used needle from an HIV patient is a hazardous waste that should be destroyed by incineration."
        },
        {
          "sourceNumber": 64,
          "prompt": "As a clinical microbiologist, suppose you want to collect microbes from a food sample and isolate them via serial dilution. How do you determine the isolated colonies that grow on artificial media? By",
          "options": [
            "counting the number of strains on the plate",
            "cross checking with other preserved specimens",
            "observing their morphological features",
            "inoculating them into other infected animals"
          ],
          "answerIndex": 2,
          "explanation": "Isolated colonies growing on artificial media are first identified by their morphological features (shape, colour, size, edges)."
        },
        {
          "sourceNumber": 65,
          "prompt": "What is the main difference between anabolism and catabolism in cellular metabolic pathways? Anabolism",
          "options": [
            "absorbs energy while catabolism releases energy.",
            "is destructive while catabolism is constructive process.",
            "occurs during respiration while catabolism occurs in photosynthesis.",
            "breaks down macromolecules while catabolism buildups them."
          ],
          "answerIndex": 0,
          "explanation": "Anabolism builds molecules and absorbs energy. Catabolism breaks molecules down and releases energy."
        },
        {
          "sourceNumber": 66,
          "prompt": "In a hypothetical scenario where photosynthesis ceased to occur on the earth, the longterm consequences on the continuity of life would be",
          "options": [
            "remained unaffected since other sources of energy exist.",
            "collapsed that could lead to mass extinction.",
            "balanced between CO2 and O2 appropriately.",
            "disordered although animal life would flourish."
          ],
          "answerIndex": 1,
          "explanation": "Photosynthesis supplies food and oxygen for nearly all life. If it stopped, food chains would collapse and mass extinction would follow."
        },
        {
          "sourceNumber": 67,
          "prompt": "What are the roles of grana and stroma in the process of photosynthesis? Grana is a site for",
          "options": [
            "cyclic pathway while stroma is a site for non-cyclic pathway.",
            "photolysis of water while stroma is a site for carbon fixation.",
            "generation of sugar while stroma is a site for photolysis of water.",
            "production of NADPH while stroma is a site for chemiosmosis."
          ],
          "answerIndex": 1,
          "explanation": "Grana (thylakoid stacks) hold the light reactions, including photolysis of water. The stroma is where carbon fixation (the Calvin cycle) happens."
        },
        {
          "sourceNumber": 68,
          "prompt": "Which one of the following comparisons between cyclic and non-cyclic photophosphorylation is correct? Non-cyclic photophosphorylation",
          "options": [
            "produces ATP, NADPH and O2, but cyclic produces ATP and NADPH.",
            "uses oxygen as the final electron acceptor, but cyclic uses cytochrome b-c1 complex.",
            "uses photosystem I as electron donor, but cyclic uses water as an electron donor.",
            "involves both photosystems I and II, but cyclic uses only photosystem I."
          ],
          "answerIndex": 3,
          "explanation": "Non-cyclic photophosphorylation uses both photosystems II and I and produces ATP, NADPH and O2. Cyclic photophosphorylation uses only photosystem I and produces only ATP."
        },
        {
          "sourceNumber": 69,
          "prompt": "All of the following events happen in the reduction stages of the Calvin cycle EXCEPT",
          "options": [
            "combining of CO2 with RuBP.",
            "utilization of ATP and NADPH molecules.",
            "conversion of 3-PGA into a sugar molecule.",
            "donating of electrons to a 3C-intermediates to form G3P."
          ],
          "answerIndex": 0,
          "explanation": "Combining CO2 with RuBP is carbon fixation, the first stage of the Calvin cycle, not the reduction stage."
        },
        {
          "sourceNumber": 70,
          "prompt": "What happens in the mitochondrion during the reactions of photorespiration?",
          "options": [
            "Glycine is converted to serine with the release of CO2 and NH3.",
            "Glycolate is converted to glyoxylate with the release of H2O2.",
            "Glycerate is converted to GP with the release of ADP.",
            "Phosphoglycolate is converted to glycolate with the release of Pi."
          ],
          "answerIndex": 0,
          "explanation": "In the mitochondrion two glycines are converted into serine, releasing CO2 and NH3. This is a step of photorespiration."
        },
        {
          "sourceNumber": 71,
          "prompt": "How does photosynthesis ensure the continuity of life? By",
          "options": [
            "constantly adding carbon dioxide to the atmosphere",
            "maintaining carbon dioxide and oxygen balance in the atmosphere",
            "constantly removing oxygen from the atmosphere",
            "adding natural gas and absorbing methane from the atmosphere"
          ],
          "answerIndex": 1,
          "explanation": "Photosynthesis takes in CO2 and releases O2, which maintains the balance of these gases in the atmosphere."
        },
        {
          "sourceNumber": 72,
          "prompt": "Which of the following is the difference between substrate level phosphorylation and oxidative phosphorylation? Substrate level phosphorylation",
          "options": [
            "occurs in the inner mitochondrial membrane while oxidative phosphorylation occurs in the cytosol.",
            "occurs during glycolysis and Kreb's cycle while oxidative phosphorylation occurs during electron transport chain.",
            "has the same source of energy as oxidative phosphorylation.",
            "occurs in aerobic respiration while oxidative phosphorylation in anaerobic respiration."
          ],
          "answerIndex": 1,
          "explanation": "Substrate-level phosphorylation occurs in glycolysis and the Krebs cycle, while oxidative phosphorylation occurs in the electron transport chain."
        },
        {
          "sourceNumber": 73,
          "prompt": "Which one of the following is correct about the energy liberation phase of glycolysis pathway? It",
          "options": [
            "hydrolyses two ATP molecules and raises the free energy of glucose.",
            "breaks six carbon molecules into two glyceraldehyde-3-phosphate molecules.",
            "releases one water molecule and dihydroxyacetone phosphate molecule.",
            "produces four ATP, two NADH and two molecules of pyruvate."
          ],
          "answerIndex": 3,
          "explanation": "The energy liberation (payoff) phase of glycolysis makes 4 ATP and 2 NADH and ends with 2 pyruvate."
        },
        {
          "sourceNumber": 74,
          "prompt": "Which one of the following statements describes an event of the process of electron transport system correctly?",
          "options": [
            "Oxygen serves as a terminal electron acceptor in the production of ATP.",
            "Thirteen ATP molecules are invested when electrons are transferred from NADH/FADH2 to O2.",
            "More than 90% of the total ATP is produced by substrate-level phosphorylation.",
            "It happens due to the difference in pH as the inside mitochondrial membrane is more acidic."
          ],
          "answerIndex": 0,
          "explanation": "In the electron transport chain oxygen is the final electron acceptor, and the proton gradient drives ATP synthesis. Most ATP comes from oxidative phosphorylation, not substrate-level."
        },
        {
          "sourceNumber": 75,
          "prompt": "In a complete oxidation of glucose molecule, how many net ATP molecules are produced by substrate level phosphorylation?",
          "options": [
            "2",
            "4",
            "8",
            "10"
          ],
          "answerIndex": 1,
          "explanation": "Complete oxidation of one glucose gives 2 ATP (glycolysis) plus 2 ATP (Krebs cycle) by substrate-level phosphorylation = 4."
        },
        {
          "sourceNumber": 76,
          "prompt": "What is the difference between aerobic and anaerobic respirations?",
          "options": [
            "Aerobic respiration ends with different products while the same product results in anaerobic respiration.",
            "Proteins are the main respiratory substrate for both aerobic and anaerobic respiration.",
            "Aerobic respiration produces much more energy than anaerobic respiration.",
            "Glycolysis is the first pathway for aerobic while Kreb's cycle is for anaerobic respiration."
          ],
          "answerIndex": 2,
          "explanation": "Aerobic respiration releases much more energy per glucose (about 30-38 ATP) than anaerobic respiration (2 ATP)."
        },
        {
          "sourceNumber": 77,
          "prompt": "Which one of the following statements disproves spontaneous generation theory based on a step wise experimental work?",
          "options": [
            "Life is an inherent property of the universe and everlasting.",
            "Different life forms on the Earth were created by a supreme being within six days.",
            "Both macro and micro-organisms could arise from pre-existing organisms.",
            "Life has reached to the Earth in the form of spores with falling meteorite."
          ],
          "answerIndex": 2,
          "explanation": "Pasteur's stepwise experiments showed that micro-organisms arise only from pre-existing ones, which disproves spontaneous generation. The other options are other theories of origin."
        },
        {
          "sourceNumber": 78,
          "prompt": "Based on comparative anatomy, chimpanzee is the closest relative to humans because of the similarities in their",
          "options": [
            "haemoglobin sequence.",
            "fossil remains.",
            "DNA sequence.",
            "pentadactyl limb."
          ],
          "answerIndex": 2,
          "explanation": "Chimpanzees share about 98-99% of their DNA sequence with humans, which is the strongest evidence that they are our closest relatives."
        },
        {
          "sourceNumber": 79,
          "prompt": "Which one of the following causes of variation allows infertile hybrids to become fertile in plant evolution?",
          "options": [
            "Reproductive isolation",
            "Sympatric speciation",
            "Polyploidy cell",
            "Geographical separation"
          ],
          "answerIndex": 2,
          "explanation": "Polyploidy (doubling of chromosome number) lets sterile hybrids produce viable gametes, so they become fertile and form new species."
        },
        {
          "sourceNumber": 80,
          "prompt": "This item is based on the following course of human evolution.\n\n1 Use of fire and other tools\n2 Increase in brain size\n3 Emergence of Homo sapiens\n4 Bipedal walking and arboreal life\n\nWhich of the following is the correct order of the above evolutionary time line markers?",
          "options": [
            "2, 1, 3, 4",
            "1, 3, 4, 2",
            "3, 2, 4, 1",
            "4, 2, 1, 3"
          ],
          "answerIndex": 3,
          "explanation": "Bipedal walking and arboreal life (4) came first, then brain size increased (2), then fire and tools were used (1), and finally Homo sapiens emerged (3)."
        },
        {
          "sourceNumber": 81,
          "prompt": "This item is based on the following diagram, which illustrates the occurrence of mutation in a certain sequence of nucleotides.\n\n1 2 3 4 5\nOriginal GAC GGG ATT GAG GAG\naspartic acid glycine isoleucine glutamic acid glutamic acid\nMutated GAC GGG ATG GAG GAG\naspartic acid glycine methionine glutamic acid glutamic acid\n\nThe type of mutation that occurred in the above sequence of nucleotides is",
          "options": [
            "deletion.",
            "inversion.",
            "addition.",
            "substitution."
          ],
          "answerIndex": 3,
          "explanation": "Only one base changed (T to G in codon 3), so this is a substitution mutation."
        },
        {
          "sourceNumber": 82,
          "prompt": "Which of the following is NOT a common cause of genetic mutation?",
          "options": [
            "Exposure to ultra-violet radiation",
            "Errors in DNA replication",
            "Extensive physical exercise",
            "Experiences of using chemical substance"
          ],
          "answerIndex": 2,
          "explanation": "Exercise does not cause genetic mutations. UV radiation, replication errors and chemicals do."
        },
        {
          "sourceNumber": 83,
          "prompt": "Which genetic phenomenon is common for both bottleneck and founder effects?",
          "options": [
            "High mutation rate that enhances adaptation",
            "Genetic drift that reduces diversity in the population",
            "Gene flow that increases inbreed and disease's resistance",
            "Natural selection that results from gradual evolutionary changes"
          ],
          "answerIndex": 1,
          "explanation": "Both bottleneck and founder effects are genetic drift, in which chance changes allele frequencies and reduces genetic diversity."
        },
        {
          "sourceNumber": 84,
          "prompt": "In a scenario where a male black lion population left its terrestrial territory and joined a white female lion population in an isolated Island to mate, there would be a",
          "options": [
            "decrease in black lion population in the isolated Island.",
            "genetic variation in terrestrial population due to immigration.",
            "random introduction of new alleles into the Island population.",
            "change in allele frequencies of terrestrial population but not in Island."
          ],
          "answerIndex": 2,
          "explanation": "The migrating males are gene flow, which randomly introduces new alleles into the island population."
        },
        {
          "sourceNumber": 85,
          "prompt": "Which of the following is an example of anthropogenic driving factor that contributes to species extinction?",
          "options": [
            "Earth quack",
            "Volcanic eruption",
            "Expansions of agriculture",
            "Outbreak of wild-fire"
          ],
          "answerIndex": 2,
          "explanation": "Expansion of agriculture is human-caused (anthropogenic). Earthquakes, volcanic eruptions and wildfires are natural."
        },
        {
          "sourceNumber": 86,
          "prompt": "Which one of the following statements is correct about nervous system? It",
          "options": [
            "takes air into and out of the body to supply oxygen and remove carbon dioxide.",
            "uses blood vessels to transport blood around the body through the heart.",
            "consist of cells that produce and secret chemicals into the blood stream via duct.",
            "receives and processes sensory information from internal and external parts of the body."
          ],
          "answerIndex": 3,
          "explanation": "The nervous system receives and processes sensory information from inside and outside the body and sends commands."
        },
        {
          "sourceNumber": 87,
          "prompt": "What is the best justification for the role of voltage-gated ion channels in nerve impulse transmission? They",
          "options": [
            "actively respond to membrane potential changes, leading to depolarization.",
            "block the ions movement across the membrane to sustain neuron.",
            "allow potassium ions diffuse to the inside of the membrane, forming repolarization.",
            "produce energy when the sodium ions move to the inside of the axon."
          ],
          "answerIndex": 0,
          "explanation": "Voltage-gated ion channels open in response to changes in membrane potential, producing depolarization (and then repolarization)."
        },
        {
          "sourceNumber": 88,
          "prompt": "Which one of the following ions are used to facilitate the release of neurotransmitters to the synaptic cleft before binding to postsynaptic receptor?",
          "options": [
            "Calcium ions",
            "Magnesium ions",
            "Potassium ions",
            "Sodium ions"
          ],
          "answerIndex": 0,
          "explanation": "Calcium ions entering the presynaptic terminal trigger vesicles to release neurotransmitter into the synaptic cleft."
        },
        {
          "sourceNumber": 89,
          "prompt": "Find the correct path way of reflex are that prevents you from physical damage up on the sudden touching of hot plate.",
          "options": [
            "Interneuron → receptor → motor neuron → effector",
            "Sensory neuron → motor neuron → spinal cord → effector",
            "Sensory neuron → spinal cord → motor neuron → effector",
            "Interneuron → spinal cord → motor neuron → effector"
          ],
          "answerIndex": 2,
          "explanation": "Reflex arc: sensory neuron → spinal cord → motor neuron → effector."
        },
        {
          "sourceNumber": 90,
          "prompt": "This item is based on the following diagram of anatomy of human eye.\nWhich labeled part is responsible for controlling the diameter of the pupil according to the light source?",
          "options": [
            "I",
            "II",
            "III",
            "IV"
          ],
          "answerIndex": 3,
          "explanation": "The iris controls the diameter of the pupil. In the diagram, IV points to the iris (above the lens). III is the pupil/lens front, II the cornea and I the ciliary/suspensory region.",
          "figure": "/biology-2017/figures/q90.png"
        },
        {
          "sourceNumber": 91,
          "prompt": "Select the option that contains the correct match of human ear structure and its function.",
          "options": [
            "Eustachian tube - balancing air pressure of the middle ear and throat",
            "Semicircular canals - concerned with production of nerve impulse",
            "Ear ossicles - concerned with the detection of motion",
            "Cochlea - transmits sound from the incus to the auditory nerve"
          ],
          "answerIndex": 0,
          "explanation": "The Eustachian tube balances the air pressure between the middle ear and the throat."
        },
        {
          "sourceNumber": 92,
          "prompt": "This item is based on the following list of events that happen during hearing.\n\nI. Transmission of amplified sound waves to the ear ossicles\nII. Movement of sensory hair as a result of vibration of the fluid in the cochlea\nIII. Transmission of nerve impulse into the brain and response to the sound stimulus\nIV. The pinna directs sound waves into the eardrum\n\nBased on the above lists, which alternative shows the correct steps of the events of hearing?",
          "options": [
            "IV → III → II → I",
            "I → II → III → IV",
            "I → IV → II → III",
            "IV → I → II → III"
          ],
          "answerIndex": 3,
          "explanation": "Hearing: the pinna directs sound waves to the eardrum (IV), the ossicles amplify them (I), the fluid in the cochlea moves the sensory hair cells (II), and the nerve impulse reaches the brain (III)."
        },
        {
          "sourceNumber": 93,
          "prompt": "Suppose low metabolic rate, cretinism and retarded mental and physical development are common problems of infants and childhood in a small village. Which condition in the endocrine system results in these problems?",
          "options": [
            "Extreme hypothyroidism",
            "Malfunction of adrenal cortex",
            "Over production of parathyroid hormone",
            "Lack of adrenalin production"
          ],
          "answerIndex": 0,
          "explanation": "Low metabolic rate, cretinism and retarded growth in children are signs of severe hypothyroidism (low thyroxine)."
        },
        {
          "sourceNumber": 94,
          "prompt": "If a woman is admitted to hospital for giving birth, which hormone is helping her in the delivery of her baby and releasing of milk?",
          "options": [
            "Vasopressin",
            "Aldosterone",
            "Oxytocin",
            "Progesterone"
          ],
          "answerIndex": 2,
          "explanation": "Oxytocin stimulates uterine contractions during birth and the release of milk."
        },
        {
          "sourceNumber": 95,
          "prompt": "How ultrafiltration takes place in the human kidney? By",
          "options": [
            "increasing the concentration of urine in the muscular sac using a collecting duct",
            "building the pressure of the knot of blood vessels in the Bowman's capsule",
            "diffusing of glucose molecules into the first coiled tubule of microvilli",
            "reabsorbing of water into the blood in the second coiled tubule using ADH"
          ],
          "answerIndex": 1,
          "explanation": "Ultrafiltration happens in the glomerulus. High blood pressure in the knot of capillaries pushes water and small solutes into Bowman's capsule."
        },
        {
          "sourceNumber": 96,
          "prompt": "Assume a patient with type II diabetes gets an advice to practice regular exercise to raise the number of insulin receptors. Then, how does insulin regulate the blood glucose level if it is high in this patient? It stimulates",
          "options": [
            "glycolysis, which converts glucose into pyruvate.",
            "glycogenesis, which converts glucose into glycogen.",
            "lipolysis that converts fatty acid into glucose.",
            "gluconeogenesis that creates glucose from amino acids."
          ],
          "answerIndex": 1,
          "explanation": "Insulin lowers blood glucose by stimulating glycogenesis (glucose to glycogen) and glucose uptake into cells."
        },
        {
          "sourceNumber": 97,
          "prompt": "Imagine the water content of the blood is low when you take in much salt with your food. What would happen in your kidney to regulate this situation? Osmoreceptor stimulates the",
          "options": [
            "adrenal gland to release adrenalin that increases conversion of glycogen to glucose in the blood.",
            "hypothalamus that release aldosterone and sodium ions to reabsorb back into the blood.",
            "pituitary gland to release ADH to reabsorb water back into the blood.",
            "ADH to release cortisone that promotes resistance to water stress."
          ],
          "answerIndex": 2,
          "explanation": "Low blood water raises blood concentration. Osmoreceptors in the hypothalamus signal the pituitary to release ADH, which increases water reabsorption in the kidney."
        },
        {
          "sourceNumber": 98,
          "prompt": "Several current studies point out that very large quantity of greenhouse gases have been added into Earth's atmosphere due to human activities. What would be the most likely responsible gas and its major sources, respectively?",
          "options": [
            "Methane - aluminum smelting and semiconductor manufacturing",
            "Carbon dioxide - fossil fuel combustion, deforestation, oil and gas usage",
            "Sulphur hexafluoride - landfills, rice paddies, digestive tracts of cattle",
            "Perfluorocarbons - electric transmission, magnesium and aluminum production"
          ],
          "answerIndex": 1,
          "explanation": "The main human-added greenhouse gas is carbon dioxide, from burning fossil fuels, deforestation and oil and gas use."
        },
        {
          "sourceNumber": 99,
          "prompt": "The effect of increased climate change on agricultural productivity is associated with",
          "options": [
            "land use change and expansion of monoculture farming that yields high productivity.",
            "agroforestry system that increases the mixture of multipurpose trees and crops.",
            "drought that triggers wild fire, which can consume millions of acres of forest.",
            "reduction of available water that leads to decrease in biological resources."
          ],
          "answerIndex": 3,
          "explanation": "Climate change reduces available water through drought and altered rainfall, which lowers crop and other biological production."
        },
        {
          "sourceNumber": 100,
          "prompt": "Which one of the following local community practices in Ethiopia is considered as an environmental action that addresses climate change mitigation? Culture of",
          "options": [
            "respecting humanity that promotes eco-tourism industry",
            "negotiating mechanism that is led by elders to reduce social unrest",
            "planting millions of seedlings following the green legacy initiative",
            "treating different diseases with herbal remedies by traditional healers"
          ],
          "answerIndex": 2,
          "explanation": "Planting millions of seedlings in the Green Legacy initiative is an action that mitigates climate change, because trees absorb CO2."
        }
    ] as BiologyPackageQuestion[],
  },
} as const;
