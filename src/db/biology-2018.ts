import type { Question } from './schema';

export type BiologyPackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const biology2018Packages = {
  'biology-2018-v1': {
    title: 'Biology UEE 2018 · Multiple-Choice Paper',
    year: 2018,
    durationMinutes: 120,
    questions: [
      {
        "sourceNumber": 1,
        "prompt": "Which of the following are the most commonly damaged organs as a result of chronic alcohol consumption?",
        "options": [
          "Brain and liver",
          "Large intestine and sex organs",
          "Stomach and small intestine",
          "Kidney and pancreases"
        ],
        "answerIndex": 0,
        "explanation": "Chronic alcohol use mainly damages the liver (cirrhosis, fatty liver) and the brain (loss of coordination, memory and judgment)."
      },
      {
        "sourceNumber": 2,
        "prompt": "Which one of the following causes of infertility in female when she decided not to have any more children?",
        "options": [
          "Use of blood pressure medications",
          "Pelvic surgery complications",
          "Sterilization of reproductive organ",
          "Fibroid growth around womb"
        ],
        "answerIndex": 2,
        "explanation": "Sterilization (e.g. tubal ligation) is a deliberate procedure that ends fertility, which fits a woman who has decided to have no more children. The other options are medical or accidental causes."
      },
      {
        "sourceNumber": 3,
        "prompt": "Which one of the following factors impairs safe decision making and contribute directly to the increased spread of sexually transmitted diseases (STI)?",
        "options": [
          "Misuse of recreational drugs",
          "Having multiple sexual partners",
          "Inconsistent use of latex condoms",
          "Having no prior history of STI"
        ],
        "answerIndex": 0,
        "explanation": "Misuse of recreational drugs and alcohol impairs judgment and increases risk-taking, so people make unsafe sexual decisions. Multiple partners and inconsistent condom use are risk behaviours, not factors that impair decision making."
      },
      {
        "sourceNumber": 4,
        "prompt": "A 19 years old girl who had unwanted sexual contact and harassed, became very emotional and mentally stressed. Which type of harmful traditional practice did the girl face?",
        "options": [
          "Kidnapping or abduction",
          "Genital mutilation",
          "Gender based violences",
          "Early marriage"
        ],
        "answerIndex": 2,
        "explanation": "Unwanted sexual contact and harassment are gender-based violence. Abduction, genital mutilation and early marriage are different harmful traditional practices."
      },
      {
        "sourceNumber": 5,
        "prompt": "Which one of the following is the correct sequence of sperm formation in human?",
        "options": [
          "Primordial germ cells → primary spermatocyte → secondary spermatocyte → spermatogonia → spermatozoa → spermatids",
          "Primordial germ cells → spermatogonia → primary spermatocyte → Secondary spermatocyte → spermatozoa → spermatids",
          "Germ cells → spermatogonia → spermatozoa → primary spermatocyte → secondary spermatocyte → spermatids",
          "Germ cells → spermatogonia → primary spermatocyte → secondary spermatocyte → spermatids → spermatozoa"
        ],
        "answerIndex": 3,
        "explanation": "Sperm formation: germ cells → spermatogonia → primary spermatocyte → secondary spermatocyte → spermatids → spermatozoa."
      },
      {
        "sourceNumber": 6,
        "prompt": "During the field visit to a forest a student noticed that the population of beetles having short, medium, and long antennae were equally distributed previously. But over several generation, the beetles having medium antenna were significantly reduced and the allele frequencies of the other two groups increased. Which type of natural selection occurred in this beetle population?",
        "options": [
          "Normalizing selection",
          "Disruptive selection",
          "Stabilizing selection",
          "Directional selection"
        ],
        "answerIndex": 1,
        "explanation": "Disruptive selection favours both extremes (short and long antennae) and acts against the intermediate (medium) form."
      },
      {
        "sourceNumber": 7,
        "prompt": "An archeological survey conducted in four different sites revealed fossils of different members of the human family as indicated below.\n\nSite I - Homo habilis\nSite II - Australopithecus africanus\nSite III - Homo sapiens\nSite IV - Homo erectus\n\nFrom the above information, which sequence shows the human family from the most primitive to the advanced?",
        "options": [
          "III, I, IV and II",
          "II, IV, I and III",
          "III, IV, I and II",
          "II, I, IV and III"
        ],
        "answerIndex": 3,
        "explanation": "From most primitive to most advanced: Australopithecus africanus (II) → Homo habilis (I) → Homo erectus (IV) → Homo sapiens (III)."
      },
      {
        "sourceNumber": 8,
        "prompt": "Suppose you have given a codon with base sequences of \"CAA\" which is responsible coding for an amino acid \"glutamine\". After exposure to a mutagenic agent its base sequence is changed to \"CAG\" but this still coding for the same amino acid \"glutamine\". What type of mutation has occurred in the base sequence?",
        "options": [
          "Deletion.",
          "Silent.",
          "Missense",
          "Nonsense"
        ],
        "answerIndex": 1,
        "explanation": "CAA and CAG both code for glutamine, so the base change does not change the amino acid. This is a silent mutation."
      },
      {
        "sourceNumber": 9,
        "prompt": "Suppose the frequency of the dominant allele in a given population is 0.8. What will be the frequency of the heterozygous genotype considering the condition of the Hardy-Weinberg Equilibrium?",
        "options": [
          "0.10",
          "0.60",
          "0.32",
          "0.16"
        ],
        "answerIndex": 2,
        "explanation": "p = 0.8, so q = 0.2. Heterozygotes = 2pq = 2 x 0.8 x 0.2 = 0.32."
      },
      {
        "sourceNumber": 10,
        "prompt": "Which one of the following descriptions is correct about the structures of the nerve system?",
        "options": [
          "Nerve system located in the spinal cord and sense organs are part of the peripheral nerve system.",
          "Nerves in the brain and the spinal cord responsible for motor outputs are part of the central nerve system.",
          "The sensory neurons and the spinal cord constitute the peripheral nerve system.",
          "The central nerve system is composed of brain and parasympathetic nerves."
        ],
        "answerIndex": 1,
        "explanation": "The central nervous system is the brain and spinal cord. The peripheral nervous system is the nerves outside them (including sensory neurons). The spinal cord is not part of the peripheral system, and parasympathetic nerves are not part of the central system."
      },
      {
        "sourceNumber": 11,
        "prompt": "During an experiment a student noticed that doubling the substrate concentration initially increases the rate of reaction, however, the rate remains the same up on addition of extra substrates. Why did this happen? Because the",
        "options": [
          "enzyme's activation energy was lowered.",
          "reaction rate didn't attain the maximum rate.",
          "active site of the enzyme was saturated.",
          "enzymes were partially denatured."
        ],
        "answerIndex": 2,
        "explanation": "At first more substrate means more enzyme-substrate complexes and a faster rate. Once every active site is occupied (saturated), extra substrate cannot raise the rate."
      },
      {
        "sourceNumber": 12,
        "prompt": "What is the main purpose of malting in alcoholic production? To",
        "options": [
          "initiate fermentation of sugars before application of the yeasts",
          "kill spoilage microorganisms that can affect the flavor of the product",
          "remove the fibers in the grain to that interferes with clarification",
          "activate enzymes that hydrolyze starch into monosaccharides"
        ],
        "answerIndex": 3,
        "explanation": "Malting (germinating grain) activates enzymes such as amylase that break starch into fermentable sugars for the yeast."
      },
      {
        "sourceNumber": 13,
        "prompt": "A teacher demonstrated two permanent microscopic glass slides of onion epidermal cells at different stages of cell division. Slide X- was with paired homologous chromosomes arranged at the equator. Slide Y- contained two haploid daughter cells with non-separated sister chromatids. Based on the above information, to which phases and types of cell division do slides X and Y corresponded, respectively?",
        "options": [
          "Metaphase I of meiosis and telophase I of meiosis",
          "Metaphase of mitosis and telophase of mitosis",
          "Metaphase I of meiosis and telophase II of meiosis",
          "Metaphase II of meiosis and telophase II of meiosis"
        ],
        "answerIndex": 0,
        "explanation": "Paired homologous chromosomes lined up at the equator = metaphase I of meiosis. Two haploid cells whose chromosomes still have joined sister chromatids = telophase I of meiosis. (Sister chromatids only separate in meiosis II, and homologous pairs at the equator rule out mitosis.)"
      },
      {
        "sourceNumber": 14,
        "prompt": "Which of the following is the main role of mRNA during protein synthesis?",
        "options": [
          "Assembling the synthesized amino acids into functional proteins.",
          "Bringing the free amino acids located in the cytoplasm to the ribosome.",
          "Bringing the transcribed information from the nucleus to the cytoplasm.",
          "Translating DNA and relocate the information to the cytoplasm."
        ],
        "answerIndex": 2,
        "explanation": "mRNA carries the genetic message transcribed from DNA in the nucleus to the ribosomes in the cytoplasm. tRNA brings amino acids."
      },
      {
        "sourceNumber": 15,
        "prompt": "In a test cross, the genotype of unknown organism cross with",
        "options": [
          "unknown codominant genotype.",
          "homozygous recessive genotype.",
          "homozygous dominant genotype.",
          "heterozygous genotype."
        ],
        "answerIndex": 1,
        "explanation": "A test cross crosses an individual of unknown genotype with a homozygous recessive individual, so the offspring reveal the unknown genotype."
      },
      {
        "sourceNumber": 16,
        "prompt": "Which of the following is necessarily correct about trophic levels in an ecosystem?",
        "options": [
          "Cattles are herbivores positioned in the second trophic level.",
          "Herbivores are in the highest trophic levels in the ecosystem.",
          "Carnivores in the third trophic level do not eat each other.",
          "Omnivores do not eat each other and trophic level doesn't work."
        ],
        "answerIndex": 0,
        "explanation": "Cattle are herbivores (primary consumers) and occupy the second trophic level, after producers. Herbivores are low, not high, in the chain; carnivores can eat each other (e.g. a snake eating a frog)."
      },
      {
        "sourceNumber": 17,
        "prompt": "Which of the following is the correct order of energy flow in an ecosystem",
        "options": [
          "Producer → herbivore → carnivore → sun",
          "Producer → sun → carnivore → herbivore",
          "Sun → decomposers → grass → sheep",
          "Sun → grass → sheep → decomposers"
        ],
        "answerIndex": 3,
        "explanation": "Energy flows one way: Sun → producer (grass) → consumers (sheep) → decomposers."
      },
      {
        "sourceNumber": 18,
        "prompt": "In an ecosystem, organism 'A' is eaten by organism 'B', organism 'B' is eaten by organism 'C', and organism 'C' is eaten by organism 'D'. Based on this hypothetical food chain, which of the following is correct about organism 'B'? It is a/an",
        "options": [
          "producer.",
          "carnivore.",
          "herbivore.",
          "omnivore."
        ],
        "answerIndex": 2,
        "explanation": "A is the producer, so B eats a producer and is a primary consumer (herbivore)."
      },
      {
        "sourceNumber": 19,
        "prompt": "Which one of the following processes are involved in water cycle?",
        "options": [
          "Transpiration, oxidation, condensation, sedimentation and weathering",
          "Evaporation, combustion, assimilation, sedimentation and leaching",
          "Transpiration, combustion, percolation, precipitation and feeding",
          "Evaporation, transpiration, condensation, precipitation and runoff"
        ],
        "answerIndex": 3,
        "explanation": "The water cycle involves evaporation, transpiration, condensation, precipitation and runoff. Combustion, oxidation and assimilation belong to other cycles."
      },
      {
        "sourceNumber": 20,
        "prompt": "Global warming is mainly related to which of the following cycles?",
        "options": [
          "Nitrogen",
          "Carbon",
          "Phosphorus",
          "Water"
        ],
        "answerIndex": 1,
        "explanation": "Global warming is mainly caused by excess CO2 and other carbon gases, so it relates to the carbon cycle."
      },
      {
        "sourceNumber": 21,
        "prompt": "Which one of the following procedures demonstrate the correct sequence of events that happen during replication a bacteriophage?",
        "options": [
          "Attachment → entry of virions → synthesis of new molecules → assembly → release",
          "Synthesis of new molecules → attachment → entry of virions → assembly → release",
          "Entry of virions → attachment → assembly → synthesis of new molecules → release",
          "Attachment → synthesis of new molecules → entry of virions → assembly → release"
        ],
        "answerIndex": 0,
        "explanation": "Bacteriophage replication (lytic cycle): attachment → entry (injection) of genetic material → synthesis of new phage parts → assembly → release."
      },
      {
        "sourceNumber": 22,
        "prompt": "A student sterilized culture media, hospital needles for disposal and blood serum using different sterilization techniques. At the end of the experiment, she confirmed that all of the sterilized materials were germ free. Which sterilization techniques were used by the student, respectively?",
        "options": [
          "Moist heat sterilization, incineration and intermittent sterilization",
          "Tyndallization, dry heat sterilization and incineration",
          "Low temperature pasteurization, hot air oven and disinfection",
          "Hot air oven, intermittent sterilization and flaming"
        ],
        "answerIndex": 0,
        "explanation": "Culture media are sterilized with moist heat, hospital needles for disposal are burned (incineration), and blood serum is heat-sensitive, so intermittent (low-temperature, repeated) sterilization is used."
      },
      {
        "sourceNumber": 23,
        "prompt": "Which one of the following is correct regarding anabolic and catabolic pathways? Anabolic pathways",
        "options": [
          "provide raw materials for catabolic reactions whereas catabolic pathways use it to make larger molecules.",
          "involve enzymes for chemical reactions whereas catabolic pathways use chemical catalysts.",
          "occur in mitochondria whereas the catabolic pathways occur in the chloroplasts.",
          "needs energy to synthesize macromolecules whereas catabolic pathways release energy from breakdown of molecules."
        ],
        "answerIndex": 3,
        "explanation": "Anabolic pathways build macromolecules and need energy. Catabolic pathways break molecules down and release energy."
      },
      {
        "sourceNumber": 24,
        "prompt": "Which one of the following statements correctly describes the reduction stage of the Calvin cycle?",
        "options": [
          "Formation of the ribulose-1,5-bisphosphate acceptor",
          "Formation of glucose from glyceraldehyde-3-phosphate",
          "Combination of carbon dioxide to ribulose-1,5-bisphosphate",
          "Combination of 3-phosphoglyceric acid with carbon dioxide"
        ],
        "answerIndex": 1,
        "explanation": "In the reduction stage 3-PGA is reduced using ATP and NADPH to glyceraldehyde-3-phosphate (G3P), which is then used to form glucose. Fixation of CO2 and regeneration of RuBP are the other stages."
      },
      {
        "sourceNumber": 25,
        "prompt": "If a plant is placed in a highly controlled environment where light is available but very limited CO2, what will happen to Light dependent and light independent reactions of the photosynthesis?",
        "options": [
          "the light-dependent light- reaction will stop producing oxygen, but light independent reaction will continue producing glucose.",
          "Both the light-independent and light-dependent reaction will stop immediately.",
          "The light independent reactions will continue while light dependent reaction will cease.",
          "The light dependent reaction produces ATP and NADPH while the light independent reaction will consume ATP."
        ],
        "answerIndex": 3,
        "explanation": "With light but very little CO2, the light-dependent reactions can still make ATP and NADPH. Limited CO2 restricts the Calvin cycle (light-independent reactions), because CO2 fixation is slowed, so less ATP and NADPH is used and less glucose is made. The light reactions are not the ones that stop immediately."
      },
      {
        "sourceNumber": 26,
        "prompt": "The ministry of Agriculture provided selected fish species for the farmers to introduce into two different ponds. Pond 1, had limited resources available, while pond II had unlimited resources. What types of growth patterns would be expected in the two ponds after a year?",
        "options": [
          "The growth curves in both pond I and pond II would be J-shaped.",
          "Pond I would exhibit exponential growth, while pond II a logistic growth.",
          "The growth rate curve for pond I would be J-shaped, while for pond II it would be S-shaped.",
          "Pond I would exhibit logistic growth, while pond II an exponential growth."
        ],
        "answerIndex": 3,
        "explanation": "Limited resources give logistic (S-shaped) growth, because growth levels off at the carrying capacity. Unlimited resources give exponential (J-shaped) growth."
      },
      {
        "sourceNumber": 27,
        "prompt": "Which one of the following options correctly differentiates renewable and non-renewable resources?",
        "options": [
          "Non-renewable resources are not susceptible to depletion due to over used while renewable resources can be depleted.",
          "The quantity of renewable resources is not affected by human consumption while non-renewable resources is affected.",
          "The rate of consumption of renewable resources exceeds its rate of recovery while non-renewable resources is lower.",
          "Renewable resources can be exhausted after continuous utilization while non renewable resources can't."
        ],
        "answerIndex": 1,
        "explanation": "Best option. Renewable resources are replaced naturally, so their quantity is much less affected by human use, while non-renewable stocks shrink as they are used. Note that renewable resources can still be depleted if they are consumed faster than they can recover."
      },
      {
        "sourceNumber": 28,
        "prompt": "Which one of the following is correct about the conservation mechanism of wild life?",
        "options": [
          "Controlled wildlife hunting areas can't be considered one of the conservation mechanisms.",
          "Wild life conservation is selective protection of a species with economic significances and eliminating less valued species.",
          "Indigenous practices relay on the use of taboos for conservation of plants.",
          "Modern practices relay on growing invasive plants in mountainous area in order to prevent soil erosion."
        ],
        "answerIndex": 2,
        "explanation": "Indigenous communities protect plants through taboos and sacred places. Controlled hunting areas are a conservation measure, and conservation is not selective or based on invasive plants."
      },
      {
        "sourceNumber": 29,
        "prompt": "Why are the chlorofluorocarbons considered to be the major cause of ozone layer depletion? Because they",
        "options": [
          "cause chemical reactions that break down ozone molecules.",
          "react with hydrogen ions to form hydrochloric acids in the ozone layer.",
          "increase the ozone's ultraviolet radiation-absorbing capacity.",
          "prevent the formation of catalytic cycle of chlorine to form ozone layer."
        ],
        "answerIndex": 0,
        "explanation": "CFCs release chlorine atoms in the stratosphere, and these atoms repeatedly break ozone molecules down."
      },
      {
        "sourceNumber": 30,
        "prompt": "This item is based on the following given list of conservation method of plants.\n\n1) Relying on taboos for using some plant species\n2) Establishing botanical gardens to maintain endangered species\n3) Use of sacred places for protection of plants\n4) Traditional agroforestry system practices\n5) Use of preserving seeds in a genes bank\n\nBased on the above information, which alternatives contains only indigenous knowledge?",
        "options": [
          "2, 3 and 5",
          "1, 3 and 4",
          "1, 2 and 5",
          "2, 3 and 4"
        ],
        "answerIndex": 1,
        "explanation": "Indigenous knowledge includes taboos, sacred places and traditional agroforestry (1, 3, 4). Botanical gardens and gene banks are modern, scientific methods."
      },
      {
        "sourceNumber": 31,
        "prompt": "Which ions should enter the presynaptic and postsynaptic nerve cells in order for a nerve impulse to cross the synaptic cleft, respectively?",
        "options": [
          "Sodium and calcium ions",
          "Calcium and potassium ions.",
          "Sodium and potassium ions",
          "Calcium and sodium ions"
        ],
        "answerIndex": 3,
        "explanation": "Calcium ions enter the presynaptic terminal and trigger neurotransmitter release. The transmitter then opens channels that let sodium ions enter the postsynaptic cell."
      },
      {
        "sourceNumber": 32,
        "prompt": "While cooking a pancake, a girl accidentally touched the hot part of the plate and immediately withdrew her hand. Which one of the following impulse pathways shows the correct sequence of events during response to this stimulus?",
        "options": [
          "Receptor → interneuron → brain → motor neuron → effector",
          "Receptor → sensory neuron → spinal cord → motor neuron → effector",
          "Receptor → interneuron → spinal cord → motor neuron → effector",
          "Receptor → motor neuron → sensory neuron → brain → effector"
        ],
        "answerIndex": 1,
        "explanation": "A reflex arc is: receptor → sensory neuron → spinal cord (integration) → motor neuron → effector (muscle). The brain is not needed for a withdrawal reflex."
      },
      {
        "sourceNumber": 33,
        "prompt": "Which of the following is the main functions of hypodermis? It",
        "options": [
          "produces skin pigment known as melanin.",
          "provides a waterproof barrier and produces keratin.",
          "serves as an insulation and energy storage.",
          "protects entry of pathogenic microorganisms."
        ],
        "answerIndex": 2,
        "explanation": "The hypodermis (subcutaneous layer) is made of fat and connective tissue, so it insulates the body and stores energy."
      },
      {
        "sourceNumber": 34,
        "prompt": "Which of the following eye structure and its function is correctly matched?",
        "options": [
          "Sclera - physically supports the internal structures of the eyes",
          "Cornea - provides nourishment to the inner parts of the eyes",
          "Iris - controls the diameter of the lens by attaching to its opposite ends",
          "Pupil - controls the iris muscles to adjust the light into the eyes"
        ],
        "answerIndex": 0,
        "explanation": "The sclera is the tough white outer coat that protects and supports the eyeball. The cornea refracts light, the iris controls pupil size, and the pupil is the opening."
      },
      {
        "sourceNumber": 35,
        "prompt": "If you are spinning in a chair and instantly stop, you feel a sensation of imbalance. What does this explain?",
        "options": [
          "Fluids in the semicircular canals continues to moving and the sensory hairs also bend for signaling.",
          "Fluids in the sacculus and utriculus move irregularly leading to false motion.",
          "Fluids in the semicircular canals stop moving, but the sensory hairs continue signaling.",
          "Fluid in the ampullae continues to move but the sensory hairs signaling stops."
        ],
        "answerIndex": 0,
        "explanation": "After you stop spinning, the fluid in the semicircular canals keeps moving and keeps bending the sensory hair cells, so the brain still signals rotation and you feel dizzy."
      },
      {
        "sourceNumber": 36,
        "prompt": "Which of the following correctly describes the process of Kreb's cycle? It begins with combination of acetyl-CoA with",
        "options": [
          "oxaloacetate and ends with regeneration of oxaloacetate.",
          "oxaloacetate and ends with generation of citric acids.",
          "pyruvate and ends with generation of citric acids.",
          "pyruvate and ends with regeneration of oxaloacetate."
        ],
        "answerIndex": 0,
        "explanation": "The Krebs cycle begins when acetyl-CoA combines with oxaloacetate to form citrate. The cycle ends by regenerating oxaloacetate."
      },
      {
        "sourceNumber": 37,
        "prompt": "How many net ATP molecules are produced from two glucose molecules assuming that only glycolysis is occurred due to shortage of oxygen?",
        "options": [
          "2",
          "4",
          "34",
          "36"
        ],
        "answerIndex": 1,
        "explanation": "Glycolysis gives a net of 2 ATP per glucose. Two glucose molecules give 2 x 2 = 4 ATP."
      },
      {
        "sourceNumber": 38,
        "prompt": "This item is based on the following table that shows complete oxidation of one glucose molecule in eukaryotic cells.\n\nNo | Substrate level phosphorylation | Oxidative phosphorylation\nI | Takes place in the cytoplasm | Takes place in the matrix of mitochondria\nII | Produces a total of 4 ATP molecules | Produces a total of 36 ATP molecules\nIII | Happens in the presence as well as absence of oxygen | Happens only in the presence of oxygen\nIV | ATP generation depends on high energy molecules | ATP generation depend on proton gradient\n\nWhich alternative contains the numbers corresponding to the correct comparison between the substrate level and oxidative phosphorylation?",
        "options": [
          "II and III",
          "III and IV",
          "I and IV",
          "I and II"
        ],
        "answerIndex": 1,
        "explanation": "III and IV are correct. III: substrate-level phosphorylation happens with or without oxygen, while oxidative phosphorylation needs oxygen. IV: substrate-level uses high-energy molecules, while oxidative uses the proton gradient. I and II are incorrect, because oxidative phosphorylation occurs on the inner mitochondrial membrane and substrate-level yields only 4 ATP in total."
      },
      {
        "sourceNumber": 39,
        "prompt": "Four groups of students debated on the theories of the origin of life as indicated blow. Group I - Explained the idea that the source of life on Earth was resistant spores from other planets. Group II - Supported the idea that life started on earth as a result of divine intervention. Group III - Supported the idea that life has no beginning or an end. Group IV - Explained that life on earth began through chemical reactions. Based on the above information, which theories were presented and debated on by group I, II, III and IV students, respectively?",
        "options": [
          "Eternity of life, biochemical origin, abiogenesis and spontaneous generation",
          "Abiogenesis, special creationism, cosmozoan and eternity of life",
          "Cosmozoan, special creationism, eternity of life and biochemical origin",
          "Biochemical origin, special creationism, cosmozoan and eternity of life"
        ],
        "answerIndex": 2,
        "explanation": "Group I: cosmozoan (panspermia). Group II: special creationism. Group III: eternity of life. Group IV: biochemical origin."
      },
      {
        "sourceNumber": 40,
        "prompt": "Which one of the following statements explains how comparative anatomy provides evidence for evolution? Organisms having",
        "options": [
          "different vestigial organs had evolved from the same ancestor.",
          "pentadactyl limbs had evolved from a common ancestor.",
          "analogous structure had shared a common ancestor.",
          "the same structures but different functions had evolved from different ancestors."
        ],
        "answerIndex": 1,
        "explanation": "Homologous structures, such as the pentadactyl (five-digit) limbs of vertebrates, show common ancestry. Analogous structures do not."
      },
      {
        "sourceNumber": 41,
        "prompt": "Two modern food processing companies use microorganisms in different ways. Company I - produces high quality yogurt using Lactobacillus Company II - produces bread by adding yeast to the dough Which biotechnological role is shared by both companies?",
        "options": [
          "Increasing the yield but decreasing quality of the products",
          "Improving test and texture through fermentation",
          "Preventing spoilage completely in all condition",
          "Preserving the products without refrigerator"
        ],
        "answerIndex": 1,
        "explanation": "Both yogurt (Lactobacillus) and bread (yeast) rely on fermentation, which improves taste and texture."
      },
      {
        "sourceNumber": 42,
        "prompt": "Which of the following sets of benefits can be gained from transgenic organisms?",
        "options": [
          "Increased feed utilization, decreased prolificacy and increased meat quality",
          "High quality hair, increased susceptibility to disease and increased reproductive performance",
          "High quality fiber, increased growth rate and improved milk composition",
          "Increased genetic diversity, improved carcass composition and susceptibility to diseases"
        ],
        "answerIndex": 2,
        "explanation": "Transgenic animals are engineered for better fibre, faster growth and improved milk composition. Reduced disease resistance or genetic diversity are not benefits."
      },
      {
        "sourceNumber": 43,
        "prompt": "Which one of the following is correct about bioremediation? It is the use of",
        "options": [
          "genetically modified microbes to extract minerals from their ores.",
          "transgenic bacterium to improve growth rate and yield of crop.",
          "microbes to detoxify pollutants from the environments.",
          "fungi to eliminate insects that devastate food crops."
        ],
        "answerIndex": 2,
        "explanation": "Bioremediation uses microbes to detoxify or degrade pollutants in the environment."
      },
      {
        "sourceNumber": 44,
        "prompt": "Which of the following is the correct sequences of events of bacterial reproduction by binary fission?",
        "options": [
          "Invagination of cell wall and membrane → Replication of DNA → formation of cross wall → two different cells",
          "Invagination of cell wall and membrane → Replication of DNA → formation of cross wall → two identical cells",
          "Replication of DNA → invagination of cell wall and membrane formation of cross wall → two different cells",
          "Replication of DNA → invagination of cell wall and membrane → formation of cross wall → two identical cells"
        ],
        "answerIndex": 3,
        "explanation": "Binary fission: DNA replicates → the cell wall and membrane invaginate → a cross wall forms → two genetically identical cells."
      },
      {
        "sourceNumber": 45,
        "prompt": "A student placed a piece of bread in moist environment and after a few days he observed the growth of a fuzzy organism on the bread. How did the organism obtain nutrients required for its growth? By",
        "options": [
          "hydrolyzing organic matter intracellularly and transporting it",
          "directly ingesting the organic matter using phagocytosis",
          "decomposing the nutrient extracellularly and absorbing it",
          "synthesizing organic molecules using light energy"
        ],
        "answerIndex": 2,
        "explanation": "Moulds (fungi) are decomposers. They secrete enzymes onto the food (extracellular digestion) and then absorb the nutrients."
      },
      {
        "sourceNumber": 46,
        "prompt": "This item is based on the following table that shows the functions of hormones produced by different endocrine glands.\n\nNo | Parathyroid gland | Pituitary gland | Adrenal gland\nI | Increases water reabsorption from kidney tubules | Stimulates reabsorption of calcium in kidneys | Responsible for vasoconstriction in skin\nII | Enhances the absorption of glucose into liver cells | Responsible for the absorption of vitamin D | Promotes contraction of myometrium\nIII | Promotes the release of milk | Responsible for the release of calcium ions from bones | Promotes generation of glucose during fasting\n\nWhich alternative contains the numbers with the correct functions of the hormones in the above table?",
        "options": [
          "I and III",
          "I and II",
          "II and III",
          "II"
        ],
        "answerIndex": 0,
        "explanation": "The answer is A (rows I and III), but the gland headings in the table appear swapped: the first column should be pituitary and the second parathyroid. Row I: ADH (pituitary) raises water reabsorption, parathyroid hormone raises calcium reabsorption in the kidneys, and adrenaline causes skin vasoconstriction. Row III: prolactin/oxytocin (pituitary) release milk, PTH releases calcium from bones, and cortisol (adrenal) generates glucose during fasting. Row II is incorrect."
      },
      {
        "sourceNumber": 47,
        "prompt": "In a hot summer, a person's body temperature rises above the normal level. Which pair of physiological thermoregulatory mechanisms adjust the body to the normal state?",
        "options": [
          "Shivering and vasoconstriction",
          "Sweating and vasoconstriction",
          "Sweating and vasodilation",
          "Shivering and vasodilation"
        ],
        "answerIndex": 2,
        "explanation": "Sweating cools the body by evaporation, and vasodilation brings blood near the skin so heat is lost. Shivering and vasoconstriction conserve heat."
      },
      {
        "sourceNumber": 48,
        "prompt": "Which one of the following statements defines climate change? It refers to",
        "options": [
          "a systematic change in the atmosphere over a long period.",
          "the static weather change of an environment in a year.",
          "the daily weather change of a specific environment.",
          "a short-term change in the temperature of an environment."
        ],
        "answerIndex": 0,
        "explanation": "Climate change is a systematic, long-term change in climate patterns (usually decades or more). Short-term changes are weather."
      },
      {
        "sourceNumber": 49,
        "prompt": "An environmental impact assessment study was conducted in three countries to determine the contribution of human activities to the greenhouse effects. Country I - Extensive use of industrial fertilizers for agriculture Country II - Large scale use of rice paddies for agriculture Country III - Huge amount of fossil fuel combustion for electricity Based on the above information, which types of greenhouse gases were produced by country I, II, and III, respectively?",
        "options": [
          "Sulfur hexafluoride, methane and nitrous oxide",
          "Hydrofluorocarbon, carbon dioxide and methane",
          "Nitrous oxide, methane and carbon dioxide",
          "Methane, carbon dioxide and nitrous oxide"
        ],
        "answerIndex": 2,
        "explanation": "Fertilizers release nitrous oxide, rice paddies release methane, and burning fossil fuels releases carbon dioxide."
      },
      {
        "sourceNumber": 50,
        "prompt": "Which one of the following statements explains the United Nations Framework Convention on Climate change? It is an agreement that",
        "options": [
          "prohibits dangerous human interference with climate system.",
          "obliges the industrialized nations to reduce their greenhouse gas emissions by half.",
          "forces developing countries to reduce their greenhouse gas emissions by 5%.",
          "provides permission for the developed countries to invest low carbon projects in the poorer countries."
        ],
        "answerIndex": 0,
        "explanation": "The UNFCCC aims to stabilize greenhouse gas concentrations at a level that prevents dangerous human interference with the climate system. The Kyoto Protocol set the binding reductions."
      },
      {
        "sourceNumber": 51,
        "prompt": "It is hoped that students gained a knowledge and skill after learning how to demonstrate water transport in plants using a simple experiment. Through which of the following the knowledge and skill be applied in a real life?",
        "options": [
          "Regularly watering household plants during high humid day",
          "Putting garden plants under shade to reduce transpiration",
          "Removing broader leaves of a plant to increase transpiration rate",
          "Cutting stems diagonally to increase the surface area for water flow"
        ],
        "answerIndex": 1,
        "explanation": "Water is lost by transpiration, so putting plants in shade reduces transpiration and water loss."
      },
      {
        "sourceNumber": 52,
        "prompt": "Suppose you have a potted growing seedling in your house and you want it to be straight both its shoot and root while it is growing. This can be achieved by",
        "options": [
          "adding water to all sides of it, place it near the window where there is adequate shade putting it inside a rotating instrument.",
          "adding water to one side of it, and place it away from the window where there is bright light.",
          "placing it away from the window where there is bright light, add water to all sides and putting it in a rotating instrument.",
          "placing it in a shady area near the window inside a rotating instrument, and water it from all sides."
        ],
        "answerIndex": 2,
        "explanation": "To keep the shoot and root straight, remove one-sided light by keeping the plant away from the bright window, give water on all sides, and rotate it (clinostat). Rotating the plant helps reduce directional growth responses (phototropism and gravitropism)."
      },
      {
        "sourceNumber": 53,
        "prompt": "Which one of the following molecules is organic?",
        "options": [
          "Hydrogen sulfide",
          "Water",
          "Sodium chloride",
          "Enzymes"
        ],
        "answerIndex": 3,
        "explanation": "Organic molecules contain carbon and hydrogen and are made by living things. Enzymes are proteins; water, H2S and NaCl are inorganic."
      },
      {
        "sourceNumber": 54,
        "prompt": "Which one of the following nutrients is correctly matched with its primary role to the human body?",
        "options": [
          "Nucleic acid - maintain body temperature",
          "Lipids - body heat reserve",
          "Carbohydrate - body building",
          "Protein - immediate energy source"
        ],
        "answerIndex": 1,
        "explanation": "Lipids store energy and insulate the body, so they act as a body heat reserve. Carbohydrates give immediate energy, proteins are for body building, and nucleic acids store genetic information."
      },
      {
        "sourceNumber": 55,
        "prompt": "Which one of the following statements is correct about phospholipid?",
        "options": [
          "It is a structural component of the cell membrane.",
          "the primary source of energy for most organisms.",
          "a component of the nucleic acids, hormone and enzyme.",
          "unique to human, animal and plant cells."
        ],
        "answerIndex": 0,
        "explanation": "Phospholipids form the bilayer of the cell membrane."
      },
      {
        "sourceNumber": 56,
        "prompt": "Which of the following shows a pair of 'pure' and its applied subfields of biology?",
        "options": [
          "Anatomy - poultry",
          "Botany - plant breeding",
          "Microbiology - horticulture",
          "Zoology - forestry"
        ],
        "answerIndex": 1,
        "explanation": "Botany is a pure science, and plant breeding is its applied field. Anatomy, microbiology and zoology are paired with fields that don't match them (poultry, horticulture, forestry)."
      },
      {
        "sourceNumber": 57,
        "prompt": "Which of the following clearly shows the differences between flowering and non-flowering plants? Flowering plants have",
        "options": [
          "fruits, but non-flowering plants do not have.",
          "seeds while non-flowering plants do not have.",
          "true roots, stem and leaves, but non-flowering plants do not have.",
          "vascular bundle while non-flowering plants do not have."
        ],
        "answerIndex": 0,
        "explanation": "Only flowering plants (angiosperms) produce flowers and fruits. Non-flowering plants such as gymnosperms also have seeds, and ferns have vascular tissue."
      },
      {
        "sourceNumber": 58,
        "prompt": "This item is based on the following diagram of parts of a flower.\nIn the diagram, which part of a flower is represented by letter A?",
        "options": [
          "Sepal",
          "Anther",
          "Ovule",
          "Pollen tube"
        ],
        "answerIndex": 1,
        "explanation": "Letter A points to the anther, the pollen-bearing tip of the stamen.",
        "figure": "/biology-2018/figures/q58.png"
      },
      {
        "sourceNumber": 59,
        "prompt": "From which structure does the seed embryo obtain food until it forms leaf and manufacture its own food?",
        "options": [
          "Plumule and epicotyl",
          "Radicle and plumule",
          "Cotyledon and endosperm",
          "Seed coat and hypocotyl"
        ],
        "answerIndex": 2,
        "explanation": "The embryo is fed by the cotyledon (dicots) and endosperm (monocots) until the first leaves can photosynthesize."
      },
      {
        "sourceNumber": 60,
        "prompt": "Which one of the following statements is INCORRECT about seed dispersal?",
        "options": [
          "Water is the main seed dispersal agent for seeds that are covered with hard seed coats.",
          "Different seed dispersal mechanisms ensure plant distribution across wide areas because plants are sessile.",
          "Seed dispersal is necessary to avoid overcrowding and biological competitions between growing seedlings.",
          "The mechanism of seed dispersal is related to the structural adaptations and overall nature of seeds."
        ],
        "answerIndex": 0,
        "explanation": "This is the incorrect statement. Water disperses buoyant, waterproof seeds such as coconut, and hard seed coats are not what makes water the main agent. The other three statements are true."
      },
      {
        "sourceNumber": 61,
        "prompt": "If you are asked to write the taxonomic hierarchy of modern human being from the kingdom downwards, what will be the correct sequence the taxon?",
        "options": [
          "Animalia → Chordata → Mammalia → Primata → Hominidae → Homo → Homo sapiens",
          "Animalia → Primata → Mammalia → Chordata → Hominidae → Homo → Homo sapiens",
          "Animalia → Mammalia → Chordata → Hominidae → Primata → Homo → Homo sapiens",
          "Animalia → Hominidae → Mammalia → Primata → Homo → Chordata"
        ],
        "answerIndex": 0,
        "explanation": "Taxonomic hierarchy for humans: Kingdom Animalia → Phylum Chordata → Class Mammalia → Order Primates → Family Hominidae → Genus Homo → species Homo sapiens."
      },
      {
        "sourceNumber": 62,
        "prompt": "Which one of the following statements correctly presents the importance of biological classification? It",
        "options": [
          "is an ancient science with limited practical relevance today.",
          "increases energy and time to study the evolution of organisms.",
          "avoids confusion by giving names based on local languages.",
          "allows biologists to study the relationship between organisms."
        ],
        "answerIndex": 3,
        "explanation": "Classification organizes organisms into groups, which helps biologists study the relationships between them."
      },
      {
        "sourceNumber": 63,
        "prompt": "Which of the following is INCORRECT about an organism classified under the kingdom Protista? It is",
        "options": [
          "animal or plant like.",
          "an archaeon or a bacterium.",
          "an autotroph or a heterotroph.",
          "morphologically simple or complex."
        ],
        "answerIndex": 1,
        "explanation": "Protists are eukaryotes. Archaea and bacteria are prokaryotes, so the statement is incorrect."
      },
      {
        "sourceNumber": 64,
        "prompt": "All of the following are organelles located in the cytoplasm of a eukaryotic cell EXCEPT",
        "options": [
          "endoplasmic reticulum.",
          "ribosome.",
          "plasma membrane.",
          "nucleus."
        ],
        "answerIndex": 3,
        "explanation": "The endoplasmic reticulum and ribosomes are cytoplasmic organelles. The nucleus is enclosed in its own envelope and is not located in the cytoplasm. (The plasma membrane is the cell boundary, not an organelle.)"
      },
      {
        "sourceNumber": 65,
        "prompt": "Which one of the following subcellular structures is found in both animal and plant cells?",
        "options": [
          "Ribosome",
          "Plastid",
          "Chloroplast",
          "Cell wall"
        ],
        "answerIndex": 0,
        "explanation": "Ribosomes are present in all cells. Plastids, chloroplasts and the cell wall are found only in plants."
      },
      {
        "sourceNumber": 66,
        "prompt": "Which one the following end products of digestion move initially into the lacteals for absorption?",
        "options": [
          "Medicines and alcohol",
          "Fatty acids and glycerol",
          "Water and vitamins",
          "Glucose and amino acids"
        ],
        "answerIndex": 1,
        "explanation": "Fatty acids and glycerol are absorbed into the lacteals (lymph vessels) in the villi. Glucose and amino acids go into blood capillaries."
      },
      {
        "sourceNumber": 67,
        "prompt": "Pulmonary circulation differs from systemic circulation in that it is a circulation that",
        "options": [
          "takes place between the heart and the lungs.",
          "supplies oxygenated blood to the rest body parts.",
          "carries deoxygenated blood via pulmonary vein.",
          "pumps blood to the wall of lungs via coronary artery."
        ],
        "answerIndex": 0,
        "explanation": "Pulmonary circulation runs between the heart and the lungs, while systemic circulation supplies the rest of the body. Pulmonary veins carry oxygenated blood."
      },
      {
        "sourceNumber": 68,
        "prompt": "Which of the following is a common and universal practice regarding blood transfusion?",
        "options": [
          "The donors must be a close relative of the recipient to avoid any potential serious reactions.",
          "Analyzing the donor's family background and nutritional status so far.",
          "The genetic background of the donor must be checked against the recipients.",
          "Blood group compatibility has to be confirmed before transfusion."
        ],
        "answerIndex": 3,
        "explanation": "Blood group compatibility (ABO and Rh) must be confirmed before transfusion to avoid agglutination."
      },
      {
        "sourceNumber": 69,
        "prompt": "Which one of the following statements is correct about Rh incompatibility? It refers to the",
        "options": [
          "absence of an agglutination when 'O' blood type is donated to all other blood types.",
          "condition when an erythrocyte has neither the 'A' nor the 'B' antigen.",
          "Rh mother's antibodies attack the red blood cells of an Rh+ fetus.",
          "agglutination of blood from two sources with regard to the 'A' and 'B' antigens on erythrocytes."
        ],
        "answerIndex": 2,
        "explanation": "Rh incompatibility happens when an Rh-negative mother's antibodies attack the red blood cells of an Rh-positive fetus."
      },
      {
        "sourceNumber": 70,
        "prompt": "Which one of the following shows a correct match between the component and function of the human lymphatic system?",
        "options": [
          "Lymphatic vessels - transport fluid to the body tissues",
          "Lymphatic trunk - collects and fight pathogens",
          "Lymph - transport white blood cells",
          "Lymph nodes - produces and transport red blood cells"
        ],
        "answerIndex": 2,
        "explanation": "Lymph contains lymphocytes (white blood cells) and carries them around the body. Lymph vessels return fluid to the blood, and lymph nodes filter lymph and fight pathogens."
      },
      {
        "sourceNumber": 71,
        "prompt": "Which one of the following options contains a pair of innate and acquired animal behaviors?",
        "options": [
          "Insight learning in monkeys and sensitization in sea slug",
          "Nest-building in birds and habituation in prairie dogs",
          "Opening of mouth in chicks and honeybees dancing",
          "Web making in spiders and honeybees dancing"
        ],
        "answerIndex": 1,
        "explanation": "Nest-building in birds is innate. Habituation in prairie dogs is a learned (acquired) behaviour."
      },
      {
        "sourceNumber": 72,
        "prompt": "How is the process of osmoregulation linked to sugar regulation or vice versa in humans?",
        "options": [
          "If hormonal problems affect blood sugar level, intake of more electrolytes and water solve the problem.",
          "Both osmoregulation and sugar regulation are dependent of external condition.",
          "When the kidneys malfunction, both osmoregulation and sugar regulation are affected.",
          "When there is excess water in the body, osmoregulation removes it irrespective blood sugar level."
        ],
        "answerIndex": 2,
        "explanation": "Best option, but it is a loose link. The kidneys regulate water and salt balance (osmoregulation) and also reabsorb glucose, so kidney malfunction can disturb both. The two systems are also linked in diabetes, where high blood sugar pulls water into the urine. Kidney dysfunction does not affect sugar regulation in the same way in every case, but this is the closest option."
      },
      {
        "sourceNumber": 73,
        "prompt": "Which one of the following statements correctly describes how enzymes speed up the rate of chemical reactions? By",
        "options": [
          "increasing the concentrations of reactants and speeding the reaction",
          "being part of the reactants and product in a reaction",
          "decreasing the collision between substrate and enzyme",
          "lowering the energy of reactants required to react more easily"
        ],
        "answerIndex": 3,
        "explanation": "Enzymes speed up reactions by lowering the activation energy, so the reaction needs less energy to proceed."
      },
      {
        "sourceNumber": 74,
        "prompt": "Assume that a protein has many binds and twists due to interaction between the side chain groups of amino acids to gain maximum stability. To which structure this protein belongs?",
        "options": [
          "Tertiary structure",
          "Primary structure",
          "Quaternary structure",
          "Secondary structure"
        ],
        "answerIndex": 0,
        "explanation": "Folding of the whole polypeptide through interactions between amino acid side chains is the tertiary structure."
      },
      {
        "sourceNumber": 75,
        "prompt": "What happens following a successful enzyme-substrate binding?",
        "options": [
          "Formation of an enzyme-substrate complex.",
          "The substrate will become more stable.",
          "Loss of the molecular structure of the active site.",
          "The activation energy of the reaction will be raised."
        ],
        "answerIndex": 0,
        "explanation": "After binding, an enzyme-substrate complex forms, which then goes on to form products."
      },
      {
        "sourceNumber": 76,
        "prompt": "When an individual underwent medical checkup, his overall condition is judged normal except that he is extremely cold-sensitive and has abnormally a dry skin. To which of the following macromolecules the problem most likely related while keeping all other factors normal?",
        "options": [
          "Glycogen",
          "Carbohydrates",
          "Lipids",
          "Nucleic acids"
        ],
        "answerIndex": 2,
        "explanation": "Lipids (the fat layer) insulate the body and keep skin oily, so a lipid problem would cause cold sensitivity and dry skin."
      },
      {
        "sourceNumber": 77,
        "prompt": "A sequence of events that take place in a parent cell as a means of distributing genetic material to form daughter cells is",
        "options": [
          "cell signal",
          "cell aging.",
          "cell cycle.",
          "cell movement."
        ],
        "answerIndex": 2,
        "explanation": "The cell cycle is the series of events in a cell leading to the distribution of genetic material and division into daughter cells."
      },
      {
        "sourceNumber": 78,
        "prompt": "Which one of the following statements is correct about the process of digestion in humans? It involves",
        "options": [
          "enzyme and secretions that best works at common optimum pH.",
          "mechanical breakdown of larger molecules in the duodenum.",
          "mechanical breakdown of carbohydrates into maltose in the small intestine.",
          "breaks down large food molecules into absorbable end products."
        ],
        "answerIndex": 3,
        "explanation": "Digestion breaks large food molecules down into small molecules that can be absorbed."
      },
      {
        "sourceNumber": 79,
        "prompt": "This item is based on the table below that compares meiosis and mitosis.\n\nNo | Meiosis | Mitosis\n1 | Occurs during sexual reproduction to produce genetically unique daughter cells | Occurs during asexual reproduction to produce genetically identical daughter cells\n2 | Ends with four daughter cells that maintains parental chromosome | Ends with two daughter cell reducing parental chromosome by half\n3 | The process starts with replication of DNA at interphase phase | The process starts with replication of DNA at interphase stage\n4 | Serve as a means to provide evidence for evolution | Serve as means of reproduction, repair and growth\n\nFrom the above table, which rows correctly compare the process of meiosis and mitosis?",
        "options": [
          "1, 2 and 3",
          "1, 3 and 4",
          "2, 3 and 4",
          "1, 2 and 4"
        ],
        "answerIndex": 1,
        "explanation": "Row 1 is correct. Row 2 is incorrect, because meiosis gives four cells with half the chromosomes and mitosis keeps the parental number. Row 3 is correct, since both begin with DNA replication in interphase. Row 4 is correct, because meiosis creates variation (evidence for evolution) and mitosis serves growth and repair."
      },
      {
        "sourceNumber": 80,
        "prompt": "What is the role of the microvilli in the wall of the small intestine? Because it",
        "options": [
          "specifically adapted to transport lipid digestive end products.",
          "increases the surface area for absorption of nutrients.",
          "secretes bile to facilitate fat digestion and absorption.",
          "produces the gastric juices involved during digestion."
        ],
        "answerIndex": 1,
        "explanation": "Microvilli greatly increase the surface area of the intestinal wall for absorbing nutrients."
      },
      {
        "sourceNumber": 81,
        "prompt": "What does the development of new devices by imitating biological structures indicate?",
        "options": [
          "The function of a technological product imitated from a biological structure is unrelated latter.",
          "The design biological structures to technological tools for their intended function are ineligible.",
          "Close observations of biological structures can inform technological innovations.",
          "Most biological structures are based on the shape of technological innovations."
        ],
        "answerIndex": 2,
        "explanation": "Biomimicry means studying biological structures to inspire technological innovations."
      },
      {
        "sourceNumber": 82,
        "prompt": "An organism having the following characteristics can be grouped under animals.",
        "options": [
          "Chemoautotrophs, adaptability and reproduction",
          "Autotroph, movement and response to stimuli",
          "Eukaryotic cell, multicellular and breathing",
          "Prokaryotic cell, cell wall and respiration"
        ],
        "answerIndex": 2,
        "explanation": "Animals are eukaryotic, multicellular, heterotrophic organisms that breathe. Chemoautotrophs and autotrophs are not animals, and a cell wall with a prokaryotic cell points to bacteria."
      },
      {
        "sourceNumber": 83,
        "prompt": "Which one of the following characteristics correctly compares invertebrates and vertebrates? Invertebrates",
        "options": [
          "have closed, but vertebrates have open circulatory system.",
          "do not regulate their body temperature while vertebrates do.",
          "are aquatic animals while vertebrates are terrestrial.",
          "are symmetrical, but vertebrates are necessarily asymmetrical."
        ],
        "answerIndex": 1,
        "explanation": "Invertebrates generally do not regulate their body temperature, whereas vertebrates (birds and mammals especially) do."
      },
      {
        "sourceNumber": 84,
        "prompt": "Which of the following descriptions is correct about the reproductive characteristics of rats, birds, frogs, and crocodiles?",
        "options": [
          "The young hatching from a frog egg possesses the same permanent adult structures.",
          "Birds are similar to frogs in that both lay eggs following an external fertilization.",
          "Crocodiles lay eggs following an external fertilization in waterbodies.",
          "Rats are mammals giving birth to a young child and are breast feeding."
        ],
        "answerIndex": 3,
        "explanation": "Rats are mammals, so they give birth to live young and nurse them with milk. Frog tadpoles are not like adults, birds fertilize internally, and crocodiles fertilize internally on land."
      },
      {
        "sourceNumber": 85,
        "prompt": "Which of the following is an example of the economic importance of insects in agriculture and food production? Their role as",
        "options": [
          "biting nuisances and aesthetics",
          "vectors and biological controls",
          "pests and sources of medicine",
          "pollinators and sources of nutrients"
        ],
        "answerIndex": 3,
        "explanation": "Insects pollinate crops and provide food products such as honey, which are economic benefits for agriculture and food production."
      },
      {
        "sourceNumber": 86,
        "prompt": "The transport of gases and water through the cell membrane based on concentration gradient is possible because of",
        "options": [
          "active transport.",
          "facilitated diffusion.",
          "carrier and channel proteins.",
          "diffusion and osmosis."
        ],
        "answerIndex": 3,
        "explanation": "Gases and water cross the membrane down their concentration gradient by simple diffusion and osmosis, without energy."
      },
      {
        "sourceNumber": 87,
        "prompt": "The process of taking-in food to generate energy needed for body's different activities is",
        "options": [
          "nutrition.",
          "homeostasis.",
          "absorption.",
          "excretion."
        ],
        "answerIndex": 0,
        "explanation": "Nutrition is the process of taking in food to supply the body with energy and materials."
      },
      {
        "sourceNumber": 88,
        "prompt": "The general term used when an elementary school child get sick because of shortage of enough amount of one particular nutrient is",
        "options": [
          "deficiency disease.",
          "infectious disease.",
          "degeneracy disease.",
          "hereditary disease."
        ],
        "answerIndex": 0,
        "explanation": "A deficiency disease results from a shortage of one nutrient."
      },
      {
        "sourceNumber": 89,
        "prompt": "A sick person who lost his appetite has lost much of his body weight. Which of the following more accurately explains this condition?",
        "options": [
          "The person could unable to do heavy physical exercises to strengthen his muscles.",
          "The person's body is expending its nutrients for immune responses to defend itself.",
          "Due to shortage of nutrients, the body is utilizing its fat or protein reserves.",
          "Since there is no food intake, his body muscle starts to respire anaerobically."
        ],
        "answerIndex": 2,
        "explanation": "With no food intake, the body breaks down stored fat and then protein for energy, which leads to weight loss."
      },
      {
        "sourceNumber": 90,
        "prompt": "Which one of the following ecological levels includes all the rest?",
        "options": [
          "Community",
          "Ecosystem",
          "Biome",
          "Biosphere"
        ],
        "answerIndex": 3,
        "explanation": "The biosphere is the largest level and includes biomes, ecosystems and communities."
      },
      {
        "sourceNumber": 91,
        "prompt": "Which one of the following systems is responsible for protecting the body from infection?",
        "options": [
          "Reproductive system",
          "Respiratory system",
          "Digestive system",
          "Immune system"
        ],
        "answerIndex": 3,
        "explanation": "The immune system defends the body against infection."
      },
      {
        "sourceNumber": 92,
        "prompt": "Consider the following diagram of the lung.\nIn the above diagram, which part of the lung is indicated by letter Z?",
        "options": [
          "Trachea",
          "Bronchi",
          "Bronchioles",
          "Alveoli"
        ],
        "answerIndex": 1,
        "explanation": "Letter Z points to a bronchus, one of the main branches off the trachea that enters the lung.",
        "figure": "/biology-2018/figures/q92.png"
      },
      {
        "sourceNumber": 93,
        "prompt": "When does the direct link between the human breathing and circulatory systems is demonstrated? It is when",
        "options": [
          "the breathing system releases out water vapor and the circulatory system fights off infections.",
          "the breathing system exchanges gases and circulatory systems transports those gases.",
          "the average breathing rate of an adult is equals the average heart beat per minute.",
          "the tidal volume of the lungs equals to the volume of blood pumped into the pulmonary artery at a time."
        ],
        "answerIndex": 1,
        "explanation": "The breathing system exchanges gases (O2 in, CO2 out), and the circulatory system transports them. That is the direct link between the two."
      },
      {
        "sourceNumber": 94,
        "prompt": "Which one is directly related to the water-conserving role of the kidneys?",
        "options": [
          "Their feature having endocrine glands on the top of the kidneys",
          "Their unique external shape, size, color and overall appearance",
          "Their internal structures specialized for absorption and reabsorption sequentially",
          "Their location in the body in relation to other organ-systems and their fat cover"
        ],
        "answerIndex": 2,
        "explanation": "Water is conserved by the nephrons, whose internal structures (the tubules and loops) are specialized for absorption and reabsorption."
      },
      {
        "sourceNumber": 95,
        "prompt": "This item is based on the following events of the process of urine formation.\n\n1) Descending loop of Henle allows water to pass from the filtrate into the intestinal fluid.\n2) Collecting duct reabsorbs solutes and water from the filtrate.\n3) Glomerulus filters small solutes from the blood.\n4) Ascending loop of Henle reabsorbs Na and Cl from the filtrate into the intestinal fluid.\n5) Proximal convoluted tubule reabsorbs ions, water and nutrients, remove toxins and adjust filtrate pH.\n6) Distal tubule selectively secretes and absorbs different ions to maintain blood pH and electrolyte balance.\n\nWhich one of the following options show the correct sequence of events mentioned above in the process of urine formation?",
        "options": [
          "3-6-2-4-1-5",
          "3-1-5-2-4-6",
          "3-4-2-6-5-1",
          "3-5-1-4-6-2"
        ],
        "answerIndex": 3,
        "explanation": "Urine formation order: 3 glomerular filtration → 5 proximal tubule → 1 descending loop of Henle → 4 ascending loop → 6 distal tubule → 2 collecting duct."
      },
      {
        "sourceNumber": 96,
        "prompt": "In mice, the allele for black fur is dominant (B) over the allele for white fur (b), and the allele for short tail is dominant (S) over the allele for long tail (s). If the heterozygous genotypes of the two traits were crossed with each other and produced a total of 160 offsprings, how many offsprings with white fur long tail would be obtained?",
        "options": [
          "90",
          "10",
          "30",
          "40"
        ],
        "answerIndex": 1,
        "explanation": "Cross BbSs x BbSs gives 9:3:3:1. White fur with a long tail (bbss) is 1/16. 1/16 x 160 = 10 offspring."
      },
      {
        "sourceNumber": 97,
        "prompt": "Which one of the following human genetic disorders is correctly matched with its example?",
        "options": [
          "Autosomal recessive disorder - down syndrome",
          "Autosomal-dominant disorder - albinism",
          "Chromosomal disorders - cystic fibrosis",
          "X-linked recessive disorders - hemophilia"
        ],
        "answerIndex": 3,
        "explanation": "Hemophilia is an X-linked recessive disorder. Down syndrome is chromosomal, albinism is autosomal recessive, and cystic fibrosis is autosomal recessive."
      },
      {
        "sourceNumber": 98,
        "prompt": "Which one of the following components of the human musculoskeletal systems and its functions is correctly paired?",
        "options": [
          "Connective tissues favor positions and movements",
          "Joint and cartilage connect tissues to tissues",
          "Ligament connects muscles to bones",
          "Tendon - keeps bones in a place and enables movements"
        ],
        "answerIndex": 0,
        "explanation": "Connective tissues (bone, cartilage, tendons, ligaments) support the body and enable positions and movements. In the other options, ligaments connect bone to bone and tendons connect muscle to bone."
      },
      {
        "sourceNumber": 99,
        "prompt": "Suppose the skeletal muscle was stimulated during a laboratory exercise and the following features were recorded.\n\nI. Calcium ions bind to troponin\nII. The nerve impulse reaches neuromuscular junction\nIII. Calcium ions reabsorbed into sarcoplasmic reticulum\nIV. Myosin cross bridge with actin using ATP\n\nIn which of the following sequences do the muscles contract?",
        "options": [
          "I, II, III, IV",
          "I, II, IV, III",
          "II, I, IV, III",
          "II, IV, I, III"
        ],
        "answerIndex": 2,
        "explanation": "The nerve impulse reaches the neuromuscular junction (II), then Ca2+ binds troponin (I), then myosin cross-bridges form with actin using ATP (IV), then Ca2+ is taken back into the sarcoplasmic reticulum (III)."
      },
      {
        "sourceNumber": 100,
        "prompt": "Two women visited health center to get information about the types of contraceptives and to choose the long lasting and reversible contraceptive methods, but with different mechanisms of actions. Woman I preferred the method that inhibits ovulation, while woman II preferred the one that prevents implantation. Based on this information, which of the following contraceptive were selected by woman I and II, respectively?",
        "options": [
          "Depo-Provera and tubal ligation",
          "Depo-Provera and intrauterine device",
          "Tubal ligation and spermicides",
          "Pills and diaphragm"
        ],
        "answerIndex": 1,
        "explanation": "Depo-Provera is a long-lasting, reversible injection that inhibits ovulation. The IUD prevents implantation."
      },
    ] as BiologyPackageQuestion[],
  },
} as const;
