window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS.chemistry = {
  id: 'chemistry',
  name: 'Chemistry',
  shortName: 'Chem',
  colorVar: '--chem',
  bgVar: '--chem-bg',
  badgeClass: 'badge-chem',
  icon: '⚗️',
  boardMarks: '70 Theory + 30 Practical',
  description: 'All 10 rationalised NCERT Class 12 Chemistry chapters across Physical, Inorganic, and Organic Chemistry.',
  chapters: [
    {
      id: 'ch1', num: 1, title: 'Solutions', unit: 'Physical Chemistry', weightage: 'High (~7m)', labId: 'chem-solutions',
      summary: 'Concentration units, Henry’s law, Raoult’s law, ideal vs non-ideal solutions, colligative properties, and abnormal molar masses (van’t Hoff factor i).',
      concepts: [
        { title: 'Henry’s Law & Gas Solubility', detail: 'p = K_H · x. Higher K_H means LOWER solubility! Solubility decreases with rising temperature (why aquatic life prefers cold water).' },
        { title: 'Raoult’s Law & Azeotropes', detail: 'p_total = p₁°x₁ + p₂°x₂. Positive deviation (weak A–B forces) → minimum-boiling azeotrope. Negative deviation (strong A–B H-bonds) → maximum-boiling.' },
        { title: 'Colligative Properties', detail: 'Depend strictly on NUMBER of solute particles: RLVP, ΔT_b, ΔT_f, and osmotic pressure π = iCRT (best for biomolecules!).' },
        { title: 'van’t Hoff Factor (i)', detail: 'Dissociation (NaCl, CaCl₂): i > 1. Association (acetic acid dimer in benzene): i < 1. α = (i−1)/(n−1).' }
      ],
      formulas: [
        { expr: 'p = K_H · x ,  p_A = p_A° · x_A', label: 'Henry’s & Raoult’s Laws' },
        { expr: 'ΔT_b = i K_b m ,  ΔT_f = i K_f m', label: 'Boiling Point Elevation & Freezing Depression' },
        { expr: 'π = i C R T', label: 'Osmotic Pressure (at room temp)' }
      ],
      traps: [
        'Molarity M depends on temperature (volume expands); molality m and mole fraction x are temperature-independent!',
        'Compare boiling points or freezing depression by multiplying i × M!'
      ],
      flashcards: [
        { q: 'Which concentration unit is preferred at varying temperatures and why?', a: 'Molality (m) — mass of solvent does not change with temperature.' },
        { q: 'What is the ideal van’t Hoff factor i for CaCl₂ assuming 100% dissociation?', a: 'i = 3 (1 Ca²⁺ + 2 Cl⁻).' },
        { q: 'Which colligative property best measures molar mass of proteins/polymers?', a: 'Osmotic pressure (π = CRT), measured at room temp with large measurable values.' }
      ],
      quiz: [
        { q: 'Which 0.1 M aqueous solution shows the HIGHEST boiling point (complete dissociation)?', opts: ['Glucose', 'NaCl', 'CaCl₂', 'Al₂(SO₄)₃'], ans: 3, diff: 'Board', exp: 'Al₂(SO₄)₃ yields i = 5 ions (2 Al³⁺ + 3 SO₄²⁻), giving the largest ΔT_b = iK_b m.' },
        { q: 'Ethanol + acetone shows positive deviation from Raoult’s law because:', opts: ['New H-bonds form', 'Original H-bonds break (weaker A–B)', 'Molar mass is equal', 'Acetone dissociates'], ans: 1, diff: 'Standard', exp: 'Acetone molecules break ethanol’s H-bonding network, increasing escaping tendency.' },
        { q: 'Which unit changes when a solution is heated?', opts: ['Molality', 'Mole fraction', 'Molarity', 'Mass %'], ans: 2, diff: 'Board', exp: 'Molarity has solution volume in the denominator, which expands with temperature.' }
      ]
    },
    {
      id: 'ch2', num: 2, title: 'Electrochemistry', unit: 'Physical Chemistry', weightage: 'Very High (~9m)', labId: 'chem-nernst',
      summary: 'Galvanic cells, standard electrode potentials, Nernst equation, ΔG° = −nFE°, conductivity/Kohlrausch law, Faraday’s electrolysis laws, and batteries.',
      concepts: [
        { title: 'Galvanic Cell & Sign Convention', detail: 'LOAN: Left = Oxidation = Anode = Negative. Salt bridge maintains electrical neutrality and completes the circuit.' },
        { title: 'Nernst Equation & ΔG°', detail: 'E_cell = E°_cell − (0.059/n) log Q at 298 K. At equilibrium E_cell = 0 so E° = (0.059/n) log K_c. ΔG° = −nFE°.' },
        { title: 'Conductivity & Dilution', detail: 'Conductivity κ decreases on dilution (fewer ions/mL); molar conductivity Λ_m increases sharply for weak electrolytes (Kohlrausch law).' },
        { title: 'Faraday’s Laws of Electrolysis', detail: 'w = ZIt = (M / nF) I t. 1 Faraday = 96,487 C ≈ 96,500 C mol⁻¹ electrons.' }
      ],
      formulas: [
        { expr: 'E = E° − (0.059 / n) log([Prod]/[React])', label: 'Nernst Equation at 298 K' },
        { expr: 'ΔG° = −n F E°_cell = −RT ln K_c', label: 'Gibbs Free Energy & Equilibrium' },
        { expr: 'Λ°_m = ν₊λ°₊ + ν₋λ°₋', label: 'Kohlrausch Law of Independent Migration' }
      ],
      traps: [
        'E° is an INTENSIVE property — never multiply E° by 2 when you double a half-reaction!',
        'Dilution decreases κ but increases Λ_m.'
      ],
      flashcards: [
        { q: 'What does the acronym LOAN stand for in galvanic cells?', a: 'Left, Oxidation, Anode, Negative.' },
        { q: 'Why does conductivity κ decrease on dilution?', a: 'Number of ions per unit volume decreases.' },
        { q: 'Charge required to deposit 1 mol of Al from Al³⁺?', a: '3 Faradays (3 × 96,500 C).' }
      ],
      quiz: [
        { q: 'For Zn(s) + Cu²⁺ → Zn²⁺ + Cu(s) (E° = 1.10 V), increasing [Cu²⁺] makes E_cell:', opts: ['Increase', 'Decrease', 'Stay 1.10 V', 'Become zero'], ans: 0, diff: 'Board', exp: 'Q = [Zn²⁺]/[Cu²⁺] drops, so −(0.059/2)log Q becomes positive and E_cell rises.' },
        { q: 'Units of molar conductivity Λ_m in SI are:', opts: ['S cm⁻¹', 'S m² mol⁻¹', 'Ω⁻¹ m⁻¹', 'S mol⁻¹'], ans: 1, diff: 'Standard', exp: 'Λ_m = κ / c ⇒ (S m⁻¹) / (mol m⁻³) = S m² mol⁻¹.' },
        { q: 'On dilution of a weak electrolyte like CH₃COOH, Λ_m:', opts: ['Decreases linearly', 'Increases steeply', 'Remains constant', 'Becomes zero'], ans: 1, diff: 'Board', exp: 'Degree of dissociation α increases sharply on dilution.' }
      ]
    },
    {
      id: 'ch3', num: 3, title: 'Chemical Kinetics', unit: 'Physical Chemistry', weightage: 'High (~7m)', labId: 'chem-kinetics',
      summary: 'Average vs instantaneous rates, order vs molecularity, integrated rate laws for zero and first-order reactions, half-lives, and Arrhenius equation.',
      concepts: [
        { title: 'Order vs Molecularity', detail: 'Order is experimental (can be 0, fractional, negative). Molecularity is theoretical (positive integer ≤ 3 for elementary steps only).' },
        { title: 'Zero-Order Reactions', detail: 'k = ([R]₀ − [R])/t. Half-life t₁/₂ = [R]₀/(2k) is directly proportional to initial concentration. Units of k: mol L⁻¹ s⁻¹.' },
        { title: 'First-Order Reactions', detail: 'k = (2.303/t) log([R]₀/[R]). Half-life t₁/₂ = 0.693/k is INDEPENDENT of [R]₀! All radioactive decay is 1st order.' },
        { title: 'Arrhenius Equation', detail: 'k = A e^(−Ea/RT). Plot of ln k vs 1/T has slope −E_a/R. Catalyst lowers E_a without altering ΔH or equilibrium constant K.' }
      ],
      formulas: [
        { expr: 'Zero: k = ([R]₀−[R])/t ,  t₁/₂ = [R]₀/(2k)', label: 'Zero-Order Kinetics' },
        { expr: 'First: k = (2.303/t) log([R]₀/[R]) ,  t₁/₂ = 0.693/k', label: 'First-Order Kinetics' },
        { expr: 'log(k₂/k₁) = (E_a/2.303R)(1/T₁ − 1/T₂)', label: 'Two-Temperature Arrhenius Equation' }
      ],
      traps: [
        'For a 1st-order reaction, time for 99.9% completion ≈ 10 × t₁/₂!',
        'Units of k alone immediately tell you the reaction order: s⁻¹ = 1st order!'
      ],
      flashcards: [
        { q: 'Which order reaction has a half-life independent of initial concentration?', a: 'First-order reaction (t₁/₂ = 0.693/k).' },
        { q: 'Unit of rate constant k for a zero-order reaction?', a: 'mol L⁻¹ s⁻¹.' },
        { q: 'How does a catalyst affect ΔH and equilibrium constant K?', a: 'It does NOT change either — it only lowers activation energy E_a.' }
      ],
      quiz: [
        { q: 'If a reaction has rate constant k = 3.2 × 10⁻⁴ s⁻¹, its order is:', opts: ['Zero', 'First', 'Second', 'Third'], ans: 1, diff: 'Board', exp: 'Only first-order reactions have k in units of time⁻¹.' },
        { q: 'For a first-order reaction, the time required for 75% completion is:', opts: ['t₁/₂', '2 t₁/₂', '3 t₁/₂', '4 t₁/₂'], ans: 1, diff: 'Standard', exp: '100% → 50% (1 half-life) → 25% (2nd half-life).' },
        { q: 'A catalyst increases reaction rate by:', opts: ['Increasing ΔH', 'Lowering activation energy E_a', 'Shifting equilibrium right', 'Raising temperature'], ans: 1, diff: 'Board', exp: 'Catalysts provide an alternative pathway with lower E_a.' }
      ]
    },
    {
      id: 'ch4', num: 4, title: 'The d- and f-Block Elements', unit: 'Inorganic Chemistry', weightage: 'High (~7m)',
      summary: 'Transition element properties (variable oxidation states, coloured ions, magnetic moment, catalysis), K₂Cr₂O₇ & KMnO₄, and lanthanoid contraction.',
      concepts: [
        { title: 'Electronic Exceptions', detail: 'Cr: [Ar]3d⁵4s¹ and Cu: [Ar]3d¹⁰4s¹ due to extra stability of half-filled and fully filled d-subshells. Zn, Cd, Hg are NOT true transition metals.' },
        { title: 'Colour & Magnetism', detail: 'Unpaired d-electrons give colour (d–d transitions) and paramagnetism. Spin-only moment μ = √[n(n+2)] BM.' },
        { title: 'Lanthanoid Contraction', detail: 'Poor shielding by 4f electrons steadily shrinks atomic radius across lanthanoids, causing Zr/Hf and Nb/Ta to have nearly identical radii.' },
        { title: 'KMnO₄ & K₂Cr₂O₇', detail: 'Both are strong oxidising agents. Chromate (CrO₄²⁻, yellow) ⇌ Dichromate (Cr₂O₇²⁻, orange) depends on pH!' }
      ],
      formulas: [
        { expr: 'μ = √[n(n + 2)] BM', label: 'Spin-Only Magnetic Moment (n = unpaired e⁻)' },
        { expr: '2CrO₄²⁻ + 2H⁺ ⇌ Cr₂O₇²⁻ + H₂O', label: 'Yellow Chromate ↔ Orange Dichromate' }
      ],
      traps: [
        'Sc³⁺ and Zn²⁺ are colourless in aqueous solution because they have 3d⁰ and 3d¹⁰ (zero unpaired electrons).'
      ],
      flashcards: [
        { q: 'Why are Zn, Cd, and Hg excluded from true transition elements?', a: 'They have completely filled d¹⁰ shells in both ground state and common +2 oxidation state.' },
        { q: 'Reason Zr and Hf have almost identical atomic radii?', a: 'Lanthanoid contraction (poor shielding by 4f electrons).' }
      ],
      quiz: [
        { q: 'Which ion is colourless in aqueous solution?', opts: ['Ti³⁺', 'Cu²⁺', 'Zn²⁺', 'Fe³⁺'], ans: 2, diff: 'Board', exp: 'Zn²⁺ has 3d¹⁰ configuration with no unpaired electrons for d–d transitions.' },
        { q: 'Spin-only magnetic moment of Fe³⁺ (3d⁵, 5 unpaired e⁻) is closest to:', opts: ['2.83 BM', '3.87 BM', '4.90 BM', '5.92 BM'], ans: 3, diff: 'Standard', exp: 'μ = √(5 × 7) = √35 ≈ 5.92 BM.' }
      ]
    },
    {
      id: 'ch5', num: 5, title: 'Coordination Compounds', unit: 'Inorganic Chemistry', weightage: 'High (~7m)',
      summary: 'Werner’s theory, IUPAC naming, ligands & chelation, isomerism, Valence Bond Theory (VBT), and Crystal Field Theory (CFT) splitting.',
      concepts: [
        { title: 'Ligands & Spectrochemical Series', detail: 'Weak field (high spin): I⁻ < Br⁻ < Cl⁻ < F⁻ < OH⁻ < H₂O. Strong field (low spin, pairs e⁻): NH₃ < en < CN⁻ < CO.' },
        { title: 'CFT Octahedral Splitting', detail: 'd-orbitals split into lower t₂g (3 orbitals) and upper e_g (2 orbitals) with gap Δ₀. Strong field: Δ₀ > P (pairing occurs).' },
        { title: 'Hybridisation & Geometry', detail: 'CN 4: sp³ (tetrahedral) or dsp² (square planar). CN 6: d²sp³ (inner orbital) or sp³d² (outer orbital).' },
        { title: 'Isomerism', detail: 'Geometrical (cis/trans, fac/mer), Optical (non-superimposable mirror images like [Co(en)₃]³⁺), Linkage (NO₂⁻ vs ONO⁻), Ionisation.' }
      ],
      formulas: [
        { expr: 'Δ_t = (4/9) Δ_o', label: 'Tetrahedral vs Octahedral Splitting' },
        { expr: 'd²sp³ (inner) vs sp³d² (outer)', label: 'Octahedral Hybridisation (CN = 6)' }
      ],
      traps: [
        'CN⁻ and CO are strong-field ligands that pair electrons — turning [Fe(CN)₆]⁴⁻ diamagnetic!'
      ],
      flashcards: [
        { q: 'Relationship between tetrahedral Δ_t and octahedral Δ_o splitting?', a: 'Δ_t = (4/9) Δ_o (tetrahedral complexes are almost always high-spin).' },
        { q: 'Example of an ambidentate ligand?', a: 'NO₂⁻ (binds via N or O) or SCN⁻ (binds via S or N).' }
      ],
      quiz: [
        { q: 'Which ligand produces the LARGEST crystal field splitting Δ₀?', opts: ['Cl⁻', 'H₂O', 'NH₃', 'CO'], ans: 3, diff: 'Board', exp: 'CO is at the extreme strong-field end of the spectrochemical series.' },
        { q: 'Geometry of [Ni(CN)₄]²⁻ (d⁸ with strong ligand CN⁻) is:', opts: ['Tetrahedral (sp³)', 'Square planar (dsp²)', 'Octahedral', 'Linear'], ans: 1, diff: 'Standard', exp: 'Strong CN⁻ pairs electrons leaving one d-orbital free → dsp² square planar, diamagnetic.' }
      ]
    },
    {
      id: 'ch6', num: 6, title: 'Haloalkanes and Haloarenes', unit: 'Organic Chemistry', weightage: 'High (~6m)',
      summary: 'SN1 vs SN2 mechanisms, chirality & optical activity, β-elimination (Zaitsev rule), Sandmeyer/Finkelstein/Swarts reactions, and aryl halide stability.',
      concepts: [
        { title: 'SN1 vs SN2 Mechanisms', detail: 'SN2: 1-step, backside attack, inversion, rate = k[RX][Nu⁻], prefers 1° (CH₃ > 1° > 2° > 3°). SN1: 2-step, carbocation, racemisation, prefers 3°!' },
        { title: 'Why Haloarenes Resist SN', detail: '1) Partial C–X double bond (resonance), 2) sp² carbon holds e⁻ tighter, 3) unstable phenyl cation. Electron-withdrawing −NO₂ at o/p speeds up SNAr!' },
        { title: 'Key Named Reactions', detail: 'Finkelstein (R–Cl + NaI/acetone → R–I), Swarts (→ R–F), Sandmeyer (diazonium → Ar–Cl/Br), Wurtz (2RX + 2Na → R–R).' }
      ],
      formulas: [
        { expr: 'SN2: 1° > 2° > 3°   |   SN1: 3° > 2° > 1°', label: 'Alkyl Halide Reactivity Order' },
        { expr: 'Zaitsev: More substituted alkene dominates', label: 'β-Elimination (alc. KOH)' }
      ],
      traps: [
        'Aqueous KOH gives alcohol (substitution); ALCOHOLIC KOH gives alkene (elimination)!'
      ],
      flashcards: [
        { q: 'Reagent used to prepare alkyl iodides (Finkelstein) vs alkyl fluorides (Swarts)?', a: 'Finkelstein: NaI in dry acetone. Swarts: AgF / Hg₂F₂ / SbF₃.' },
        { q: 'Stereochemical outcome of SN2 vs SN1 on a chiral carbon?', a: 'SN2 → complete inversion (Walden). SN1 → racemic mixture.' }
      ],
      quiz: [
        { q: 'Which undergoes SN2 reaction the FASTEST?', opts: ['CH₃Cl', '(CH₃)₂CHCl', '(CH₃)₃CCl', 'C₆H₅Cl'], ans: 0, diff: 'Board', exp: 'Minimal steric hindrance makes CH₃Cl fastest for backside SN2 attack.' },
        { q: 'Treating 2-bromobutane with alcoholic KOH mainly yields:', opts: ['Butan-2-ol', 'But-2-ene', 'But-1-ene', 'Butane'], ans: 1, diff: 'Standard', exp: 'Alc. KOH causes β-elimination; Zaitsev rule favours the more substituted but-2-ene.' }
      ]
    },
    {
      id: 'ch7', num: 7, title: 'Alcohols, Phenols and Ethers', unit: 'Organic Chemistry', weightage: 'High (~6m)',
      summary: 'Acidity of phenols, Lucas test, Kolbe & Reimer–Tiemann reactions, dehydration of alcohols, Williamson ether synthesis, and HI cleavage of ethers.',
      concepts: [
        { title: 'Acidity Order', detail: 'Phenols > H₂O > Alcohols (phenoxide ion is resonance-stabilised). −NO₂ boosts acidity; −CH₃ lowers it.' },
        { title: 'Lucas Test (Distinguish 1°/2°/3°)', detail: 'Reagent: conc. HCl + anhy. ZnCl₂. 3° → immediate turbidity; 2° → ~5 min; 1° → no turbidity at room temp.' },
        { title: 'Phenol Named Reactions', detail: 'Kolbe’s → Salicylic acid (NaOH + CO₂ + H⁺). Reimer–Tiemann → Salicylaldehyde (CHCl₃ + aq. NaOH).' },
        { title: 'Williamson Synthesis', detail: 'R–O⁻Na⁺ + R′–X → R–O–R′ (SN2!). To make tert-butyl methyl ether, use (CH₃)₃C–O⁻ + CH₃I (never tert-butyl halide!).' }
      ],
      formulas: [
        { expr: 'Reimer–Tiemann: Phenol + CHCl₃/NaOH → Salicylaldehyde', label: 'Electrophile: dichlorocarbene (:CCl₂)' },
        { expr: 'Kolbe: Phenol + NaOH/CO₂ → Salicylic acid', label: 'Used to make Aspirin' }
      ],
      traps: [
        'In Williamson synthesis with a 3° group, the 3° group MUST be the alkoxide, NOT the alkyl halide (else elimination!).'
      ],
      flashcards: [
        { q: 'Lucas reagent composition and 3° alcohol result?', a: 'Conc. HCl + anhydrous ZnCl₂; immediate cloudiness/turbidity.' },
        { q: 'Which reagent distinguishes phenol from ethanol?', a: 'Neutral FeCl₃ gives violet colour with phenol (not ethanol) or Br₂ water gives white ppt.' }
      ],
      quiz: [
        { q: 'To prepare tert-butyl methyl ether via Williamson synthesis, choose:', opts: ['(CH₃)₃CCl + CH₃ONa', '(CH₃)₃CONa + CH₃Br', '(CH₃)₃COH + CH₃OH', 'Both A & B'], ans: 1, diff: 'HOTS', exp: 'Williamson is SN2, so the halide must be primary (CH₃Br) to avoid alkene elimination.' },
        { q: 'Major product of phenol with excess bromine water is:', opts: ['o-bromophenol', 'p-bromophenol', '2,4,6-tribromophenol (white ppt)', 'Bromobenzene'], ans: 2, diff: 'Board', exp: 'High polarity of water activates the ring strongly, yielding 2,4,6-tribromophenol.' }
      ]
    },
    {
      id: 'ch8', num: 8, title: 'Aldehydes, Ketones and Carboxylic Acids', unit: 'Organic Chemistry', weightage: 'Very High (~8m)',
      summary: 'Nucleophilic addition, Tollens’/Fehling’s/iodoform tests, Aldol condensation, Cannizzaro reaction, Clemmensen/Wolff–Kishner, and HVZ reaction.',
      concepts: [
        { title: 'Distinction Tests', detail: 'Tollens’ (silver mirror) & Fehling’s (red ppt): positive for aldehydes (aromatic aldehydes fail Fehling’s!). Iodoform (yellow CHI₃): CH₃–CO– or CH₃–CH(OH)–.' },
        { title: 'Aldol vs Cannizzaro', detail: 'α-Hydrogen present → Aldol condensation (dil. NaOH, gives β-hydroxy carbonyl). NO α-H (HCHO, PhCHO) → Cannizzaro (conc. NaOH, disproportionation).' },
        { title: 'Carboxylic Acid Acidity', detail: 'Stronger than phenols (carboxylate has two equivalent resonance structures). Electron-withdrawing groups (−F, −Cl, −NO₂) sharply increase acidity.' }
      ],
      formulas: [
        { expr: 'Clemmensen: Zn-Hg/HCl  |  Wolff–Kishner: NH₂NH₂/KOH', label: '>C=O → −CH₂− Reductions' },
        { expr: 'Aldol: needs α-H   |   Cannizzaro: NO α-H', label: 'Base-Catalysed Carbonyl Reactions' }
      ],
      traps: [
        'Benzaldehyde gives positive Tollens’ test but does NOT respond to Fehling’s test!'
      ],
      flashcards: [
        { q: 'Which aldehyde fails Fehling’s test but passes Tollens’ test?', a: 'Benzaldehyde (aromatic aldehydes).' },
        { q: 'Requirement for a compound to undergo Cannizzaro reaction?', a: 'Absence of α-hydrogen atoms (e.g., HCHO, C₆H₅CHO).' }
      ],
      quiz: [
        { q: 'Which compound undergoes Cannizzaro reaction with conc. NaOH?', opts: ['CH₃CHO', 'CH₃COCH₃', 'C₆H₅CHO', 'CH₃CH₂CHO'], ans: 2, diff: 'Board', exp: 'Benzaldehyde has no α-hydrogen, so it disproportionates in conc. NaOH.' },
        { q: 'Which gives a positive iodoform (yellow ppt) test?', opts: ['Propan-1-ol', 'Pentan-3-one', 'Butan-2-one', 'Benzaldehyde'], ans: 2, diff: 'Standard', exp: 'Butan-2-one contains the required CH₃–C(=O)– group.' }
      ]
    },
    {
      id: 'ch9', num: 9, title: 'Amines', unit: 'Organic Chemistry', weightage: 'High (~6m)',
      summary: 'Basicity trends in gas vs aqueous phase, Hinsberg test, Gabriel phthalimide synthesis, Hoffmann bromamide, carbylamine test, and diazonium salts.',
      concepts: [
        { title: 'Basicity in Aqueous Phase', detail: 'Methyl amines: 2° > 1° > 3° > NH₃. Ethyl amines: 2° > 3° > 1° > NH₃ (balance of +I, solvation, and steric hindrance). Aniline is weaker due to resonance.' },
        { title: 'Key Distinction & Prep Tests', detail: 'Carbylamine (CHCl₃ + KOH): ONLY 1° amines give foul isocyanide! Hinsberg (C₆H₅SO₂Cl): distinguishes 1°, 2°, 3°. Hoffmann bromamide: drops 1 carbon!' },
        { title: 'Gabriel Phthalimide', detail: 'Prepares ONLY pure 1° ALIPHATIC amines — cannot prepare aniline because aryl halides resist SN2.' }
      ],
      formulas: [
        { expr: 'RCONH₂ + Br₂ + 4NaOH → RNH₂ (1 fewer C)', label: 'Hoffmann Bromamide Degradation' },
        { expr: 'RNH₂ + CHCl₃ + 3KOH → R–NC (foul smell)', label: 'Carbylamine Test (1° amines only)' }
      ],
      traps: [
        'In the GAS phase, basicity is strictly 3° > 2° > 1° > NH₃ (no solvation effect!).'
      ],
      flashcards: [
        { q: 'Why can’t aniline be prepared by Gabriel phthalimide synthesis?', a: 'Aryl halides do not undergo nucleophilic substitution (SN2) with the phthalimide anion.' },
        { q: 'Aqueous basicity order of methyl amines?', a: '(CH₃)₂NH > CH₃NH₂ > (CH₃)₃N > NH₃ (2° > 1° > 3° > NH₃).' }
      ],
      quiz: [
        { q: 'Which reagent distinguishes between 1°, 2°, and 3° amines?', opts: ['Tollens’ reagent', 'Hinsberg reagent (C₆H₅SO₂Cl)', 'Lucas reagent', 'Fehling’s solution'], ans: 1, diff: 'Board', exp: '1° gives alkali-soluble product, 2° gives insoluble product, 3° does not react.' },
        { q: 'Conversion of propanamide to ethanamine uses:', opts: ['LiAlH₄', 'Br₂ / NaOH (Hoffmann)', 'CHCl₃ / KOH', 'NaNO₂ / HCl'], ans: 1, diff: 'Board', exp: 'Hoffmann bromamide removes the carbonyl carbon to yield an amine with one fewer carbon.' }
      ]
    },
    {
      id: 'ch10', num: 10, title: 'Biomolecules', unit: 'Organic Chemistry', weightage: 'High (~6m)',
      summary: 'Glucose structure & reactions, disaccharides/polysaccharides, amino acids & zwitterions, protein denaturation, vitamins, and DNA vs RNA bases.',
      concepts: [
        { title: 'Carbohydrates & Reducing Sugars', detail: 'Glucose & fructose are reducing sugars. Sucrose is NON-reducing (both anomeric carbons locked in glycosidic link!). Invert sugar = equimolar glucose + fructose.' },
        { title: 'Proteins & Denaturation', detail: 'Peptide bond (−CONH−) links amino acids. Denaturation breaks 2° and 3° structures (H-bonds/unfolding) while keeping 1° sequence intact!' },
        { title: 'DNA vs RNA', detail: 'DNA: deoxyribose, bases A, T, G, C (double helix, A=T, G≡C). RNA: ribose, bases A, U, G, C (single strand).' },
        { title: 'Vitamins', detail: 'Fat-soluble: A, D, E, K (stored in liver). Water-soluble: B-complex & C (must be supplied regularly).' }
      ],
      formulas: [
        { expr: 'Sucrose (non-reducing) → Glucose + Fructose', label: 'Inversion of Cane Sugar' },
        { expr: 'DNA: A–T, G–C  |  RNA: A–U, G–C', label: 'Complementary Base Pairing' }
      ],
      traps: [
        'Protein denaturation destroys biological activity and 2°/3° structure, NOT the primary (1°) amino acid sequence!'
      ],
      flashcards: [
        { q: 'Why is sucrose a non-reducing sugar?', a: 'Both glucose (C1) and fructose (C2) reducing groups are locked in the glycosidic linkage.' },
        { q: 'Which protein structure stays intact during boiling/denaturation?', a: 'Primary (1°) structure.' }
      ],
      quiz: [
        { q: 'Which base is present in RNA but NOT in DNA?', opts: ['Adenine', 'Guanine', 'Uracil', 'Cytosine'], ans: 2, diff: 'Board', exp: 'RNA uses Uracil (U) instead of Thymine (T).' },
        { q: 'During denaturation of a protein, which structure remains unchanged?', opts: ['Primary', 'Secondary', 'Tertiary', 'Quaternary'], ans: 0, diff: 'Board', exp: 'Covalent peptide bonds of the 1° sequence are not broken during mild denaturation.' }
      ]
    }
  ]
};
