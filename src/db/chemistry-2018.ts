import type { Question } from './schema';

export type ChemistryPackageQuestion = Omit<Question, 'id' | 'examId' | 'order'> & { sourceNumber: number };

export const chemistry2018Packages = {
  'chemistry-2018-v1': {
    title: 'Chemistry 2018 E.C. Entrance Exam · Version 1',
    year: 2018,
    durationMinutes: 0,
    questions: [
  {
    "sourceNumber": 1,
    "prompt": "Who used the 'cathode ray tube' to discover the electron and determine its charge to mass ratio?",
    "options": [
      "Robert. A. Millikan",
      "James Chadwick",
      "J.J. Thomson",
      "Ernest Rutherford"
    ],
    "answerIndex": 2,
    "explanation": "J.J. Thomson used cathode-ray tube experiments to discover the electron and measure its charge-to-mass ratio. Millikan measured the electron's charge (oil-drop experiment)."
  },
  {
    "sourceNumber": 2,
    "prompt": "Among the following postulates of Dalton's atomic theory, the one that was modified in the modern atomic theory is",
    "options": [
      "Atoms are indivisible",
      "Atoms are the smallest particle of all elements",
      "Atoms of more than one element combine to form compounds",
      "Atoms are indestructible"
    ],
    "answerIndex": 0,
    "explanation": "The idea that atoms are indivisible was modified: atoms are made of protons, neutrons and electrons."
  },
  {
    "sourceNumber": 3,
    "prompt": "Which of the following statements can be used as an example to describe the law of definite proportion?",
    "options": [
      "48g of magnesium ribbon burns in excess oxygen to form 80g of magnesium oxide",
      "The mass in gram of oxygen to phosphorus in P4O10 to that in P4O6 is in 3:2 ratio",
      "White chalk consists of the elements Calcium, carbon and oxygen which are combined in the mass ratio of 10:3:12 regardless of its source.",
      "Water is a colorless liquid at room temperature"
    ],
    "answerIndex": 2,
    "explanation": "The law of definite proportion says a compound always has the same elements in the same mass ratio regardless of source. Chalk is the example (Ca : C : O = 10 : 3 : 12). B illustrates multiple proportions."
  },
  {
    "sourceNumber": 4,
    "prompt": "The statement 'The properties of the elements are periodic functions of their atomic masses' is the",
    "options": [
      "Law of mass action",
      "Mendeleev's periodic law",
      "Modern periodic law",
      "Law of definite proportion"
    ],
    "answerIndex": 1,
    "explanation": "Mendeleev arranged elements by increasing atomic mass. The modern periodic law uses atomic number."
  },
  {
    "sourceNumber": 5,
    "prompt": "What was the main conclusion of the Rutherford Gold Foil Experiment conducted by Ernest Rutherford?",
    "options": [
      "Electrons carry a negative charge.",
      "A proton is a hydrogen atom without an electron.",
      "Electrons move around the nucleus in fixed orbits.",
      "Most of the mass and all the positive charge of an atom are concentrated in a very small nucleus"
    ],
    "answerIndex": 3,
    "explanation": "Most alpha particles passed through but a few were deflected strongly, showing that nearly all the mass and all the positive charge are concentrated in a tiny nucleus."
  },
  {
    "sourceNumber": 6,
    "prompt": "The number of protons, neutrons and electrons respectively in Cd2+ are _____.",
    "options": [
      "48, 64, 48",
      "48, 64, 46",
      "48, 64, 50",
      "48, 63, 46"
    ],
    "answerIndex": 1,
    "explanation": "Cd has Z = 48 and (mass number 112) 64 neutrons. Cd²⁺ has lost 2 electrons: 48 − 2 = 46 electrons."
  },
  {
    "sourceNumber": 7,
    "prompt": "12 grams of magnesium react with 48 grams of sulphur as the equation given below: Mg(s) + S(s) → MgS(s) (molar mass of Mg=24, S=32). Which of the following statement is not true from the information given above?",
    "options": [
      "Sulphur is an excess reactant",
      "Magnesium is the limiting reactant",
      "28g of magnesium sulfide is produced",
      "16 gram of sulfur is left (unreacted)"
    ],
    "answerIndex": 3,
    "explanation": "Mg = 12/24 = 0.5 mol; S = 48/32 = 1.5 mol. Mg is limiting, S is in excess, and 0.5 mol MgS = 28 g forms. S used = 0.5 mol = 16 g, so 32 g (not 16 g) of S is left. Statement D is the false one."
  },
  {
    "sourceNumber": 8,
    "prompt": "One of the following remain the same as we move down the group",
    "options": [
      "Effective nuclear charge and atomic size",
      "Valence electron and effective nuclear charge",
      "Valence electron and nuclear charge",
      "Ionization energy and electron affinity"
    ],
    "answerIndex": 1,
    "explanation": "Down a group the number of valence electrons stays the same and the effective nuclear charge stays almost constant, while atomic size increases and ionization energy decreases."
  },
  {
    "sourceNumber": 9,
    "prompt": "To which group and periods of the periodic table does an element with atomic number 33 belong?",
    "options": [
      "Group IIIB and period 4",
      "Group IIIA and period 4",
      "Group VA and period 4",
      "Group IV and period 4"
    ],
    "answerIndex": 2,
    "explanation": "Z = 33 is arsenic: [Ar] 4s² 3d¹⁰ 4p³. It has 5 valence electrons (group VA) and its highest shell is n = 4 (period 4)."
  },
  {
    "sourceNumber": 10,
    "prompt": "An element X has two naturally occurring isotopes. The information about these isotopes is given in the table below. Isotope X-40 (Atomic Mass 40 u, Natural Abundance 80%) and Isotope X-44 (Atomic Mass 44 u, Natural Abundance 20%). What is the average atomic mass of element X?",
    "options": [
      "40.8 u",
      "41.5 u",
      "40.0 u",
      "42.0 u"
    ],
    "answerIndex": 0,
    "explanation": "Average atomic mass = (40 × 0.80) + (44 × 0.20) = 32 + 8.8 = 40.8 u."
  },
  {
    "sourceNumber": 11,
    "prompt": "In which of the following blocks of the periodic table does an element with atomic number 16 located?",
    "options": [
      "s",
      "p",
      "d",
      "f"
    ],
    "answerIndex": 1,
    "explanation": "Z = 16 is sulfur: [Ne] 3s² 3p⁴. Its last electron enters a p subshell, so it is in the p-block."
  },
  {
    "sourceNumber": 12,
    "prompt": "All of the following compounds contain ionic and covalent bonds except:",
    "options": [
      "NH4Cl",
      "CaCO3",
      "NH3BF3",
      "Na3PO4"
    ],
    "answerIndex": 2,
    "explanation": "NH₃BF₃ (the NH₃→BF₃ adduct) has only covalent and dative bonds and no ionic bond. NH₄Cl, CaCO₃ and Na₃PO₄ contain both ionic and covalent bonds."
  },
  {
    "sourceNumber": 13,
    "prompt": "Which of the following molecules considered to be a polar molecule?",
    "options": [
      "NH3",
      "BF3",
      "CO2",
      "CCl4"
    ],
    "answerIndex": 0,
    "explanation": "NH₃ is pyramidal with a lone pair, so its dipoles do not cancel. BF₃, CO₂ and CCl₄ are symmetrical and non-polar."
  },
  {
    "sourceNumber": 14,
    "prompt": "Which one of the following molecules does not contain dative bond?",
    "options": [
      "H3O+",
      "NH3",
      "NH3BF3",
      "NH4+"
    ],
    "answerIndex": 1,
    "explanation": "NH₃ has only normal covalent bonds. H₃O⁺, NH₄⁺ and NH₃BF₃ each contain a dative (coordinate) bond."
  },
  {
    "sourceNumber": 15,
    "prompt": "The attraction force which is created by a temporary redistribution of electrons in neighboring atom is called?",
    "options": [
      "Hydrogen bond",
      "London dispersion",
      "Dipole-dipole",
      "Ionic bond"
    ],
    "answerIndex": 1,
    "explanation": "London dispersion forces arise from temporary (instantaneous) dipoles caused by momentary uneven electron distribution."
  },
  {
    "sourceNumber": 16,
    "prompt": "Which one of the following does the sulphur atom have the lowest oxidation number?",
    "options": [
      "SO3",
      "S2F10",
      "H2SO3",
      "H2S"
    ],
    "answerIndex": 3,
    "explanation": "Oxidation numbers of S: SO₃ +6; S₂F₁₀ +5; H₂SO₃ +4; H₂S −2. The lowest is −2 in H₂S."
  },
  {
    "sourceNumber": 17,
    "prompt": "The concept like dissolves like is illustrated by which of the following?",
    "options": [
      "NaCl is more soluble in CCl4 than water",
      "I2 is more soluble in CCl4 than water",
      "CuSO4 is more soluble in CCl4 than water",
      "CCl4 soluble in water"
    ],
    "answerIndex": 1,
    "explanation": "“Like dissolves like”: non-polar I₂ dissolves better in non-polar CCl₄ than in polar water. Ionic NaCl and CuSO₄ dissolve in water."
  },
  {
    "sourceNumber": 18,
    "prompt": "What is the mole fraction of methanol (CH3OH) in a mixture of equal mass of methanol and water?",
    "options": [
      "0.36",
      "0.64",
      "0.53",
      "0.44"
    ],
    "answerIndex": 0,
    "explanation": "Take 32 g of each: methanol = 1 mol; water = 32/18 = 1.78 mol. Mole fraction of methanol = 1/(1 + 1.78) = 0.36."
  },
  {
    "sourceNumber": 19,
    "prompt": "Which of the following acid is a monoprotic acid?",
    "options": [
      "H2SO4",
      "CH3COOH",
      "H3PO4",
      "H2CO3"
    ],
    "answerIndex": 1,
    "explanation": "CH₃COOH releases one H⁺ per molecule (monoprotic). H₂SO₄ and H₂CO₃ are diprotic and H₃PO₄ is triprotic."
  },
  {
    "sourceNumber": 20,
    "prompt": "What is the pH of a solution that has a [OH-] of 10,000 times greater than a solution with pOH of 5?",
    "options": [
      "2",
      "13",
      "14",
      "1"
    ],
    "answerIndex": 1,
    "explanation": "pOH = 5 gives [OH⁻] = 10⁻⁵ M. 10 000 times greater is 10⁻¹ M, so pOH = 1 and pH = 14 − 1 = 13."
  },
  {
    "sourceNumber": 21,
    "prompt": "Student A and Student B are grade 12 students. They carry out laboratory experiment on detection of metallic ions in different salts as per their laboratory assistance intended them to do so. Student A achieved yellow color after he carry out the flame tests of different salts whereas Student B obtained green color from the same tests on different salts. Which ions did Student A and Student B detected respectively?",
    "options": [
      "Ca2+ & K+",
      "Na+ & Ba2+",
      "Ca2+ & Mg2+",
      "Ba2+ & Li+"
    ],
    "answerIndex": 1,
    "explanation": "Sodium gives a yellow flame; barium gives a green flame."
  },
  {
    "sourceNumber": 22,
    "prompt": "Which of the following is an example of double displacement reaction?",
    "options": [
      "Cl2 + 2KI → 2KCl + I2",
      "NaHCO3 → Na2CO3 + CO2 + H2O",
      "Na2O + H2O → 2NaOH",
      "NaCl + AgNO3 → AgCl + NaNO3"
    ],
    "answerIndex": 3,
    "explanation": "A double displacement reaction exchanges ions between two compounds: NaCl + AgNO₃ → AgCl + NaNO₃."
  },
  {
    "sourceNumber": 23,
    "prompt": "Which of the following is correct statement about endothermic reaction?",
    "options": [
      "Heat energy is written in the right side of the equation",
      "Enthalpy change of the reaction has a negative value",
      "Chemical reaction that releases heat energy to the surrounding.",
      "Heat is absorbed to the system from the surrounding."
    ],
    "answerIndex": 3,
    "explanation": "In an endothermic reaction heat is absorbed from the surroundings and ΔH is positive."
  },
  {
    "sourceNumber": 24,
    "prompt": "The two gaseous elements that can be obtained from atmosphere by fractional distillation of liquid air are:",
    "options": [
      "Nitrogen and hydrogen",
      "Oxygen and hydrogen",
      "Nitrogen and oxygen",
      "Ammonia and carbon dioxide"
    ],
    "answerIndex": 2,
    "explanation": "Liquid air is fractionally distilled to give nitrogen (b.p. −196 °C) and oxygen (b.p. −183 °C)."
  },
  {
    "sourceNumber": 25,
    "prompt": "According to Markovnikov's rule, the alcohol produced from propene, CH2=CH-CH3, during the addition of water in the presence of acid catalyst is",
    "options": [
      "2-propanol",
      "1-propanol",
      "Hexanol",
      "2-hexanol"
    ],
    "answerIndex": 0,
    "explanation": "By Markovnikov's rule H adds to the carbon with more hydrogens, and OH goes to the middle carbon, giving CH₃CH(OH)CH₃ (2-propanol)."
  },
  {
    "sourceNumber": 26,
    "prompt": "Which of the following molecules does not exhibit geometrical isomerism?",
    "options": [
      "2-butene",
      "1-butene",
      "3-hexene",
      "1,2-dichloro ethene"
    ],
    "answerIndex": 1,
    "explanation": "1-Butene has two identical H atoms on one double-bond carbon (CH₂=), so it has no cis-trans isomers. The others do."
  },
  {
    "sourceNumber": 27,
    "prompt": "4-ethyl-2,3-dimethyl heptane contains ____ tertiary, ___ secondary and ___ primary carbon atoms, respectively.",
    "options": [
      "3, 3, 5",
      "3, 2, 4",
      "4, 3, 2",
      "2, 2, 4"
    ],
    "answerIndex": 0,
    "explanation": "In 4-ethyl-2,3-dimethylheptane: tertiary carbons = C2, C3, C4 (3); secondary = C5, C6 and the ethyl CH₂ (3); primary = C1, C7, the two methyl carbons and the ethyl CH₃ (5)."
  },
  {
    "sourceNumber": 28,
    "prompt": "Among the following methods, which one can be used to prepare alkyne in the laboratory?",
    "options": [
      "Dehydration of alcohols with concentrated H2SO4",
      "Hydrogenation of alkene with a metal catalyst.",
      "Dehydrohalogenation of alkyl halides with a base",
      "Dehydrohalogenation of Vicinal dihalides with a base."
    ],
    "answerIndex": 3,
    "explanation": "Alkynes are prepared by double dehydrohalogenation of vicinal dihalides with a strong base (e.g. NaNH₂ or alcoholic KOH)."
  },
  {
    "sourceNumber": 29,
    "prompt": "What is the wavelength of a photon emitted when a hydrogen atom undergoes a transition from n=5 to n=2?",
    "options": [
      "434 mm",
      "434 pm",
      "434 nm",
      "434 um"
    ],
    "answerIndex": 2,
    "explanation": "1/λ = R(1/2² − 1/5²) = 1.097 × 10⁷ × 0.21 = 2.30 × 10⁶ m⁻¹, so λ = 4.34 × 10⁻⁷ m = 434 nm (the Balmer Hγ line)."
  },
  {
    "sourceNumber": 30,
    "prompt": "An electron in a Bohr hydrogen atom has energy of -5.45×10⁻¹⁹ J. The value of n for this electron is _____.",
    "options": [
      "2",
      "3",
      "4",
      "5"
    ],
    "answerIndex": 0,
    "explanation": "E = −2.18 × 10⁻¹⁸/n², so n² = 2.18 × 10⁻¹⁸ / 5.45 × 10⁻¹⁹ = 4 and n = 2."
  },
  {
    "sourceNumber": 31,
    "prompt": "In hydrogen atomic spectrum, a series limit is found at 12186 cm⁻¹. Then it belongs to",
    "options": [
      "Lyman series",
      "Paschen series",
      "Balmer series",
      "Brackett series"
    ],
    "answerIndex": 1,
    "explanation": "Series limit = R/n². R/9 = 109 678/9 = 12 186 cm⁻¹, so n = 3: the Paschen series."
  },
  {
    "sourceNumber": 32,
    "prompt": "What is the wavelength associated with an electron of mass, m=9.11×10⁻²⁸ g, travelling at 10% of the velocity of light?",
    "options": [
      "6.06×10⁻¹⁵ m",
      "2.42×10⁻¹⁵ m",
      "6.06×10⁻¹² m",
      "2.42×10⁻¹¹ m"
    ],
    "answerIndex": 3,
    "explanation": "λ = h/mv. m = 9.11 × 10⁻³¹ kg, v = 0.1 × 3 × 10⁸ = 3 × 10⁷ m/s. λ = 6.626 × 10⁻³⁴ / (9.11 × 10⁻³¹ × 3 × 10⁷) = 2.42 × 10⁻¹¹ m."
  },
  {
    "sourceNumber": 33,
    "prompt": "For the four quantum numbers needed to describe an electron, which of these combinations are not possible?",
    "options": [
      "(1, 0, 0, +1/2)",
      "(2, 1, 1, -1/2)",
      "(3, 2, -2, -1/2)",
      "(1, 0, -1, +1/2)"
    ],
    "answerIndex": 3,
    "explanation": "If l = 0, mₗ can only be 0. So (1, 0, −1, +1/2) is impossible."
  },
  {
    "sourceNumber": 34,
    "prompt": "Which of the following is the most stable electronic configuration for the element 24Cr?",
    "options": [
      "1s² 2s² 2p⁶ 3s² 3p⁶ 4s² 3d⁴",
      "1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹ 3d⁵",
      "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁶",
      "1s² 2s² 2p⁶ 3s² 3p⁶ 3d⁴ 4s²"
    ],
    "answerIndex": 1,
    "explanation": "Chromium is an exception: 4s¹ 3d⁵ (half-filled d subshell) is more stable than 4s² 3d⁴.\nSource note: Options A and D describe the same electron configuration in different subshell order; the supplied key B is retained."
  },
  {
    "sourceNumber": 35,
    "prompt": "Which pairs of molecules is geometrically similar?",
    "options": [
      "CF4 and SF4",
      "NCl3 and BF3",
      "CO2 and OF2",
      "NH3 and PH3"
    ],
    "answerIndex": 3,
    "explanation": "NH₃ and PH₃ are both trigonal pyramidal (AX₃E). CF₄ is tetrahedral and SF₄ see-saw; NCl₃ is pyramidal and BF₃ trigonal planar; CO₂ is linear and OF₂ bent."
  },
  {
    "sourceNumber": 36,
    "prompt": "What hybridization change, if any occurs at the underlined atom in the following reaction? CO2 + H2O → H2CO3 (underlined atom is C in CO2)",
    "options": [
      "Sp2 to sp3",
      "sp to sp2",
      "sp3 to sp3d",
      "No hybridization change observed"
    ],
    "answerIndex": 1,
    "explanation": "C in CO₂ is sp (linear); in H₂CO₃ it is bonded to three groups, so it is sp². The change is sp → sp²."
  },
  {
    "sourceNumber": 37,
    "prompt": "Which of the following molecules does not obey the octet rule?",
    "options": [
      "NCl3",
      "CCl4",
      "CO2",
      "ClO2"
    ],
    "answerIndex": 3,
    "explanation": "ClO₂ has an odd number of electrons (19 valence), so it cannot satisfy the octet rule. NCl₃, CCl₄ and CO₂ obey it."
  },
  {
    "sourceNumber": 38,
    "prompt": "Which of the following explains why gases are highly compressible?",
    "options": [
      "Gas particles are tightly packed together.",
      "Gas particles have weak intermolecular forces.",
      "Gas particles are far apart and have large empty spaces between them.",
      "Gas particles lose energy when compressed."
    ],
    "answerIndex": 2,
    "explanation": "Gas particles are far apart with large empty spaces between them, so they can be pushed closer together."
  },
  {
    "sourceNumber": 39,
    "prompt": "At what temperature will the volume of a gas be double if its original temperature is 27°C at constant pressure?",
    "options": [
      "150 K",
      "300 K",
      "600 K",
      "700 K"
    ],
    "answerIndex": 2,
    "explanation": "At constant pressure V ∝ T. To double V, T must double: 27 °C = 300 K, so T = 600 K."
  },
  {
    "sourceNumber": 40,
    "prompt": "The rate of diffusion of methane (CH4) is twice that of an unknown gas. What is the molecular mass of the unknown gas?",
    "options": [
      "32",
      "64",
      "44",
      "48"
    ],
    "answerIndex": 1,
    "explanation": "r(CH₄)/r(X) = √(M(X)/16) = 2, so M(X) = 4 × 16 = 64."
  },
  {
    "sourceNumber": 41,
    "prompt": "The intermolecular force of three liquids is given as follow: Liquid A < Liquid B < Liquid C. Which statement is correct?",
    "options": [
      "Molar heat of vaporization: liquid A > Liquid B > liquid C",
      "Normal boiling point: Liquid B < liquid A < liquid C",
      "Rate of vaporization: liquid C < Liquid B < liquid A",
      "Vapor pressure liquid C > Liquid B > liquid A"
    ],
    "answerIndex": 2,
    "explanation": "Stronger intermolecular forces give a higher boiling point, higher heat of vaporization, lower vapour pressure and lower rate of vaporization. So with forces A < B < C, the rate of vaporization is C < B < A."
  },
  {
    "sourceNumber": 42,
    "prompt": "The rate of a chemical reaction will be increased by all of the following factors EXCEPT.",
    "options": [
      "the presence of a high activation energy",
      "increasing the surface area of a reactant",
      "the presence of a catalyst",
      "an increase in temperature"
    ],
    "answerIndex": 0,
    "explanation": "A high activation energy slows a reaction. Larger surface area, a catalyst and higher temperature all speed it up."
  },
  {
    "sourceNumber": 43,
    "prompt": "What is the process that converts liquid vegetable oils to solid fats?",
    "options": [
      "Hydration",
      "Hydrogenation",
      "Hydrolysis",
      "Saponification"
    ],
    "answerIndex": 1,
    "explanation": "Hydrogenation adds H₂ to the C=C bonds of unsaturated oils (Ni catalyst), giving solid fats."
  },
  {
    "sourceNumber": 44,
    "prompt": "The correct relationship between Kc and Kp for the reaction CO(g) + H2O(g) ↔ CO2(g) + H2(g) at equilibrium is",
    "options": [
      "Kp = Kc(RT)²",
      "Kp = Kc(RT)",
      "Kp = Kc",
      "Kp = Kc(RT)⁴"
    ],
    "answerIndex": 2,
    "explanation": "Δn(gas) = 2 − 2 = 0, so Kp = Kc(RT)⁰ = Kc."
  },
  {
    "sourceNumber": 45,
    "prompt": "At 445°C Kc for the following reaction is 0.020. 2HI(g) ↔ H2(g) + I2(g). A mixture of H2, I2 and HI in a vessel at 445°C has the following concentrations: [HI] = 2.0 M, [H2] = 0.50 M and [I2] = 0.10 M. Which one of the following statements concerning the reaction quotient, Qc, is True for the above system?",
    "options": [
      "Qc = Kc; the system is at equilibrium",
      "Qc is less than Kc; more H2 and I2 will be produced.",
      "Qc is less than Kc; more HI will be produced.",
      "Qc is greater than Kc; more H2 and I2 will be produced."
    ],
    "answerIndex": 1,
    "explanation": "Qc = [H₂][I₂]/[HI]² = (0.50 × 0.10)/(2.0)² = 0.0125. This is less than Kc (0.020), so the reaction shifts right and more H₂ and I₂ form."
  },
  {
    "sourceNumber": 46,
    "prompt": "When propene, C3H6 undergo a complete combustion reaction, what will be the coefficient of oxygen?",
    "options": [
      "9",
      "6",
      "4",
      "3"
    ],
    "answerIndex": 0,
    "explanation": "2C₃H₆ + 9O₂ → 6CO₂ + 6H₂O (smallest whole numbers), so the coefficient of O₂ is 9."
  },
  {
    "sourceNumber": 47,
    "prompt": "The percentage ionization of a 0.01 mol/L weak acid HA solution whose pH is 4 is",
    "options": [
      "0.1%",
      "1%",
      "2.5%",
      "4%"
    ],
    "answerIndex": 1,
    "explanation": "pH = 4 gives [H⁺] = 10⁻⁴ M. Percent ionization = (10⁻⁴ / 0.01) × 100 = 1%."
  },
  {
    "sourceNumber": 48,
    "prompt": "The pH from the titration of weak acid and strong base at the equivalent point is --------",
    "options": [
      "below 7",
      "equal to 7",
      "above 7",
      "not determined"
    ],
    "answerIndex": 2,
    "explanation": "At the equivalence point the solution contains the conjugate base of the weak acid, which hydrolyses to give OH⁻, so pH > 7."
  },
  {
    "sourceNumber": 49,
    "prompt": "The conjugate base and conjugate acid for hydrogen carbonate ion, HCO3- respectively is",
    "options": [
      "CO3²⁻ and HCO3⁻",
      "H2CO3 and CO3²⁻",
      "CO3²⁻ and H2CO3",
      "HCO3⁻ and H2CO3"
    ],
    "answerIndex": 2,
    "explanation": "HCO₃⁻ gains H⁺ to form H₂CO₃ (its conjugate acid) and loses H⁺ to form CO₃²⁻ (its conjugate base). The order asked is base first: CO₃²⁻ and H₂CO₃."
  },
  {
    "sourceNumber": 50,
    "prompt": "The dissociation constant of a weak acid is 1×10⁻⁴. In order to prepare a buffer solution with a pH = 5, the (acid)/(salt) ratio should be",
    "options": [
      "1:10",
      "4:5",
      "10:1",
      "5:4"
    ],
    "answerIndex": 0,
    "explanation": "pH = pKa + log([salt]/[acid]). pKa = 4, so 5 = 4 + log(salt/acid), giving salt/acid = 10. Acid : salt = 1 : 10."
  },
  {
    "sourceNumber": 51,
    "prompt": "What is the product for the following reaction given below? CH3CH2CH2COOCH2CH3 with LiAlH4",
    "options": [
      "CH3CH2CH2COOH & CH3CH2OH",
      "CH3CH2CH2CH2OH & CH3CH2OH",
      "CH3CH2CH2COOH & CH3COOH",
      "CH3CH2CH2CHO & CH3CH2OH"
    ],
    "answerIndex": 1,
    "explanation": "LiAlH₄ reduces an ester to two alcohols: CH₃CH₂CH₂CH₂OH (1-butanol) and CH₃CH₂OH (ethanol)."
  },
  {
    "sourceNumber": 52,
    "prompt": "Which of the following combinations does NOT form a buffer solution?",
    "options": [
      "NH3/HCl in 2:1 mole ratio",
      "HNO3/KNO3 in 1:1 mole ratio",
      "N2H4/N2H5Cl",
      "HCOOH/HCOOK"
    ],
    "answerIndex": 1,
    "explanation": "A buffer needs a weak acid/base and its conjugate. HNO₃ is a strong acid, so HNO₃/KNO₃ is not a buffer. In A, 2 mol NH₃ + 1 mol HCl leaves NH₃ and NH₄Cl, which is a buffer."
  },
  {
    "sourceNumber": 53,
    "prompt": "Which of the following salts give acidic solutions when dissolved in water? I) N2H5NO3 II) K2CO3 III) NaBr IV) CH3COONa V) NH4Cl",
    "options": [
      "II, V",
      "I, V",
      "I, III, V",
      "I, III, V"
    ],
    "answerIndex": 1,
    "explanation": "N₂H₅⁺ (conjugate acid of weak base hydrazine) and NH₄⁺ are weak acids, so I and V are acidic. K₂CO₃ and CH₃COONa are basic, and NaBr is neutral.\nSource note: Options C and D are identical in the uploaded Questions Only PDF; the supplied key B and explanation are retained."
  },
  {
    "sourceNumber": 54,
    "prompt": "Which substance is the reducing agent in the following reaction? 4H+(aq) + 2Cl-(aq) + MnO2(s) → Cl2(g) + Mn2+ (aq) + 2H2O(l)",
    "options": [
      "H+(aq)",
      "Cl-(aq)",
      "Cl2(g)",
      "MnO2(s)"
    ],
    "answerIndex": 1,
    "explanation": "Cl⁻ is oxidised to Cl₂ (loses electrons), so Cl⁻ is the reducing agent. MnO₂ is the oxidising agent."
  },
  {
    "sourceNumber": 55,
    "prompt": "Which one of the following statements is not true regarding the electrolysis of concentrated sodium chloride solution?",
    "options": [
      "Chlorine gas is produced at the anode.",
      "Oxygen gas is produced at the anode.",
      "Hydrogen gas is formed at the cathode.",
      "After the electrolysis, the remaining solution becomes basic."
    ],
    "answerIndex": 1,
    "explanation": "In concentrated NaCl solution Cl₂ is discharged at the anode (not O₂), H₂ forms at the cathode, and the solution becomes basic (NaOH). So B is false."
  },
  {
    "sourceNumber": 56,
    "prompt": "The volume of O2 formed at STP when Na2SO4 is electrolyzed by passing 100A in 965 seconds?",
    "options": [
      "9.6 L",
      "22.4 L",
      "5.6 L",
      "0.25 L"
    ],
    "answerIndex": 2,
    "explanation": "Q = It = 100 × 965 = 96 500 C = 1 F. 4OH⁻ → O₂ + 2H₂O + 4e⁻, so 1 mol e⁻ gives 0.25 mol O₂ = 0.25 × 22.4 = 5.6 L at STP."
  },
  {
    "sourceNumber": 57,
    "prompt": "If the reaction proceeds spontaneously, which of the following sets of conditions is satisfied?",
    "options": [
      "ΔG° < 0, K < 1, E° < 0",
      "ΔG° > 0, K > 1, E° < 0",
      "ΔG° < 0, K > 1, E° > 0",
      "ΔG° > 0, K < 1, E° < 0"
    ],
    "answerIndex": 2,
    "explanation": "A spontaneous reaction has ΔG° < 0, K > 1 and E°cell > 0."
  },
  {
    "sourceNumber": 58,
    "prompt": "Which one of the following is not true about electroplating of a tray made of iron with chromium?",
    "options": [
      "Chromium metal placed in the anode",
      "A tray made of iron placed in the cathode",
      "Use iron salt solution as an electrolyte",
      "Use chromium salt solution as an electrolyte"
    ],
    "answerIndex": 2,
    "explanation": "In electroplating with chromium, the electrolyte must be a chromium salt solution. Using an iron salt (C) is not true. Chromium is the anode and the iron tray the cathode."
  },
  {
    "sourceNumber": 59,
    "prompt": "Two cells are connected in series. One contains AgNO3 and the other contains CuSO4. If 8g of Cu is deposited at one electrode, how many grams of Ag is deposited at the other electrode? (molar mass Ag=108 g/mol, Cu=64 g/mol)",
    "options": [
      "4",
      "14",
      "27",
      "54"
    ],
    "answerIndex": 2,
    "explanation": "8 g Cu = 0.125 mol; Cu²⁺ + 2e⁻, so 0.25 mol e⁻ pass. Ag⁺ + e⁻ → Ag gives 0.25 mol Ag = 0.25 × 108 = 27 g."
  },
  {
    "sourceNumber": 60,
    "prompt": "Which industrial chemicals mismatched with its manufacturing process?",
    "options": [
      "NH3 - Haber-Bosch process",
      "HNO3 - Ostwald process",
      "H2SO4 - Contact process",
      "Na2CO3 - Frasch process"
    ],
    "answerIndex": 3,
    "explanation": "Na₂CO₃ is made by the Solvay process. The Frasch process is for mining sulfur."
  },
  {
    "sourceNumber": 61,
    "prompt": "Among the following nitrogen-based fertilizers which is a high percentage nitrogen content?",
    "options": [
      "Anhydrous ammonia",
      "Urea-ammonium nitrate (UAN) solutions",
      "Urea",
      "DAP"
    ],
    "answerIndex": 0,
    "explanation": "Nitrogen content: anhydrous ammonia about 82%, urea about 46%, UAN about 28–32%, DAP about 18%."
  },
  {
    "sourceNumber": 62,
    "prompt": "All of the following undergoes addition polymerization except",
    "options": [
      "Polyvinyl chloride (PVC)",
      "Teflon",
      "Nylon",
      "Polystyrene"
    ],
    "answerIndex": 2,
    "explanation": "Nylon is a condensation polymer (polyamide). PVC, Teflon and polystyrene are addition polymers."
  },
  {
    "sourceNumber": 63,
    "prompt": "The correct order of preparatory stages in the tanning processes of animal hide or skin?",
    "options": [
      "Soaking → scudding → flesh removal → hair removal → deliming → curing",
      "Scudding → soaking → flesh removal → hair removal → curing → deliming",
      "Deliming → flesh removal → hair removal → soaking → scudding → curing",
      "Curing → soaking → flesh removal → hair removal → scudding → deliming"
    ],
    "answerIndex": 3,
    "explanation": "The preparatory stages are curing, soaking, flesh removal, hair removal, scudding and deliming (order D)."
  },
  {
    "sourceNumber": 64,
    "prompt": "What substance is used to bleach the brown syrup in the process of sugar manufacturing?",
    "options": [
      "Potassium chlorate",
      "Sulfur dioxide",
      "Calcium chloride",
      "Sodium hypochlorite"
    ],
    "answerIndex": 1,
    "explanation": "Sulfur dioxide is used to bleach the brown syrup in sugar manufacturing."
  },
  {
    "sourceNumber": 65,
    "prompt": "Which one of the following is a thermosetting plastic?",
    "options": [
      "Bakelite",
      "Polyethylene",
      "Dacron",
      "Polyvinyl chloride"
    ],
    "answerIndex": 0,
    "explanation": "Bakelite is a thermosetting plastic. Polyethylene, Dacron (a polyester fibre) and PVC are thermoplastics."
  },
  {
    "sourceNumber": 66,
    "prompt": "Any discharge of a solid, liquid or gaseous substance or radiation (energy) into an environment that causes unwanted changes is said to be:",
    "options": [
      "Pollution",
      "Corrosion",
      "Contaminates",
      "Slug"
    ],
    "answerIndex": 0,
    "explanation": "Pollution is any discharge of a solid, liquid, gas or energy into the environment that causes unwanted changes."
  },
  {
    "sourceNumber": 67,
    "prompt": "The component of the environment consisting earth's upper outermost skin and accessible to human beings is known as ___________.",
    "options": [
      "Atmosphere",
      "Hydrosphere",
      "Lithosphere",
      "Biosphere"
    ],
    "answerIndex": 2,
    "explanation": "The lithosphere is the Earth's upper solid outer layer (crust) that humans can access."
  },
  {
    "sourceNumber": 68,
    "prompt": "Which of the following is not a greenhouse gas?",
    "options": [
      "Carbon dioxide (CO2)",
      "Nitrogen dioxide (NO2)",
      "Water vapor (H2O)",
      "Oxygen (O2)"
    ],
    "answerIndex": 3,
    "explanation": "O₂ does not absorb infrared radiation. CO₂, NO₂ and water vapour are greenhouse gases."
  },
  {
    "sourceNumber": 69,
    "prompt": "Which principle of green chemistry focuses on eliminating waste rather than cleaning it up later?",
    "options": [
      "Atom Economy",
      "Prevention",
      "Design for Energy Efficiency",
      "Safer Solvents and Auxiliaries"
    ],
    "answerIndex": 1,
    "explanation": "The Prevention principle says it is better to prevent waste than to treat or clean it up afterwards."
  },
  {
    "sourceNumber": 70,
    "prompt": "Which principle emphasizes maximizing the desired product and minimizing by-products?",
    "options": [
      "Design for energy efficiency",
      "Use of renewable feedstock",
      "Less hazardous chemical synthesis",
      "Atom economy"
    ],
    "answerIndex": 3,
    "explanation": "Atom economy is about maximising the fraction of reactant atoms that end up in the desired product, minimising by-products."
  },
  {
    "sourceNumber": 71,
    "prompt": "Identify the correct statement about metallic conductivity and electrolytic conductivity.",
    "options": [
      "Metallic conductivity decreases while electrolytic conductivity increases with increasing temperature",
      "Both conductivities increase with increasing temperature",
      "Both conductivities decrease with increasing temperature",
      "Metallic conductivity increases while electrolytic conductivity decreases with increasing temperature"
    ],
    "answerIndex": 0,
    "explanation": "Metallic conductivity decreases as temperature rises (more atomic vibration), whereas electrolytic conductivity increases (ions move faster, more dissociation)."
  },
  {
    "sourceNumber": 72,
    "prompt": "Equal energy of orbitals (degenerate orbitals) are each occupied by a single electron before the second electron of opposite spin enters the orbital. This principle is",
    "options": [
      "Avogadro's principle",
      "Aufbau principle",
      "Pauli's exclusion principle",
      "Hund's principle"
    ],
    "answerIndex": 3,
    "explanation": "Hund's rule: degenerate orbitals are each singly occupied before pairing."
  },
  {
    "sourceNumber": 73,
    "prompt": "Which of the following is true about homologous series? The Homologous series is?",
    "options": [
      "The existence of chemical compounds that have the same molecular formula but different in structural formation",
      "A structure in which the isomers have different functional group with respect to the double bond",
      "The property of an element to form chains with the repetition of the same atom",
      "A group of molecules each differing from the next member by a certain group"
    ],
    "answerIndex": 3,
    "explanation": "A homologous series is a group of compounds in which each member differs from the next by a constant unit, usually CH₂."
  },
  {
    "sourceNumber": 74,
    "prompt": "Which one of the following is not amphiprotic?",
    "options": [
      "HS⁻",
      "NH4+",
      "H2O",
      "HCO3⁻"
    ],
    "answerIndex": 1,
    "explanation": "NH₄⁺ can only donate a proton (it has no lone pair to accept one), so it is not amphiprotic. HS⁻, H₂O and HCO₃⁻ can both donate and accept protons."
  },
  {
    "sourceNumber": 75,
    "prompt": "A solution of H2SO4 is made by dissolving 245g of the acid in enough water to produce 500ml solution. What is the normality of the solution? (At. Wt. H=1, S=32, O=16)",
    "options": [
      "2",
      "4",
      "8",
      "10"
    ],
    "answerIndex": 3,
    "explanation": "245 g H₂SO₄ / 98 g/mol = 2.5 mol. Equivalents = 2.5 × 2 = 5 eq. Normality = 5 eq / 0.5 L = 10 N."
  }
] as ChemistryPackageQuestion[],
  },
} as const;
