import type { Question } from './schema';

export type Chemistry2017PackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const chemistry2017Packages = {
  'chemistry-2017-v1': {
    title: 'Chemistry UEE 2017 · Multiple-Choice Paper',
    year: 2017,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "Which one of the following CORRECTLY shows the relative charges of an electron, proton and neutron, respectively?",
    "options": [
      "0, +1, -1",
      "0, -1, +1",
      "-1, +1, 0",
      "-1, 0, +1"
    ],
    "answerIndex": 3,
    "explanation": "An electron has a relative charge of -1, a proton +1 and a neutron 0."
  },
  {
    "sourceNumber": 2,
    "prompt": "Which statement below CORRECTLY describes the Bohr's model of an atom?",
    "options": [
      "Protons and electrons are found in the nucleus.",
      "Electrons and neutrons are found in the nucleus.",
      "Protons move in circular orbits around the nucleus.",
      "Electrons move in circular orbits around the nucleus."
    ],
    "answerIndex": 3,
    "explanation": "In Bohr's model, protons and neutrons are in the nucleus, and electrons move around it in fixed circular orbits."
  },
  {
    "sourceNumber": 3,
    "prompt": "Which statement below CORRECTLY describes periodicity? Periodicity is",
    "options": [
      "a regular repetition of chemical and physical properties in the Periodic Table.",
      "a row in the Periodic Table which contains elements with same number of shells.",
      "a measure of electronegativity which runs from least electronegative to most electronegative elements.",
      "a column of the Periodic Table which contains elements with similar chemical properties."
    ],
    "answerIndex": 0,
    "explanation": "Periodicity is the regular repetition of physical and chemical properties as atomic number increases across the Periodic Table."
  },
  {
    "sourceNumber": 4,
    "prompt": "Which statement below CORRECTLY expresses hydrogen bonding? It is formed by bonding",
    "options": [
      "a hydrogen atom to an element such as sodium.",
      "a hydrogen atom to an element such as oxygen.",
      "two hydrogen atoms with equal sharing of electrons.",
      "two hydrogen atoms with unequal sharing of electrons."
    ],
    "answerIndex": 1,
    "explanation": "Hydrogen bonding needs H attached to a highly electronegative atom (F, O or N). Oxygen is the only suitable element offered."
  },
  {
    "sourceNumber": 5,
    "prompt": "What is the bond formed between two or more atoms by sharing of electrons?",
    "options": [
      "Ionic bond",
      "Metallic bond",
      "Covalent bond",
      "Valence bond"
    ],
    "answerIndex": 2,
    "explanation": "A covalent bond is formed when atoms share one or more pairs of electrons."
  },
  {
    "sourceNumber": 6,
    "prompt": "Which statement below CORRECTLY describes dipole-dipole forces? It is the force that exists",
    "options": [
      "in all molecules.",
      "between polar molecules.",
      "between non-polar molecules.",
      "between polar and non-polar molecules."
    ],
    "answerIndex": 1,
    "explanation": "Polar molecules have permanent dipoles. The positive end of one attracts the negative end of another."
  },
  {
    "sourceNumber": 7,
    "prompt": "Comparing the forces between molecules of similar molar masses, which one of the following produces the weakest force?",
    "options": [
      "Covalent bonds.",
      "Hydrogen bonding.",
      "Ionic forces.",
      "Van der-Waal's forces."
    ],
    "answerIndex": 3,
    "explanation": "Van der Waals forces are much weaker than hydrogen bonds, ionic attraction or covalent bonds."
  },
  {
    "sourceNumber": 8,
    "prompt": "What is a limiting reactant? It is the reactant that",
    "options": [
      "regenerated at the end of the reaction.",
      "remains unreacted as the reaction proceeds.",
      "present in excess when the reaction goes to completion.",
      "completely consumed when the reaction goes to completion."
    ],
    "answerIndex": 3,
    "explanation": "The limiting reactant is used up first, so it decides how much product can form."
  },
  {
    "sourceNumber": 9,
    "prompt": "Which statement below CORRECTLY distinguishes redox and non-redox reactions?",
    "options": [
      "Electrons are transferred in redox reactions but not in non-redox reactions.",
      "Reduction occurs in redox reactions and oxidation takes place in non-redox reactions.",
      "Oxidation number remains the same in both redox and non-redox reactions.",
      "Acid-base reactions can be considered as both redox and non-redox reactions."
    ],
    "answerIndex": 0,
    "explanation": "Redox reactions involve electron transfer and changes in oxidation number. Non-redox reactions do not."
  },
  {
    "sourceNumber": 10,
    "prompt": "Given the reaction C(s) + CO2(g) ⇌ 2CO(g). What is the equilibrium constant expression for the reaction?",
    "options": [
      "[CO]2 / [C][CO2]",
      "[CO]2 / [CO2]",
      "[CO]2 / [C]",
      "[C][CO2] / [CO]2"
    ],
    "answerIndex": 1,
    "explanation": "Products go over reactants, each raised to its coefficient. Pure solids such as C(s) are left out: Kc = [CO]2 / [CO2]."
  },
  {
    "sourceNumber": 11,
    "prompt": "Which of the following pair of substances can be considered as examples of the liquid state of matter at room temperature and 1 atm pressure?",
    "options": [
      "Carbon and mercury",
      "Water and carbon dioxide",
      "Water and mercury",
      "Carbon and carbon monoxide"
    ],
    "answerIndex": 2,
    "explanation": "Water and mercury are both liquids at room temperature and 1 atm. Carbon is a solid; CO and CO2 are gases."
  },
  {
    "sourceNumber": 12,
    "prompt": "Which gas law describes the behavior of gases using the variables: temperature, volume, pressure and number of moles?",
    "options": [
      "Ideal gas law",
      "Boyle's law",
      "Avogadro's law",
      "Combined gas law"
    ],
    "answerIndex": 0,
    "explanation": "The ideal gas law, PV = nRT, links pressure, volume, number of moles and temperature."
  },
  {
    "sourceNumber": 13,
    "prompt": "Which statement below describes CORRECTLY the assumptions in the kinetic theory of gases?",
    "options": [
      "Gas molecules occupy a finite volume and have indefinite shape.",
      "Gas molecules are in random motion with no interactions.",
      "The average kinetic energies of gas molecules are independent of temperature.",
      "The average kinetic energies of gas molecules are independent of the amount of gas."
    ],
    "answerIndex": 1,
    "explanation": "Kinetic theory assumes gas particles move randomly and do not attract or repel each other. (D is also true of the average energy per molecule, but B is the intended postulate.)"
  },
  {
    "sourceNumber": 14,
    "prompt": "If the rate of diffusion of a certain unknown gas is half times the rate of diffusion of helium, what will be the molar mass of the unknown gas? (Atomic mass of He = 4.0 g/mole)",
    "options": [
      "2.0 g/mole",
      "8.0 g/mole",
      "16.0 g/mole",
      "32.0 g/mole"
    ],
    "answerIndex": 2,
    "explanation": "Graham's law: r(gas)/r(He) = √(MHe/M). So 1/2 = √(4/M), 1/4 = 4/M, and M = 16 g/mol."
  },
  {
    "sourceNumber": 15,
    "prompt": "A student added boiling chips into a beaker of water while carrying out an activity to determine the boiling point of water. Why do you think the boiling chips are necessary?",
    "options": [
      "To ensure smooth rate of evaporation",
      "To speed up the rate of evaporation",
      "To maintain constant temperature and pressure",
      "To reach the boiling point with less consumption of heat"
    ],
    "answerIndex": 0,
    "explanation": "Boiling chips give places for bubbles to form, so the liquid boils smoothly without bumping. A is the closest wording."
  },
  {
    "sourceNumber": 16,
    "prompt": "What is the oxidation number of manganese in KMnO4? Atomic Number K=19, Mn=25 and O=16",
    "options": [
      "+5",
      "+6",
      "+7",
      "+8"
    ],
    "answerIndex": 2,
    "explanation": "K is +1 and each O is -2. So (+1) + Mn + 4(-2) = 0, giving Mn = +7."
  },
  {
    "sourceNumber": 17,
    "prompt": "Aluminum reacts with oxygen to form aluminum oxide. What is the coefficient of aluminum after balancing the reaction? Atomic number of Al=13, O=16",
    "options": [
      "2",
      "4",
      "6",
      "8"
    ],
    "answerIndex": 1,
    "explanation": "The balanced equation is 4Al + 3O2 → 2Al2O3, so the coefficient of Al is 4."
  },
  {
    "sourceNumber": 18,
    "prompt": "What property of an ionic compound can be investigated by heating it in a crucible?",
    "options": [
      "Melting point",
      "Solubility",
      "Malleability",
      "Crystallization point"
    ],
    "answerIndex": 0,
    "explanation": "Heating a solid in a crucible shows the temperature at which it melts. Ionic compounds have high melting points."
  },
  {
    "sourceNumber": 19,
    "prompt": "Silver has two known isotopes, 107Ag and 108Ag with their percent abundance of 52 [The rest of this question is cut off in the source. Going by the answer key, it gives 48% for 108Ag and asks for the average atomic mass of silver.]",
    "options": [
      "107.89",
      "108.06",
      "107.48",
      "108.86"
    ],
    "answerIndex": 2,
    "explanation": "Using 52% 107Ag and 48% 108Ag: (107 × 0.52) + (108 × 0.48) = 55.64 + 51.84 = 107.48. The 48% comes from the file's answer key, because the question is cut off.\nSource note: The question is truncated in the supplied Questions PDF; the supplied key C and explanation are retained."
  },
  {
    "sourceNumber": 20,
    "prompt": "Which reaction scheme below illustrates the formation of a cation?",
    "options": [
      "Na → Na+ + e-",
      "2Cl- → Cl2 + 2e-",
      "S + 2e- → S2-",
      "Mg2+ + 2e- → Mg"
    ],
    "answerIndex": 0,
    "explanation": "A cation forms when a neutral atom loses an electron: Na → Na+ + e-."
  },
  {
    "sourceNumber": 21,
    "prompt": "Which law governs the fact that the ratio of the amount of hydrogen to oxygen by weight will be the same in a drop of water and a lake of water?",
    "options": [
      "Law of relative composition",
      "Law of conservation of mass",
      "Law of multiple proportions",
      "Law of definite composition"
    ],
    "answerIndex": 3,
    "explanation": "The law of definite composition says a compound always has its elements in the same mass ratio. For water, H : O is about 1 : 8."
  },
  {
    "sourceNumber": 22,
    "prompt": "Which statement below CORRECTLY describes the characteristics of chemical equilibrium?",
    "options": [
      "A reaction stops when it reaches equilibrium.",
      "A reaction stops if sufficient amount of time is given.",
      "The rates of the forward and reverse reactions are equal.",
      "A new substance or substances are formed when equilibrium is attained."
    ],
    "answerIndex": 2,
    "explanation": "At dynamic equilibrium both reactions continue at equal rates, so concentrations stay constant."
  },
  {
    "sourceNumber": 23,
    "prompt": "What is the CORRECT IUPAC nomenclature of the following alkane?",
    "options": [
      "5, 7-dichloro-3, 9-dimethyldecane",
      "4, 6-dichloro-2, 8-dimethyldecane",
      "4, 6-dichloro-2-ethyl-8-methylnonane",
      "4, 6-dichloro-8-ethyl-2-methylnonane"
    ],
    "figure": "/chemistry-2017/figures/q23.png",
    "answerIndex": 1,
    "explanation": "The longest chain has 10 carbons (decane), including the ethyl branch. Numbering gives methyl groups at C2 and C8 and Cl at C4 and C6: 4,6-dichloro-2,8-dimethyldecane."
  },
  {
    "sourceNumber": 24,
    "prompt": "What is the name given to compounds of carbon and hydrogen containing multiple bonds?",
    "options": [
      "Aliphatic hydrocarbons",
      "Aromatic hydrocarbons",
      "Saturated hydrocarbons",
      "Unsaturated hydrocarbons"
    ],
    "answerIndex": 3,
    "explanation": "Hydrocarbons with double or triple bonds are unsaturated."
  },
  {
    "sourceNumber": 25,
    "prompt": "2-methyl-1-butene is one of the isomers of C5H10. Which of the following is the CORRECT structural formula of this isomer?",
    "options": [
      "CH3-CH(CH3)-CH=CH2",
      "CH3-CH2-C(CH3)=CH2",
      "CH3-C(CH3)=CH-CH3",
      "CH3-CH=CH-CH2-CH3"
    ],
    "figure": "/chemistry-2017/figures/q25.png",
    "answerIndex": 1,
    "explanation": "\"1-butene\" means a 4-carbon chain with C1=C2, and \"2-methyl\" puts CH3 on C2: CH2=C(CH3)CH2CH3. Option A is 3-methyl-1-butene. Note: the answer key in your file says A, which is incorrect.\nSource note: The answer PDF prints Answer: B, while its note refers to file key A; both statements are retained."
  },
  {
    "sourceNumber": 26,
    "prompt": "Which of the following organic compounds is used for the production of 1, 2-ethanediol?",
    "options": [
      "Ethene",
      "Ethane",
      "Ethyne",
      "Ethanol"
    ],
    "answerIndex": 0,
    "explanation": "Ethene is oxidized to epoxyethane, which is hydrolysed to 1,2-ethanediol. Cold dilute KMnO4 also converts ethene to the diol directly. Note: the answer key in your file says D, which is incorrect.\nSource note: The answer PDF prints Answer: A, while its note refers to file key D; both statements are retained."
  },
  {
    "sourceNumber": 27,
    "prompt": "Which of the following is the main constituent of natural gas?",
    "options": [
      "Ethane",
      "Butane",
      "Propane",
      "Methane"
    ],
    "answerIndex": 3,
    "explanation": "Natural gas is mostly methane."
  },
  {
    "sourceNumber": 28,
    "prompt": "In order to avoid the decrease in quality of some clothes after washing with water, which of the following chemicals is used for dry cleaning?",
    "options": [
      "CH4",
      "CH2Cl2",
      "C2H4",
      "C2Cl4"
    ],
    "answerIndex": 3,
    "explanation": "Tetrachloroethene, C2Cl4, is the common dry-cleaning solvent. It removes grease without using water."
  },
  {
    "sourceNumber": 29,
    "prompt": "Which of the following properties is the property of an acidic oxide? An acidic oxide reacts with",
    "options": [
      "salts to form acids.",
      "water to form acids.",
      "bases to form basic hydroxide and water.",
      "basic oxides to form hydroxides and water."
    ],
    "answerIndex": 1,
    "explanation": "Acidic oxides react with water to give acids, for example SO3 + H2O → H2SO4."
  },
  {
    "sourceNumber": 30,
    "prompt": "What is the name given to an acid that dissociates (ionizes) only to a slight extent in aqueous solution?",
    "options": [
      "Dilute acid",
      "Strong acid",
      "Weak acid",
      "Concentrated acid"
    ],
    "answerIndex": 2,
    "explanation": "A weak acid ionizes only partly in water. \"Dilute\" refers to concentration, not the degree of ionization."
  },
  {
    "sourceNumber": 31,
    "prompt": "Solutions can be classified based upon their pH values. What is a solution whose pH value 13?",
    "options": [
      "Amphoteric solution",
      "Acidic solution",
      "Neutral solution",
      "Basic solution"
    ],
    "answerIndex": 3,
    "explanation": "At 25°C, a pH above 7 is basic. A pH of 13 is strongly basic."
  },
  {
    "sourceNumber": 32,
    "prompt": "During laboratory class, a student placed clean water in a beaker and added pieces of calcium metal using tongs. After the reaction is completed, he/she tested the solution using red litmus paper. Which of the following will be observed?",
    "options": [
      "The litmus paper turns to blue.",
      "The litmus paper turns to red.",
      "The litmus paper maintains its color.",
      "The litmus paper turns to colorless."
    ],
    "answerIndex": 0,
    "explanation": "Ca + 2H2O → Ca(OH)2 + H2. Calcium hydroxide is basic and turns red litmus blue."
  },
  {
    "sourceNumber": 33,
    "prompt": "In an activity during laboratory session a small amount of lead bromide (PbBr2) crystals were placed in a beaker. Two electrodes are inserted until they are in contact with the PbBr2 crystals. When the PbBr2 crystals in the beaker are gently heated, which of the following will be observed?",
    "options": [
      "Bromine gas is evolved at the anode",
      "Bromide ion is oxidized at the cathode",
      "Lead (II) ion is reduced at the anode",
      "Lead (II) ion is oxidized at the cathode"
    ],
    "answerIndex": 0,
    "explanation": "Heating melts PbBr2 so the ions can move. At the anode, 2Br- → Br2 + 2e-. At the cathode, Pb2+ is reduced to Pb."
  },
  {
    "sourceNumber": 34,
    "prompt": "What is the name given to the pollution caused by the dumping of non-biodegradable wastes into the environment?",
    "options": [
      "Air pollution",
      "Land pollution",
      "Sound pollution",
      "Water pollution"
    ],
    "answerIndex": 1,
    "explanation": "Non-biodegradable waste dumped on the ground builds up and pollutes the land. The question says \"environment\", but land pollution is the intended answer."
  },
  {
    "sourceNumber": 35,
    "prompt": "What is the purpose of the conversion of pig iron to steel?",
    "options": [
      "To remove impurities by oxidation",
      "To remove impurities by reduction",
      "To increase the concentration of iron in the pig iron",
      "To decrease the concentration of iron in the pig iron"
    ],
    "answerIndex": 0,
    "explanation": "Oxygen oxidizes excess carbon, silicon, phosphorus and other impurities in pig iron."
  },
  {
    "sourceNumber": 36,
    "prompt": "Which of the following statements CORRECTLY describes the law of conservation of mass?",
    "options": [
      "The total mass of substances varies during a chemical reaction.",
      "Mass is neither created nor destroyed during a chemical reaction.",
      "A particular compound is composed of the same elements in the same parts by mass.",
      "Pure compounds always contain the elements in the same percentage by mass."
    ],
    "answerIndex": 1,
    "explanation": "In a chemical reaction the total mass of reactants equals the total mass of products."
  },
  {
    "sourceNumber": 37,
    "prompt": "A mineral absorbs purple light of frequency 7.11 × 1014 Hz. What is the wavelength (in nm) of the absorbed light? (C = 3.00 × 108 m/s)",
    "options": [
      "184.4 nm",
      "237.5 nm",
      "421.9 nm",
      "514.5 nm"
    ],
    "answerIndex": 2,
    "explanation": "λ = c/ν = (3.00 × 108) / (7.11 × 1014) = 4.219 × 10-7 m = 421.9 nm."
  },
  {
    "sourceNumber": 38,
    "prompt": "Why do atoms absorb energy when their electrons undergo transitions from a lower energy to a higher energy level? This is because,",
    "options": [
      "the electrons of the atoms move from one orbit of lower radius to another one having larger radius.",
      "the electrons of the atoms move from one orbit of higher radius to another one having lower radius.",
      "the electrons of the atoms do not have allowable energy levels.",
      "electrons of the atoms absorb energy when they go from higher to lower energy."
    ],
    "answerIndex": 0,
    "explanation": "An electron absorbs energy to jump to a higher level, which in Bohr's model is an orbit of larger radius."
  },
  {
    "sourceNumber": 39,
    "prompt": "What are the quantum numbers for the 5s orbital?",
    "options": [
      "n=5, l=0, ml=-1, ms=±1/2",
      "n=5, l=1, ml=-2, ms=±1/2",
      "n=5, l=2, ml=-2, ms=±1/2",
      "n=5, l=0, ml=0, ms=±1/2"
    ],
    "answerIndex": 3,
    "explanation": "For 5s, n = 5 and l = 0, so ml can only be 0. The spin is +1/2 or -1/2."
  },
  {
    "sourceNumber": 40,
    "prompt": "Which of the following is CORRECT about the set of quantum numbers assigned to the two electrons of the helium atom?",
    "options": [
      "Both electrons have the same four quantum numbers.",
      "The second electron occupies the same orbital as the first with the same spin quantum number.",
      "The second electron occupies the same orbital as the first with the opposite spin quantum number.",
      "The magnetic quantum numbers of both electrons are different."
    ],
    "answerIndex": 2,
    "explanation": "Both electrons are in the 1s orbital. By the Pauli exclusion principle their spins must be opposite."
  },
  {
    "sourceNumber": 41,
    "prompt": "Scandium (Sc) has the electron configuration [Ar] 4s2 3d1. To which group of elements does it belong to?",
    "options": [
      "Representative elements",
      "Transition elements",
      "Inner transition elements",
      "Nonmetals"
    ],
    "answerIndex": 1,
    "explanation": "Sc has a partly filled 3d subshell, so it is a transition element."
  },
  {
    "sourceNumber": 42,
    "prompt": "A student carried out an experiment to determine the melting points of NaCl and CuCl2. He/she added 0.2 g of NaCl and CuCl2 into two different test tubes and heated both tubes simultaneously using a Bunsen burner. Which of the following statements is CORRECT regarding the melting point of NaCl and CuCl2?",
    "options": [
      "The melting points of NaCl are lower than that of CuCl2.",
      "The melting point of NaCl is higher than that of CuCl2.",
      "Both NaCl and CuCl2 will start to melt at the same time.",
      "Both NaCl and CuCl2 will not melt."
    ],
    "answerIndex": 1,
    "explanation": "NaCl (melting point about 801°C) is strongly ionic. CuCl2 has more covalent character and melts at a much lower temperature."
  },
  {
    "sourceNumber": 43,
    "prompt": "[Not printed in the source paper] [The numbering jumps from 42 to 44. The answer key's note for 43 is about the molecular geometry of COCl2, but the question and its options are not given.]",
    "options": [],
    "answerIndex": null,
    "explanation": "The question is not printed in the paper, so it cannot be answered. The file's key only discusses the shape of COCl2 (trigonal planar) and gives no options or letter.\nSource note: No question or options are printed in the supplied paper, so answerIndex is null."
  },
  {
    "sourceNumber": 44,
    "prompt": "What is the cause of unusual high boiling points of HF, H2O and NH3?",
    "options": [
      "Dipole-Dipole forces",
      "Induced dipole forces",
      "Hydrogen bonding",
      "Ion-dipole forces"
    ],
    "answerIndex": 2,
    "explanation": "HF, H2O and NH3 molecules form hydrogen bonds, which take extra energy to break."
  },
  {
    "sourceNumber": 45,
    "prompt": "Which one of the following CORRECTLY illustrates the hybridization of orbitals of Be in the molecule BeCl2?",
    "options": [
      "Orbital diagram A",
      "Orbital diagram B",
      "Orbital diagram C",
      "Orbital diagram D"
    ],
    "figure": "/chemistry-2017/figures/q45.png",
    "answerIndex": 0,
    "explanation": "Be (2s2) mixes one 2s and one 2p orbital to form two sp orbitals with one electron each. Two 2p orbitals stay empty and unhybridized. Only diagram A shows this. Note: the answer key in your file says C, which is incorrect.\nSource note: The answer PDF prints Answer: A, while its note refers to file key C; both statements are retained."
  },
  {
    "sourceNumber": 46,
    "prompt": "What is the electron configuration of O2- molecule as per the molecular orbital model? (Atomic number of O = 8)",
    "options": [
      "Configuration A",
      "Configuration B",
      "Configuration C",
      "Configuration D"
    ],
    "figure": "/chemistry-2017/figures/q46.png",
    "answerIndex": 0,
    "explanation": "O2- has 17 electrons. O2 has one electron in each π* orbital, and the extra electron pairs one of them: π*2py2, π*2pz1. Option D is neutral O2. Note: the answer key in your file says D, which is incorrect.\nSource note: The answer PDF prints Answer: A, while its note refers to file key D; both statements are retained."
  },
  {
    "sourceNumber": 47,
    "prompt": "Which of the following factors does NOT affect the rate of a chemical reaction having solid reactants?",
    "options": [
      "Concentration of reactants",
      "Temperature of reaction",
      "Physical state of reactants",
      "Volume of reaction vessel"
    ],
    "answerIndex": 3,
    "explanation": "For solid reactants, changing the vessel volume does not change their concentration or contact area. (A can also be argued, since a pure solid's concentration is constant. D is the intended answer.)"
  },
  {
    "sourceNumber": 48,
    "prompt": "At a particular temperature, the equilibrium constant, Kc = 0.36 for the reaction SO3(g) ⇌ SO2(g) + O2(g) In an experiment, 1.00 mol of SO3 is introduced into a 1.00 L container. It was found that there is 0.50 mol of SO2 at equilibrium in the same volume. Which of the following predictions can be drawn from the given data?",
    "options": [
      "The reaction is at equilibrium.",
      "The reaction will proceed to the left.",
      "The reaction will proceed to the right.",
      "It is not possible to predict the direction of the reaction."
    ],
    "answerIndex": 2,
    "explanation": "The equation should be 2SO3 ⇌ 2SO2 + O2. With SO3 = 0.50, SO2 = 0.50 and O2 = 0.25 M, Q = (0.502 × 0.25)/0.502 = 0.25. Q < Kc (0.36), so it moves right. The question is flawed: it calls this mixture \"at equilibrium\" and prints an unbalanced equation."
  },
  {
    "sourceNumber": 49,
    "prompt": "What is the density of methane (CH4) at a pressure of 900 torr and a temperature of 25°C? (R = 0.082 atm L/mol·K, 1 atm = 760 torr)",
    "options": [
      "0.78",
      "0.92",
      "1.25",
      "9.2"
    ],
    "answerIndex": 0,
    "explanation": "d = PM/RT. P = 900/760 = 1.184 atm, so d = (1.184 × 16)/(0.082 × 298) = 0.78 g/L. Note: the answer key in your file says C, which is incorrect.\nSource note: The answer PDF prints Answer: A, while its note refers to file key C; both statements are retained."
  },
  {
    "sourceNumber": 50,
    "prompt": "It takes 2.25 minutes for 0.02 mol of He to diffuse. How long will it take to diffuse for the same amount of methane gas, CH4? (M.wt of He = 4 g/mol, CH4 = 16 g/mol)",
    "options": [
      "1.25 min",
      "2.25 min",
      "4.5 min",
      "6 min"
    ],
    "answerIndex": 2,
    "explanation": "t(CH4)/t(He) = √(16/4) = 2, so t = 2 × 2.25 = 4.5 min."
  },
  {
    "sourceNumber": 51,
    "prompt": "Which one of the following statement CORRECTLY defines rate of reaction? The rate of a reaction is",
    "options": [
      "the changes in concentration of reactants or products per unit time.",
      "the measure of the amount of energy change in a chemical reaction.",
      "the study of necessary mechanisms occurred in a chemical reaction.",
      "the measure of the rate of diffusion of different gases inside a tube."
    ],
    "answerIndex": 0,
    "explanation": "Reaction rate is the change in concentration of a reactant or product per unit time."
  },
  {
    "sourceNumber": 52,
    "prompt": "Consider the following gaseous reversible reaction is at a state of equilibrium: PCl3(g) + Cl2(g) ⇌ PCl5(g) Which of the following changes in concentration will cause the equilibrium shift to the right?",
    "options": [
      "Decreasing the concentrations of the reactants and products equivalently.",
      "Increasing the concentration of the reactants and products equivalently.",
      "Increasing the concentrations of the reactants and decreasing the concentration of the product.",
      "Decreasing the concentrations of the reactants and increasing the concentration of the product."
    ],
    "answerIndex": 2,
    "explanation": "By Le Chatelier's principle, adding reactants and removing product shifts the equilibrium to the right."
  },
  {
    "sourceNumber": 53,
    "prompt": "Consider the following equilibrium reaction at 298 K: 2NO2(g) ⇌ 2NO(g) + O2(g) PNO2 = 0.75 atm, PNO = 2.5 × 10-5, PO2 = 3.5 × 10-5 atm What is the equilibrium constant (Kp) at this temperature?",
    "options": [
      "5.2 × 10-15",
      "1.16 × 10-9",
      "2.9 × 10-14",
      "3.9 × 10-14"
    ],
    "answerIndex": 3,
    "explanation": "Kp = (PNO2 × PO2) / PNO22 = (2.5 × 10-5)2(3.5 × 10-5) / (0.75)2 = 3.9 × 10-14."
  },
  {
    "sourceNumber": 54,
    "prompt": "The molecule of BrF5 has both bonding and lone pair of electrons. Based upon these electrons, which one the CORRECT molecular geometry of the molecule of BrF5?",
    "options": [
      "Square planar",
      "Square pyramidal",
      "Trigonal pyramidal",
      "Trigonal bipyramidal"
    ],
    "answerIndex": 1,
    "explanation": "Br in BrF5 has 5 bonding pairs and 1 lone pair, giving a square pyramidal shape."
  },
  {
    "sourceNumber": 55,
    "prompt": "Consider the structure of an alcohol shown below: What type of an alcohol is it?",
    "options": [
      "Tertiary alcohol",
      "Polyhydric alcohol",
      "Primary alcohol",
      "Dihydric alcohol"
    ],
    "figure": "/chemistry-2017/figures/q55.png",
    "answerIndex": 3,
    "explanation": "The molecule has two -OH groups, so it is a dihydric alcohol. (It is also polyhydric, but \"dihydric\" is more exact.)"
  },
  {
    "sourceNumber": 56,
    "prompt": "What is the IUPAC name of the following carboxylic acid?",
    "options": [
      "5-chlorooctanoic acid",
      "3-chlorooctanedioic acid",
      "2-chlorooctanedioic acid",
      "3-chlorooctanoic acid"
    ],
    "figure": "/chemistry-2017/figures/q56.png",
    "answerIndex": 1,
    "explanation": "The 8-carbon chain has COOH at both ends (octanedioic acid). Numbering from the nearer end puts Cl on C3."
  },
  {
    "sourceNumber": 57,
    "prompt": "Which of the following statements CORRECTLY describes the relationship among wavelength, frequency and speed in an electromagnetic radiation?",
    "options": [
      "As the wavelength increases, the frequency increases.",
      "As the wavelength decreases, the frequency increases.",
      "As the wavelength decreases, the speed of light increases.",
      "As the frequency increases, the speed of light decreases."
    ],
    "answerIndex": 1,
    "explanation": "c = λν, and c is constant in a vacuum, so a shorter wavelength means a higher frequency."
  },
  {
    "sourceNumber": 58,
    "prompt": "Which of the following organic compounds has the highest boiling point?",
    "options": [
      "Ethanol",
      "Ethene",
      "Ethanal",
      "Ethane"
    ],
    "answerIndex": 0,
    "explanation": "Ethanol molecules form hydrogen bonds with each other. The other three compounds do not."
  },
  {
    "sourceNumber": 59,
    "prompt": "What is a Lewis base? It is",
    "options": [
      "proton donor",
      "proton acceptor",
      "electron pair acceptor",
      "electron pair donor"
    ],
    "answerIndex": 3,
    "explanation": "A Lewis base donates an electron pair."
  },
  {
    "sourceNumber": 60,
    "prompt": "Given the following information: CH3COOH (aq) ⇌ CH3COO- (aq) + H+ (aq) Initial concentration (mol/L): 0.2, 0, 0 Change: -x, +x, +x Equilibrium concentration: 0.2 - x, x, x Which of the following expression represent for the percent ionization of CH3COOH?",
    "options": [
      "(x / 0.2 - x) . 100%",
      "(x / 0.2) . 100%",
      "(0.2 - x / 0.2) . 100%",
      "(0.2 / x) . 100%"
    ],
    "answerIndex": 1,
    "explanation": "Percent ionization = (amount ionized / initial concentration) × 100% = (x/0.2) × 100%."
  },
  {
    "sourceNumber": 61,
    "prompt": "Which statement distinguishes equivalence point from end point in acid base titration?",
    "options": [
      "Equivalence point is a point at which reactants starts to evaporate whereas end point is the point where a product starts to condense.",
      "Equivalence point is a point at which reactants start to melt whereas end point is the point where products start to freeze.",
      "Equivalence point is a point at which the indicator changes color whereas end point is the point where an acid has completely reacted with a base.",
      "End point is a point at which the indicator changes color whereas equivalence point is the point where an acid has completely reacted with a base."
    ],
    "answerIndex": 3,
    "explanation": "The end point is where the indicator changes color. The equivalence point is where acid and base have reacted in exact stoichiometric amounts."
  },
  {
    "sourceNumber": 62,
    "prompt": "Which one is the mathematical expression for Faraday's first law of electrolysis?",
    "options": [
      "m1 / E1 = m2 / E2",
      "M = n / V(liter)",
      "m = MPV / RT",
      "m = Mit / nF"
    ],
    "answerIndex": 3,
    "explanation": "Faraday's first law: mass deposited is proportional to charge (Q = it), so m = Mit/nF."
  },
  {
    "sourceNumber": 63,
    "prompt": "Which of the following describes the process of manufacturing valuable products in industries?",
    "options": [
      "Designing to produce a desired output from raw materials using energy through different steps.",
      "Discharging of a solid, liquid or gaseous substance into an environment that causes unwanted changes.",
      "Carry out unwanted reaction of a material that result in the dissolution or consumption of the material.",
      "Manufacturing industry uses only in organic chemicals in the production of valuable products."
    ],
    "answerIndex": 0,
    "explanation": "Manufacturing turns raw materials into desired products through a series of steps that use energy."
  },
  {
    "sourceNumber": 64,
    "prompt": "Which of the following reaction shows the action of H2SO4 as oxidizing agent?",
    "options": [
      "SO3(g) + H2O(l) → H2SO4(aq)",
      "2KOH(aq) + H2SO4(aq) → K2SO4(aq) + 2H2O(l)",
      "Cu(s) + 2H2SO4(aq) → CuSO4(aq) + SO2(g) + H2O(l)",
      "Mg3N2(s) + 4H2SO4(aq) → 3 MgSO4(aq) + (NH4)2SO4(aq)"
    ],
    "answerIndex": 2,
    "explanation": "Cu goes from 0 to +2 (oxidized) while S goes from +6 to +4 (reduced), so H2SO4 is the oxidizing agent."
  },
  {
    "sourceNumber": 65,
    "prompt": "Which type of glass is made by heating a mixture of silica, sodium carbonate and limestone?",
    "options": [
      "Quartz",
      "Borosilicate",
      "Pyrex",
      "Soda-lime"
    ],
    "answerIndex": 3,
    "explanation": "Silica, sodium carbonate and limestone are the raw materials of soda-lime glass."
  },
  {
    "sourceNumber": 66,
    "prompt": "Consider the following galvanic cell: When the Zn strip was connected to metal “B” at 25°C, the cell potential reading on the voltmeter shows 0.51 V. Which of the following is the standard reduction potential of metal “B”? (E°Zn2+/Zn = −0.76 V)",
    "options": [
      "E°B2+/B = −0.25 V",
      "E°B2+/B = −1.27 V",
      "E°B2+/B = 0.25 V",
      "E°B2+/B = 1.27 V"
    ],
    "figure": "/chemistry-2017/figures/q66.png",
    "answerIndex": 0,
    "explanation": "Electrons flow from Zn to B, so Zn is the anode. E(cell) = E(cathode) - E(anode): 0.51 = E(B) - (-0.76), so E(B) = -0.25 V."
  },
  {
    "sourceNumber": 67,
    "prompt": "Which of the following polymer is used to make ropes, clothes, hair combs and stockings?",
    "options": [
      "Perspex",
      "Nylon",
      "Teflon",
      "Bakelite"
    ],
    "answerIndex": 1,
    "explanation": "Nylon is a strong polyamide used in ropes, clothing, combs and stockings."
  },
  {
    "sourceNumber": 68,
    "prompt": "Which of the following catalyst is used in the Ostwald process for the production of HNO3?",
    "options": [
      "Pt",
      "V2O5",
      "Fe",
      "CuO"
    ],
    "answerIndex": 0,
    "explanation": "The Ostwald process oxidizes ammonia over a platinum (or platinum-rhodium) catalyst."
  },
  {
    "sourceNumber": 69,
    "prompt": "In which of the following component of the environment does photosynthesis take place?",
    "options": [
      "Atmosphere",
      "Hydrosphere",
      "Lithosphere",
      "Biosphere"
    ],
    "answerIndex": 3,
    "explanation": "Photosynthesis is carried out by living organisms, which make up the biosphere."
  },
  {
    "sourceNumber": 70,
    "prompt": "Which of the following is NOT true about greenhouse effect and greenhouse gases?",
    "options": [
      "Greenhouse effect is the trapping of the infrared radiation by certain gases in the atmosphere.",
      "Carbon dioxide and water vapor are green-house gases.",
      "Oxygen (O2) and nitrogen (N2) are transparent to infrared radiation",
      "The greater the percentage of green-house gases in the atmosphere, the cooler the earth should be."
    ],
    "answerIndex": 3,
    "explanation": "This statement is false: more greenhouse gases trap more heat and make the Earth warmer."
  },
  {
    "sourceNumber": 71,
    "prompt": "In which of the following is the type of natural resource and the given example CORRECTLY paired?",
    "options": [
      "Renewable resources; copper",
      "Renewable resources; crops",
      "Non-Renewable Resources; animal wool",
      "Non-Renewable Resources; water"
    ],
    "answerIndex": 1,
    "explanation": "Crops can be grown again, so they are renewable. Copper is non-renewable, while wool and water are renewable."
  },
  {
    "sourceNumber": 72,
    "prompt": "Which of the following compound is a Bronsted-Lowry base?",
    "options": [
      "BF3",
      "NH3",
      "HCl",
      "H2S"
    ],
    "answerIndex": 1,
    "explanation": "A Bronsted-Lowry base accepts a proton: NH3 + H+ → NH4+."
  },
  {
    "sourceNumber": 73,
    "prompt": "For the dissociation of HNO2: HNO2(aq) ⇌ NO2-(aq) + H+(aq) What is the percent ionization of a 0.5 M solution of HNO2? (Ka of HNO2 = 7.1 × 10-4)",
    "options": [
      "0.2 %",
      "1.8%",
      "3.8 %",
      "9.1%"
    ],
    "answerIndex": 2,
    "explanation": "x = √(Ka × C) = √(7.1 × 10-4 × 0.5) = 0.0188 M. Percent ionization = (0.0188/0.5) × 100 = 3.8%."
  },
  {
    "sourceNumber": 74,
    "prompt": "A 0.47 M aqueous solution of a weak base has a pOH of 2. What is Kb for the weak base?",
    "options": [
      "2.17 × 10-4",
      "3.14 × 10-3",
      "1.0 × 10-2",
      "4.4 × 10-1"
    ],
    "answerIndex": 0,
    "explanation": "[OH-] = 10-2 = 0.01 M. Kb = (0.01)2 / (0.47 - 0.01) = 2.17 × 10-4. Note: the answer key in your file says B, which is incorrect.\nSource note: The answer PDF prints Answer: A, while its note refers to file key B; both statements are retained."
  },
  {
    "sourceNumber": 75,
    "prompt": "A student was given a standard Zn(s)/Zn2+(aq) half-cell and another half-cell containing copper immersed in 1.00 M CuSO4(aq). When the Zn was connected as the anode at 25°C, the cell potential reading on the voltmeter shows 1.1 V. Which of the following is NOT correct regarding the cell potential measurement?",
    "options": [
      "The mass of copper was increased during the cell potential measurement",
      "The circuit is completed inside the cell by migration of ions through the salt bridge.",
      "The zinc electrode was dissolved and the blue color CuSO4 solution would fade.",
      "Electrons travel through the external circuit from copper cathode to the zinc anode."
    ],
    "answerIndex": 3,
    "explanation": "This is the incorrect statement. Electrons flow from the zinc anode to the copper cathode, not the reverse."
  },
  {
    "sourceNumber": 76,
    "prompt": "Which of the following polymer structure represent polypropylene?",
    "options": [
      "Polymer structure A",
      "Polymer structure B",
      "Polymer structure C",
      "Polymer structure D"
    ],
    "figure": "/chemistry-2017/figures/q76.png",
    "answerIndex": 2,
    "explanation": "Polypropylene's repeating unit is -CH2-CH(CH3)-. A is polyethylene, B is PVC and D is PMMA (Perspex)."
  },
  {
    "sourceNumber": 77,
    "prompt": "The following reaction can be used for the synthesis of CH3CH=CHCH3 as a desired product. CH3CH2CHBrCH3 + CH3S- → CH3CH=CHCH3 + CH3SH + Br- Which of the following is the atom economy for the above reaction? (Atomic masses: H=1; C=12; S=32 and Br=80)",
    "options": [
      "30.43%",
      "48%",
      "56%",
      "80%"
    ],
    "figure": "/chemistry-2017/figures/q77.png",
    "answerIndex": 0,
    "explanation": "Atom economy = mass of desired product / total mass of reactants × 100. C4H8 = 56; C4H9Br (137) + CH3S- (47) = 184. So 56/184 × 100 = 30.43%."
  },
  {
    "sourceNumber": 78,
    "prompt": "Which of the following process involves preventing the growth of bacteria, fungi and reducing the oxidation of fats?",
    "options": [
      "Haber-Bosch",
      "Tanning",
      "Food preservation",
      "Contact"
    ],
    "answerIndex": 2,
    "explanation": "Food preservation stops bacteria and fungi from growing and slows the oxidation of fats."
  },
  {
    "sourceNumber": 79,
    "prompt": "Which of the following is the overall reaction for electrolysis of molten NaCl?",
    "options": [
      "Na(l) + 1/2 Cl2(g) → Na+(l) + Cl-(l)",
      "Na+(l) + Cl-(l) → Na(l) + 1/2 Cl2(g)",
      "H2(g) + 1/2 O2(g) → H2O(g)",
      "H2O(g) → H2(g) + 1/2 O2(g)"
    ],
    "answerIndex": 1,
    "explanation": "Na+ is reduced to sodium and Cl- is oxidized to chlorine: Na+ + Cl- → Na + 1/2 Cl2."
  },
  {
    "sourceNumber": 80,
    "prompt": "Which of the following occur during the electrolysis of dilute H2SO4?",
    "options": [
      "SO42- is discharged at the anode",
      "The overall reaction is: H2(g) + 1/2 O2(g) → H2O(g)",
      "H+ is discharged at the negative electrode",
      "A basic solution is formed"
    ],
    "answerIndex": 2,
    "explanation": "At the cathode, 2H+ + 2e- → H2. At the anode water is oxidized to O2, not sulfate."
  }
] as Chemistry2017PackageQuestion[],
  },
} as const;
