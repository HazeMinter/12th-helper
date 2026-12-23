window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS.biology = {
  id: 'biology',
  name: 'Biology',
  shortName: 'Bio',
  colorVar: '--bio',
  bgVar: '--bio-bg',
  badgeClass: 'badge-bio',
  icon: '🧬',
  boardMarks: '70 Theory + 30 Practical',
  description: 'All 13 rationalised NCERT Class 12 Biology chapters covering Reproduction, Genetics, Molecular Biology, Biotech & Ecology.',
  chapters: [
    {
      id: 'ch1', num: 1, title: 'Sexual Reproduction in Flowering Plants', unit: 'Reproduction', weightage: 'High (~6m)',
      summary: 'Micro/megasporogenesis, embryo sac (7-celled, 8-nucleate), pollination agents, outbreeding devices, double fertilisation, and endosperm/seed formation.',
      concepts: [
        { title: 'Embryo Sac Structure', detail: 'Monosporic Polygonum type: 7-celled, 8-nucleate (1 egg + 2 synergids + 3 antipodals + 1 central cell with 2 polar nuclei).' },
        { title: 'Double Fertilisation', detail: 'Syngamy (male gamete + egg → 2n zygote) + Triple fusion (male gamete + 2 polar nuclei → 3n PEN/endosperm).' },
        { title: 'Apomixis & Polyembryony', detail: 'Apomixis forms seeds WITHOUT fertilisation (mimics sexual reproduction, preserves hybrid vigour). Citrus/Mango show polyembryony.' }
      ],
      formulas: [
        { expr: 'Zygote = 2n (Syngamy) ,  PEN = 3n (Triple fusion)', label: 'Unique to Angiosperms' }
      ],
      traps: [
        'Embryo sac has 7 cells and 8 nuclei — never flip the numbers!'
      ],
      flashcards: [
        { q: 'Ploidy of Primary Endosperm Nucleus (PEN) in angiosperms?', a: 'Triploid (3n) — formed by triple fusion.' },
        { q: 'Which layer of anther wall nourishes developing pollen grains?', a: 'Tapetum (has dense cytoplasm and often >1 nucleus).' }
      ],
      quiz: [
        { q: 'A mature typical angiosperm embryo sac is:', opts: ['8-celled, 7-nucleate', '7-celled, 8-nucleate', '8-celled, 8-nucleate', '7-celled, 7-nucleate'], ans: 1, diff: 'Board', exp: 'Central cell contains 2 polar nuclei, giving 7 cells and 8 nuclei total.' },
        { q: 'The tough outer exine of pollen grains is made of:', opts: ['Cellulose', 'Pectin', 'Sporopollenin', 'Lignin'], ans: 2, diff: 'Board', exp: 'Sporopollenin is the most resistant organic material known.' }
      ]
    },
    {
      id: 'ch2', num: 2, title: 'Human Reproduction', unit: 'Reproduction', weightage: 'High (~6m)',
      summary: 'Male & female reproductive anatomy, gametogenesis (spermatogenesis vs oogenesis), menstrual cycle hormones, fertilisation, cleavage, and parturition.',
      concepts: [
        { title: 'Hormonal Axis', detail: 'GnRH → LH & FSH. In males: LH acts on Leydig cells (androgens); FSH acts on Sertoli cells (spermiogenesis).' },
        { title: 'Menstrual Cycle Peaks', detail: 'Mid-cycle LH surge (~day 14) triggers ovulation. Corpus luteum secretes progesterone to maintain endometrium.' },
        { title: 'Fertilisation & Implantation', detail: 'Occurs in ampullary region of fallopian tube. Blastocyst implants in uterine endometrium; hCG, hPL, relaxin secreted in pregnancy.' }
      ],
      formulas: [
        { expr: 'LH surge (Day 14) → Ovulation', label: 'Menstrual Cycle Milestone' }
      ],
      traps: [
        'Progesterone drops trigger menstruation; hCG maintains corpus luteum if fertilisation occurs.'
      ],
      flashcards: [
        { q: 'Exact site of human fertilisation?', a: 'Ampullary region of the fallopian tube.' },
        { q: 'Which cells secrete testosterone?', a: 'Leydig (interstitial) cells.' }
      ],
      quiz: [
        { q: 'Ovulation is directly triggered by a sharp surge in:', opts: ['Progesterone', 'LH (Luteinising Hormone)', 'Oxytocin', 'Prolactin'], ans: 1, diff: 'Board', exp: 'Peak estrogen feeds back positively causing the LH surge (~day 14).' },
        { q: 'How many sperms and ova are formed from 1 primary spermatocyte and 1 primary oocyte?', opts: ['4 sperms, 4 ova', '4 sperms, 1 ovum', '2 sperms, 1 ovum', '1 sperm, 1 ovum'], ans: 1, diff: 'Board', exp: 'Oogenesis yields 1 functional ovum + polar bodies due to unequal cytokinesis.' }
      ]
    },
    {
      id: 'ch3', num: 3, title: 'Reproductive Health', unit: 'Reproduction', weightage: 'Medium (~4m)',
      summary: 'Contraceptive methods (natural, barrier, IUDs, oral pills, surgical), MTP rules, STIs, and Assisted Reproductive Technologies (IVF-ET, ZIFT, GIFT, ICSI).',
      concepts: [
        { title: 'IUD Types', detail: 'Non-medicated (Lippes loop), Copper-releasing (CuT, Cu7 — suppress sperm motility), Hormone-releasing (Progestasert, LNG-20 — hostile uterus).' },
        { title: 'ART Acronyms', detail: 'ZIFT: zygote/≤8 blastomeres into fallopian tube. IUT: >8 blastomeres into uterus. GIFT: ovum transferred into fallopian tube. ICSI: direct sperm injection.' }
      ],
      formulas: [
        { expr: 'ZIFT ≤ 8 blastomeres (tube)  |  IUT > 8 (uterus)', label: 'Embryo Transfer Rule' }
      ],
      traps: [
        'In GIFT, fertilisation occurs INSIDE the body (in vivo); in IVF/ICSI it is outside (in vitro).'
      ],
      flashcards: [
        { q: 'Which ART transfers an ovum from a donor into a recipient’s fallopian tube?', a: 'GIFT (Gamete Intra Fallopian Transfer).' }
      ],
      quiz: [
        { q: 'Copper-releasing IUDs (like CuT) prevent pregnancy mainly by:', opts: ['Blocking ovulation', 'Suppressing sperm motility & fertilising capacity', 'Destroying zygote', 'Surgical ligation'], ans: 1, diff: 'Board', exp: 'Cu²⁺ ions increase phagocytosis and reduce sperm motility.' }
      ]
    },
    {
      id: 'ch4', num: 4, title: 'Principles of Inheritance and Variation', unit: 'Genetics & Evolution', weightage: 'Very High (~8m)', labId: 'bio-punnett',
      summary: 'Mendel’s laws, incomplete dominance & codominance, linkage/recombination, sex determination, pedigree analysis, and Mendelian/chromosomal disorders.',
      concepts: [
        { title: 'Non-Mendelian Ratios', detail: 'Incomplete dominance (Snapdragon): 1:2:1 phenotypic AND genotypic. Codominance: ABO blood group (IᴬIᴮ = AB).' },
        { title: 'Linkage & Recombination', detail: 'Morgan (Drosophila): tight linkage → high parental %, low recombination %. Distance between genes ∝ % recombination.' },
        { title: 'Genetic Disorders', detail: 'Mendelian: Haemophilia & colour blindness (X-linked recessive), Sickle-cell anaemia (autosomal recessive, Glu→Val). Chromosomal: Down (trisomy 21), Klinefelter (XXY), Turner (XO).' }
      ],
      formulas: [
        { expr: 'Monohybrid F₂: 3:1 (pheno) / 1:2:1 (geno)', label: 'Mendelian Cross' },
        { expr: 'Dihybrid F₂: 9 : 3 : 3 : 1', label: 'Independent Assortment' }
      ],
      traps: [
        'Test cross is F₁ × homozygous RECESSIVE parent (1:1 monohybrid, 1:1:1:1 dihybrid).'
      ],
      flashcards: [
        { q: 'Amino acid substitution in sickle-cell anaemia?', a: 'Glutamic acid (Glu) replaced by Valine (Val) at 6th position of β-globin chain (GAG → GUG).' },
        { q: 'Karyotype of Down, Klinefelter, and Turner syndromes?', a: 'Down: 47 (+21). Klinefelter: 47 (XXY). Turner: 45 (XO).' }
      ],
      quiz: [
        { q: 'Which genetic disorder is caused by trisomy of chromosome 21?', opts: ['Turner syndrome', 'Klinefelter syndrome', 'Down syndrome', 'Haemophilia'], ans: 2, diff: 'Board', exp: 'Down syndrome results from an extra copy of chromosome 21.' },
        { q: 'A cross between two pink Snapdragon (Rr) plants gives F₂ phenotypic ratio:', opts: ['3:1', '1:2:1', '2:1', '9:3:3:1'], ans: 1, diff: 'Board', exp: 'Incomplete dominance produces Red (RR) : Pink (Rr) : White (rr) = 1:2:1.' }
      ]
    },
    {
      id: 'ch5', num: 5, title: 'Molecular Basis of Inheritance', unit: 'Genetics & Evolution', weightage: 'Very High (~9m)', labId: 'bio-dna',
      summary: 'DNA double helix, packaging, Hershey–Chase experiment, Meselson–Stahl semi-conservative replication, transcription, genetic code, translation, Lac operon & HGP.',
      concepts: [
        { title: 'DNA Proof & Replication', detail: 'Hershey–Chase (³²P DNA vs ³⁵S protein) proved DNA is genetic material. Meselson–Stahl proved semi-conservative replication.' },
        { title: 'Transcription & Genetic Code', detail: 'RNA polymerase reads 3′→5′ template to synthesize 5′→3′ mRNA. Code is triplet, universal, degenerate, comma-less. Start: AUG (Met). Stop: UAA, UAG, UGA.' },
        { title: 'Lac Operon (Inducible)', detail: 'Lactose (inducer) binds repressor → operator free → RNA polymerase transcribes lac z (β-gal), y (permease), a (transacetylase).' }
      ],
      formulas: [
        { expr: 'Start: AUG (Met)  |  Stop: UAA, UAG, UGA', label: 'Key mRNA Codons' },
        { expr: 'Chargaff: A = T ,  G = C  (A+G = T+C)', label: 'Double-Stranded DNA Rule' }
      ],
      traps: [
        'Template strand is read 3′→5′; new DNA/mRNA is ALWAYS synthesised 5′→3′!'
      ],
      flashcards: [
        { q: 'Name the three stop (nonsense) codons.', a: 'UAA, UAG, and UGA.' },
        { q: 'Enzyme encoded by lac z, lac y, and lac a?', a: 'z → β-galactosidase, y → permease, a → transacetylase.' }
      ],
      quiz: [
        { q: 'If a dsDNA sample contains 20% Cytosine, the percentage of Adenine is:', opts: ['20%', '30%', '40%', '60%'], ans: 1, diff: 'Board', exp: 'C=20% ⇒ G=20% (total 40%). Remaining 60% splits equally: A=30%, T=30%.' },
        { q: 'Which of the following is NOT a stop codon?', opts: ['UAA', 'UAG', 'UGA', 'AUG'], ans: 3, diff: 'Board', exp: 'AUG is the start codon (codes for Methionine).' }
      ]
    },
    {
      id: 'ch6', num: 6, title: 'Evolution', unit: 'Genetics & Evolution', weightage: 'Medium (~5m)',
      summary: 'Miller’s experiment, homologous vs analogous organs, adaptive radiation, Hardy–Weinberg equilibrium, natural selection types, and human evolution.',
      concepts: [
        { title: 'Homologous vs Analogous', detail: 'Homologous (divergent evolution): same origin/structure, diff function (forelimbs of whales/bats/humans). Analogous (convergent): diff origin, same function (butterfly & bird wings).' },
        { title: 'Hardy–Weinberg Principle', detail: 'p² + 2pq + q² = 1 (p + q = 1). Disturbed by gene flow, genetic drift, mutation, recombination, and natural selection.' },
        { title: 'Adaptive Radiation', detail: 'Darwin’s finches (Galápagos) and Australian marsupials evolved rapidly from a common ancestor into diverse niches.' }
      ],
      formulas: [
        { expr: 'p² + 2pq + q² = 1   (p + q = 1)', label: 'Hardy–Weinberg Equilibrium' }
      ],
      traps: [
        'Sweet potato (root) & potato (stem) are ANALOGOUS — convergent evolution!'
      ],
      flashcards: [
        { q: 'Five factors affecting Hardy–Weinberg equilibrium?', a: 'Gene migration, genetic drift, mutation, genetic recombination, natural selection.' }
      ],
      quiz: [
        { q: 'Wings of a butterfly and wings of a bird are examples of:', opts: ['Homology', 'Analogy (convergent evolution)', 'Adaptive radiation', 'Genetic drift'], ans: 1, diff: 'Board', exp: 'Different embryonic origins serving the same flying function.' }
      ]
    },
    {
      id: 'ch7', num: 7, title: 'Human Health and Disease', unit: 'Biology & Human Welfare', weightage: 'High (~7m)',
      summary: 'Common infectious diseases, Plasmodium life cycle, innate vs acquired immunity, antibodies (H₂L₂), vaccination, HIV/AIDS, cancer & drug abuse.',
      concepts: [
        { title: 'Innate vs Acquired Immunity', detail: 'Innate (non-specific): physical, physiological, cellular, cytokine barriers. Acquired: B-cells (humoral/antibodies) & T-cells (cell-mediated, graft rejection!).' },
        { title: 'Antibody & Vaccines', detail: 'Structure H₂L₂ (2 heavy + 2 light chains). Colostrum gives IgA (natural passive immunity). Active immunity builds memory cells slowly.' },
        { title: 'HIV & Cancer', detail: 'HIV (retrovirus) destroys helper T-lymphocytes (CD4+). Benign tumours stay confined; malignant tumours show metastasis.' }
      ],
      formulas: [
        { expr: 'Antibody = H₂L₂  |  Colostrum = IgA', label: 'Immunology Essentials' }
      ],
      traps: [
        'Graft/organ rejection is primarily driven by CELL-MEDIATED immunity (T-cells), not antibodies!'
      ],
      flashcards: [
        { q: 'Which immunoglobulin dominates human colostrum?', a: 'IgA (passive immunity to newborn).' },
        { q: 'Which property distinguishes malignant tumours from benign ones?', a: 'Metastasis (spreading to distant organs).' }
      ],
      quiz: [
        { q: 'Which cells are primarily responsible for organ graft rejection?', opts: ['B-lymphocytes', 'T-lymphocytes (CMI)', 'RBCs', 'Platelets'], ans: 1, diff: 'Board', exp: 'Cell-mediated immunity mediated by T-cells identifies non-self tissue.' },
        { q: 'The infective stage of Plasmodium entering human blood via mosquito bite is:', opts: ['Gametocyte', 'Sporozoite', 'Merozoite', 'Zygote'], ans: 1, diff: 'Board', exp: 'Sporozoites are injected from mosquito salivary glands.' }
      ]
    },
    {
      id: 'ch8', num: 8, title: 'Microbes in Human Welfare', unit: 'Biology & Human Welfare', weightage: 'Medium (~4m)',
      summary: 'Fermented foods, antibiotics, organic acids/enzymes/bioactive molecules, sewage treatment (BOD), biogas, biocontrol agents, and biofertilisers.',
      concepts: [
        { title: 'Bioactive Molecules', detail: 'Cyclosporin A (Trichoderma polysporum, immunosuppressant), Statins (Monascus purpureus, lowers cholesterol), Streptokinase (clot buster).' },
        { title: 'Sewage Treatment & BOD', detail: 'Primary = physical (filtration/sedimentation). Secondary = biological (flocs consume organic matter, lowering BOD). Higher BOD = MORE polluted water!' },
        { title: 'Biocontrol & Biofertilisers', detail: 'Bt (Bacillus thuringiensis) controls caterpillars; Trichoderma protects roots; Rhizobium, Azospirillum, Glomus (mycorrhiza) enrich soil.' }
      ],
      formulas: [
        { expr: 'High BOD ⇒ High organic pollution', label: 'Water Quality Indicator' }
      ],
      traps: [
        'Cyclosporin A = immunosuppressant; Statins = cholesterol-lowering (don’t swap them!).'
      ],
      flashcards: [
        { q: 'Source and function of Streptokinase?', a: 'Streptococcus; clot buster for heart-attack patients.' }
      ],
      quiz: [
        { q: 'Statins (blood-cholesterol lowering agents) are commercially produced by:', opts: ['Trichoderma polysporum', 'Monascus purpureus', 'Aspergillus niger', 'Saccharomyces cerevisiae'], ans: 1, diff: 'Board', exp: 'Monascus purpureus (yeast) produces statins which competitively inhibit cholesterol synthesis.' }
      ]
    },
    {
      id: 'ch9', num: 9, title: 'Biotechnology: Principles and Processes', unit: 'Biotechnology', weightage: 'High (~6m)',
      summary: 'Restriction enzymes (palindromic sites), gel electrophoresis, cloning vectors (pBR322), PCR amplification steps, and stirred-tank bioreactors.',
      concepts: [
        { title: 'Restriction Enzymes & Vectors', detail: 'Endonucleases cut specific palindromic sequences (e.g., EcoRI: 5′-GAATTC-3′). Vector needs ori, selectable marker (ampᴿ/tetᴿ), and cloning sites.' },
        { title: 'Gel Electrophoresis', detail: 'DNA is NEGATIVELY charged → migrates toward ANODE (+). Smaller fragments travel faster & farther. Visualised under UV with ethidium bromide.' },
        { title: 'PCR (3 Steps)', detail: '1) Denaturation (~94°C), 2) Annealing (primers bind), 3) Extension (Taq polymerase, thermostable from Thermus aquaticus).' }
      ],
      formulas: [
        { expr: 'PCR yield after n cycles = 2ⁿ copies', label: 'Exponential Amplification' }
      ],
      traps: [
        'In gel electrophoresis, DNA moves toward the POSITIVE electrode (anode), NOT cathode!'
      ],
      flashcards: [
        { q: 'Source organism of thermostable Taq polymerase?', a: 'Thermus aquaticus.' },
        { q: 'Why does DNA move toward the anode during gel electrophoresis?', a: 'Phosphate backbone gives DNA a net negative charge.' }
      ],
      quiz: [
        { q: 'The correct sequence of steps in PCR is:', opts: ['Extension → Annealing → Denaturation', 'Denaturation → Annealing → Extension', 'Annealing → Extension → Denaturation', 'Denaturation → Extension → Annealing'], ans: 1, diff: 'Board', exp: 'Heat separates strands, primers anneal, then Taq polymerase extends.' }
      ]
    },
    {
      id: 'ch10', num: 10, title: 'Biotechnology and Its Applications', unit: 'Biotechnology', weightage: 'Medium (~5m)',
      summary: 'Bt cotton (cry genes), RNA interference (RNAi), recombinant insulin (A & B chains), ADA deficiency gene therapy, ELISA, and biopiracy.',
      concepts: [
        { title: 'Bt Crops', detail: 'cryIAc & cryIIAb control cotton bollworms; cryIAb controls corn borer. Inactive protoxin activates only in alkaline insect gut!' },
        { title: 'Recombinant Insulin (Eli Lilly)', detail: 'Produced chains A and B separately in E. coli and linked via disulphide bridges (no C-peptide present in mature insulin!).' },
        { title: 'Gene Therapy & Diagnosis', detail: 'First clinical gene therapy (1990) treated ADA deficiency in a 4-year-old. ELISA uses antigen–antibody interaction.' }
      ],
      formulas: [
        { expr: 'Mature insulin = A chain + B chain (no C-peptide)', label: 'Disulphide-Linked Polypeptides' }
      ],
      traps: [
        'Pro-insulin contains C-peptide; mature functional insulin does NOT contain C-peptide.'
      ],
      flashcards: [
        { q: 'Why doesn’t Bt toxin kill the Bacillus bacterium itself?', a: 'It exists as an inactive protoxin; only the alkaline pH of the insect gut activates it.' }
      ],
      quiz: [
        { q: 'Mature human insulin lacks which polypeptide chain present in pro-insulin?', opts: ['A-peptide', 'B-peptide', 'C-peptide', 'Alpha chain'], ans: 2, diff: 'Board', exp: 'C-peptide is removed during maturation.' }
      ]
    },
    {
      id: 'ch11', num: 11, title: 'Organisms and Populations', unit: 'Ecology', weightage: 'Medium (~5m)',
      summary: 'Population attributes (age pyramids), exponential (J-curve) vs logistic (S-curve) growth, and species interactions (mutualism, parasitism, commensalism, amensalism).',
      concepts: [
        { title: 'Growth Models', detail: 'Exponential (unlimited resources): dN/dt = rN (J-shaped). Logistic (realistic carrying capacity K): dN/dt = rN[(K−N)/K] (S-shaped).' },
        { title: 'Population Interactions', detail: 'Mutualism (+/+), Competition (−/−), Predation (+/−), Parasitism (+/−), Commensalism (+/0), Amensalism (−/0).' }
      ],
      formulas: [
        { expr: 'dN/dt = rN[(K − N) / K]', label: 'Verhulst–Pearl Logistic Growth' }
      ],
      traps: [
        'Orchid on a mango branch is COMMENSALISM (+/0), NOT parasitism!'
      ],
      flashcards: [
        { q: 'Interaction sign for amensalism and commensalism?', a: 'Amensalism: (−, 0). Commensalism: (+, 0).' }
      ],
      quiz: [
        { q: 'Which population interaction benefits one species while the other is unaffected?', opts: ['Mutualism', 'Commensalism', 'Amensalism', 'Competition'], ans: 1, diff: 'Board', exp: 'Commensalism is (+, 0), e.g., barnacles on a whale.' }
      ]
    },
    {
      id: 'ch12', num: 12, title: 'Ecosystem', unit: 'Ecology', weightage: 'Medium (~5m)', labId: 'bio-energy',
      summary: 'GPP vs NPP productivity, decomposition steps, grazing vs detritus food chains, 10% energy transfer law, and ecological pyramids.',
      concepts: [
        { title: 'Productivity', detail: 'GPP − R = NPP (Net Primary Productivity — biomass available to herbivores/consumers).' },
        { title: 'Ecological Pyramids', detail: 'Pyramid of ENERGY is ALWAYS upright (10% law — energy lost as heat at every step). Pyramid of biomass in the sea is often INVERTED!' }
      ],
      formulas: [
        { expr: 'NPP = GPP − R', label: 'Primary Productivity' },
        { expr: 'E_(n+1) = 0.10 × E_n', label: 'Lindeman’s 10% Energy Law' }
      ],
      traps: [
        'Pyramid of energy can NEVER be inverted under any circumstance!'
      ],
      flashcards: [
        { q: 'Which ecological pyramid is always upright?', a: 'Pyramid of energy (energy decreases ~90% at each trophic level).' }
      ],
      quiz: [
        { q: 'If producers capture 20,000 J of energy, how much reaches tertiary consumers (level 4)?', opts: ['2,000 J', '200 J', '20 J', '2 J'], ans: 2, diff: 'Board', exp: '20,000 → 2,000 (L2) → 200 (L3) → 20 J (L4).' }
      ]
    },
    {
      id: 'ch13', num: 13, title: 'Biodiversity and Conservation', unit: 'Ecology', weightage: 'Medium (~4m)',
      summary: 'Species–area relationship, Evil Quartet causes of biodiversity loss, and in-situ vs ex-situ conservation strategies.',
      concepts: [
        { title: 'Species–Area Relationship', detail: 'S = c Aᶻ ⇒ log S = log c + Z log A (Z ≈ 0.1–0.2 normally; ~0.6–1.2 across entire continents).' },
        { title: 'The Evil Quartet', detail: '1) Habitat loss & fragmentation (BIGGEST cause!), 2) Over-exploitation, 3) Alien species invasions, 4) Co-extinctions.' },
        { title: 'In-situ vs Ex-situ', detail: 'In-situ (on-site): National parks, biosphere reserves, hotspots, sacred groves. Ex-situ (off-site): Zoos, seed banks, cryopreservation.' }
      ],
      formulas: [
        { expr: 'log S = log c + Z log A', label: 'Alexander von Humboldt’s Equation' }
      ],
      traps: [
        'Cryopreservation & seed banks are EX-SITU; sacred groves & hotspots are IN-SITU.'
      ],
      flashcards: [
        { q: 'Single most important cause driving animals and plants to extinction?', a: 'Habitat loss and fragmentation.' }
      ],
      quiz: [
        { q: 'Which of the following is an EX-SITU conservation method?', opts: ['National park', 'Biosphere reserve', 'Sacred grove', 'Seed bank / Cryopreservation'], ans: 3, diff: 'Board', exp: 'Ex-situ preserves threatened organisms outside their natural habitat.' }
      ]
    }
  ]
};
