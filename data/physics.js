window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS.physics = {
  id: 'physics',
  name: 'Physics',
  shortName: 'Phys',
  colorVar: '--phys',
  bgVar: '--phys-bg',
  badgeClass: 'badge-phys',
  icon: '⚡',
  boardMarks: '70 Theory + 30 Practical',
  description: 'All 14 NCERT Class 12 Physics chapters covering Electrostatics, Magnetism, Optics, Modern Physics & Semiconductors.',
  chapters: [
    {
      id: 'ch1', num: 1, title: 'Electric Charges and Fields', unit: 'Electrostatics', weightage: 'High (~8m)', labId: 'phys-efield',
      summary: 'Covers Coulomb’s law, superposition, electric field lines, electric dipole torque/fields, and Gauss’s law for symmetric charge distributions.',
      concepts: [
        { title: 'Quantisation & Conservation', detail: 'Charge exists in discrete packets q = ±ne (e = 1.6×10⁻¹⁹ C). Total charge in an isolated system is always conserved.' },
        { title: 'Coulomb’s Law & Superposition', detail: 'F = kq₁q₂/r² acts along the line joining two point charges. Net force on a charge is the vector sum of individual forces.' },
        { title: 'Electric Dipole Field', detail: 'Dipole moment p = q(2a) points from −q to +q. For r ≫ a, E_axial = 2kp/r³ is twice E_equatorial = kp/r³.' },
        { title: 'Gauss’s Law', detail: 'Net flux Φ = ∮ E·dA = q_enclosed / ε₀. Crucial for infinite line (λ/2πε₀r), infinite sheet (σ/2ε₀), and spherical shell.' }
      ],
      formulas: [
        { expr: 'F = (1 / 4πε₀) · |q₁q₂| / r²', label: 'Coulomb’s Law (1/4πε₀ = 9×10⁹ N·m²/C²)' },
        { expr: 'E_axial = 2kp/r³ ,  E_eq = kp/r³', label: 'Short Electric Dipole (r ≫ a)' },
        { expr: 'τ = p × E = pE sinθ', label: 'Torque on Dipole in Uniform E' },
        { expr: 'Φ = ∮ E·dA = q_enc / ε₀', label: 'Gauss’s Law (ε₀ = 8.85×10⁻¹² C²/N·m²)' }
      ],
      traps: [
        'For an infinite plane sheet, E = σ/(2ε₀) is completely independent of distance r.',
        'Electric field inside a hollow uniformly charged spherical shell is strictly zero.',
        'E_axial points along p while E_equatorial points opposite to p.'
      ],
      flashcards: [
        { q: 'Direction of electric dipole moment p?', a: 'From negative charge (−q) to positive charge (+q).' },
        { q: 'What is the ratio E_axial : E_equatorial for a short dipole?', a: '2 : 1 (and they point in opposite directions).' },
        { q: 'Electric field due to an infinite non-conducting sheet of charge density σ?', a: 'E = σ / (2ε₀), independent of distance.' }
      ],
      quiz: [
        { q: 'Two charges +4q and +q are placed at distance r. Where must a third charge be placed for zero net force?', opts: ['At r/3 from +q', 'At r/3 from +4q', 'Midpoint r/2', 'Outside the segment'], ans: 0, diff: 'Standard', hint: 'Distance ratio equals square root of charge ratio (√4 : √1 = 2 : 1).', exp: 'Let distance from +q be x. Then kq/(x²) = k(4q)/(r−x)² ⇒ r−x = 2x ⇒ x = r/3 from +q.' },
        { q: 'A Gaussian sphere encloses a single electric dipole. The net outward electric flux through it is:', opts: ['q/ε₀', '2q/ε₀', 'Zero', 'p/(ε₀r)'], ans: 2, diff: 'Board', hint: 'What is q_enclosed for a dipole (+q and −q)?', exp: 'Total enclosed charge is +q + (−q) = 0, so by Gauss’s law Φ = q_enc/ε₀ = 0.' },
        { q: 'If distance between two point charges is halved, the electrostatic force becomes:', opts: ['Half', 'Double', 'Four times', 'One-fourth'], ans: 2, diff: 'Board', exp: 'Since F ∝ 1/r², replacing r with r/2 multiplies force by (1/2)⁻² = 4.' }
      ]
    },
    {
      id: 'ch2', num: 2, title: 'Electrostatic Potential and Capacitance', unit: 'Electrostatics', weightage: 'High (~8m)',
      summary: 'Connects electric potential V to field E, introduces equipotential surfaces, potential energy of systems, and parallel-plate capacitors with dielectrics.',
      concepts: [
        { title: 'Potential & Field Relation', detail: 'V is work per unit positive test charge from ∞ to a point. E = −dV/dr points toward steepest potential drop.' },
        { title: 'Equipotential Surfaces', detail: 'Zero work is done moving a charge along an equipotential surface; E is always strictly perpendicular to it.' },
        { title: 'Capacitors & Combinations', detail: 'C = Q/V. Parallel adds directly (C_eq = C₁+C₂); series adds reciprocals (1/C_eq = 1/C₁ + 1/C₂).' },
        { title: 'Dielectric Slab Effect', detail: 'Inserting dielectric K increases C → KC. Battery connected: V constant, Q → KQ, U → KU. Disconnected: Q constant, V → V/K, U → U/K.' }
      ],
      formulas: [
        { expr: 'V = kq/r ,  E = −dV/dr', label: 'Point Charge Potential & Field Gradient' },
        { expr: 'U = −p·E = −pE cosθ', label: 'Potential Energy of Dipole in Uniform E' },
        { expr: 'C = Kε₀A / d', label: 'Parallel-Plate Capacitor with Dielectric K' },
        { expr: 'U = ½CV² = Q²/(2C) = ½QV', label: 'Stored Electrostatic Energy (u = ½ε₀E²)' }
      ],
      traps: [
        'At the equatorial line of a dipole, V = 0 even though E ≠ 0!',
        'Battery disconnected vs connected completely flips how energy U changes when dielectric K is inserted.'
      ],
      flashcards: [
        { q: 'What is the angle between E and an equipotential surface?', a: 'Always 90° (perpendicular).' },
        { q: 'Potential on the equatorial plane of an electric dipole?', a: 'Zero everywhere (since distances to +q and −q are equal).' },
        { q: 'A capacitor is charged and isolated; dielectric K is inserted. What happens to voltage V?', a: 'V decreases to V/K because Q stays constant and C increases to KC.' }
      ],
      quiz: [
        { q: 'Two capacitors of 4 μF and 6 μF are connected in series. Their equivalent capacitance is:', opts: ['10 μF', '2.4 μF', '5 μF', '1.2 μF'], ans: 1, diff: 'Board', exp: '1/C_eq = 1/4 + 1/6 = 5/12 ⇒ C_eq = 12/5 = 2.4 μF.' },
        { q: 'Which quantity remains ZERO on the equatorial plane of a dipole?', opts: ['Electric field E', 'Electrostatic potential V', 'Force on test charge', 'Dipole moment'], ans: 1, diff: 'Board', exp: 'V = kq/r − kq/r = 0, while E_eq = kp/r³ ≠ 0.' },
        { q: 'When a dielectric (K=4) is slid between plates of an isolated charged capacitor, stored energy becomes:', opts: ['4U', 'U/4', '2U', 'Unchanged'], ans: 1, diff: 'HOTS', hint: 'Q is constant when battery is disconnected; use U = Q²/(2C).', exp: 'C becomes 4C with Q fixed, so U′ = Q²/(2·4C) = U/4.' }
      ]
    },
    {
      id: 'ch3', num: 3, title: 'Current Electricity', unit: 'Current Electricity', weightage: 'High (~8m)', labId: 'phys-circuit',
      summary: 'Explores drift velocity, Ohm’s law, temperature dependence of resistivity, EMF/internal resistance, Kirchhoff’s laws, and Wheatstone bridge.',
      concepts: [
        { title: 'Drift Velocity & Current', detail: 'I = n e A v_d, where v_d = (eE/m)τ is tiny (~mm/s), though electric signal propagates near speed of light.' },
        { title: 'Resistivity & Temperature', detail: 'Metals: α > 0 (ρ increases with T due to more collisions). Semiconductors: α < 0 (ρ decreases as n rises).' },
        { title: 'Cells & Terminal Voltage', detail: 'Discharging: V = E − Ir. Charging: V = E + Ir. Maximum power transfers when R_ext = r_int.' },
        { title: 'Kirchhoff’s Laws & Bridge', detail: 'KCL (ΣI = 0) conserves charge; KVL (ΣΔV = 0) conserves energy. Balanced Wheatstone bridge: P/Q = R/S (I_G = 0).' }
      ],
      formulas: [
        { expr: 'I = n e A v_d ,  J = σE', label: 'Microscopic Current & Ohm’s Law' },
        { expr: 'R = ρL/A ,  ρ = m/(ne²τ)', label: 'Resistance & Resistivity' },
        { expr: 'V = E − Ir  (discharging)', label: 'Terminal Potential Difference' },
        { expr: 'P = VI = I²R = V²/R', label: 'Electrical Power Dissipated' }
      ],
      traps: [
        'For identical bulbs in series, the lower-wattage bulb glows brighter (I same, P = I²R, lower W has higher R).',
        'Wire stretched to n times its length increases resistance by n² times (volume conserved!).'
      ],
      flashcards: [
        { q: 'Which conservation law underpins KCL and KVL?', a: 'KCL → Conservation of charge; KVL → Conservation of energy.' },
        { q: 'A wire is stretched to double its length. New resistance?', a: '4R (R ∝ L² at constant volume).' },
        { q: 'Balance condition for Wheatstone bridge?', a: 'R₁/R₂ = R₃/R₄ (zero current through galvanometer).' }
      ],
      quiz: [
        { q: 'A copper wire is stretched so its length doubles. Its new resistance is:', opts: ['2R', '4R', 'R/2', 'R'], ans: 1, diff: 'Board', hint: 'When length doubles, area halves so volume AL stays constant.', exp: 'R′ = ρ(2L)/(A/2) = 4ρL/A = 4R.' },
        { q: 'Kirchhoff’s Junction Rule (KCL) is a direct consequence of conservation of:', opts: ['Energy', 'Charge', 'Momentum', 'Power'], ans: 1, diff: 'Board', exp: 'Charge cannot accumulate at a steady-state circuit junction.' },
        { q: 'A 100 W, 220 V bulb and a 60 W, 220 V bulb are in series across 220 V. Which glows brighter?', opts: ['100 W bulb', '60 W bulb', 'Both equally', 'Neither'], ans: 1, diff: 'HOTS', exp: '60 W bulb has higher resistance (R = V²/P). In series I is identical, so P_actual = I²R is larger for the 60 W bulb.' }
      ]
    },
    {
      id: 'ch4', num: 4, title: 'Moving Charges and Magnetism', unit: 'Magnetic Effects of Current', weightage: 'Very High (~9m)', labId: 'phys-mcm-embed',
      summary: 'Your flagship interactive chapter! Covers Lorentz force, helical trajectories, velocity selector, Biot–Savart law, Ampère’s law, solenoid, parallel wires, and moving-coil galvanometer.',
      concepts: [
        { title: 'Lorentz Force & Helical Motion', detail: 'F = q(v × B) is always perpendicular to v (does zero work!). At 90° path is circular (r = mv/|q|B, T = 2πm/|q|B); at 0° < θ < 90° path is a helix.' },
        { title: 'Biot–Savart Law', detail: 'Straight wire: B = μ₀I/(2πr). Circular loop center: B = μ₀I/(2R). Axial loop: B = μ₀IR²/[2(R²+x²)³ᐟ²].' },
        { title: 'Ampère’s Circuital Law', detail: '∮ B·dl = μ₀I_enc. Ideal solenoid gives uniform B = μ₀nI inside; thick wire gives B ∝ r inside and 1/r outside.' },
        { title: 'Galvanometer & Conversions', detail: 'Radial field ensures τ = NIAB (independent of θ) so φ ∝ I. Convert to ammeter with small shunt in parallel; voltmeter with large R in series.' }
      ],
      formulas: [
        { expr: 'F = q(E + v × B)', label: 'Full Lorentz Force (v = E/B straight-line)' },
        { expr: 'r = mv sinθ / |q|B ,  T = 2πm / |q|B', label: 'Cyclotron Radius & Period' },
        { expr: 'B_wire = μ₀I/(2πr) ,  B_sol = μ₀nI', label: 'Wire & Ideal Solenoid Fields' },
        { expr: 'F/L = μ₀I₁I₂ / (2πd) ,  τ = NIAB sinθ', label: 'Parallel Wires & Coil Torque' }
      ],
      traps: [
        'Cyclotron period T is completely independent of speed v and radius r.',
        'Parallel wires with LIKE currents ATTRACT; opposite currents REPEL (opposite of electrostatics!).',
        'A static magnetic field NEVER changes a particle’s speed or kinetic energy.'
      ],
      flashcards: [
        { q: 'Work done by a uniform static magnetic field on a moving charge?', a: 'Zero always, because F_B ⊥ v.' },
        { q: 'How do you convert a galvanometer into an ammeter vs voltmeter?', a: 'Ammeter: tiny shunt resistor in parallel. Voltmeter: large resistor in series.' },
        { q: 'Why are concave pole faces used in a moving-coil galvanometer?', a: 'To produce a radial field so coil plane is always ∥ to B and deflection φ ∝ I.' }
      ],
      quiz: [
        { q: 'A proton doubles its speed entering a uniform B field at 90°. Its time period T:', opts: ['Doubles', 'Halves', 'Remains unchanged', 'Quadruples'], ans: 2, diff: 'Board', exp: 'T = 2πm/(qB) is independent of speed v.' },
        { q: 'Two parallel wires carry 5 A each in opposite directions. The force between them is:', opts: ['Attractive', 'Repulsive', 'Zero', 'Perpendicular'], ans: 1, diff: 'Board', exp: 'Opposite currents repel each other by the right-hand rule.' },
        { q: 'Inside a thick wire of radius R carrying uniform current I, B is maximum at:', opts: ['r = 0', 'r = R/2', 'r = R (surface)', 'r = 2R'], ans: 2, diff: 'HOTS', exp: 'B grows linearly inside (∝ r) and decays as 1/r outside, peaking at r = R.' }
      ]
    },
    {
      id: 'ch5', num: 5, title: 'Magnetism and Matter', unit: 'Magnetic Effects of Current', weightage: 'Medium (~4m)',
      summary: 'Bar magnets as dipoles, magnetic field lines, Gauss’s law for magnetism, and classification of diamagnetic, paramagnetic, and ferromagnetic materials.',
      concepts: [
        { title: 'Bar Magnet as Dipole', detail: 'Equivalent to a solenoid. B_axial = 2(μ₀/4π)m/r³ and B_eq = (μ₀/4π)m/r³. Torque τ = m × B; PE U = −m·B.' },
        { title: 'Gauss’s Law in Magnetism', detail: '∮ B·dA = 0 always — isolated magnetic monopoles do not exist and field lines always form closed loops.' },
        { title: 'Diamagnetic Materials', detail: 'Weakly repelled by magnets (χ < 0, μ_r < 1). Independent of temperature. Examples: Bi, Cu, Pb, water, superconductors (χ = −1).' },
        { title: 'Para- & Ferromagnetic', detail: 'Paramagnetic: weakly attracted (small +χ, obeys Curie law χ ∝ 1/T). Ferromagnetic: strongly attracted (huge +χ, domains, Fe/Co/Ni).' }
      ],
      formulas: [
        { expr: '∮ B·dA = 0', label: 'Gauss’s Law for Magnetism' },
        { expr: 'μ_r = 1 + χ', label: 'Relative Permeability & Susceptibility' },
        { expr: 'χ = C / T', label: 'Curie’s Law (Paramagnetic)' }
      ],
      traps: [
        'Magnetic field lines form closed continuous loops (unlike electric field lines which start on + and end on −).'
      ],
      flashcards: [
        { q: 'Sign of magnetic susceptibility χ for diamagnetic substances?', a: 'Small and negative (−1 ≤ χ < 0).' },
        { q: 'What is χ for an ideal superconductor?', a: 'χ = −1 (perfect diamagnetism, Meissner effect).' },
        { q: 'Does diamagnetic susceptibility depend on temperature?', a: 'No — it is temperature independent.' }
      ],
      quiz: [
        { q: 'Which material has a small positive susceptibility obeying χ ∝ 1/T?', opts: ['Diamagnetic', 'Paramagnetic', 'Ferromagnetic', 'Superconductor'], ans: 1, diff: 'Board', exp: 'Paramagnetic materials obey Curie’s law χ = C/T.' },
        { q: 'Net magnetic flux through any closed surface is always:', opts: ['μ₀I', 'q/ε₀', 'Zero', 'BA'], ans: 2, diff: 'Board', exp: 'Because magnetic monopoles do not exist, field lines entering equal those leaving.' },
        { q: 'For bismuth (diamagnetic), relative permeability μ_r satisfies:', opts: ['μ_r ≫ 1', 'μ_r > 1', '0 ≤ μ_r < 1', 'μ_r = ∞'], ans: 2, diff: 'Standard', exp: 'χ < 0 implies μ_r = 1 + χ < 1.' }
      ]
    },
    {
      id: 'ch6', num: 6, title: 'Electromagnetic Induction', unit: 'EMI & AC', weightage: 'High (~6m)',
      summary: 'Faraday’s law, Lenz’s law (energy conservation), motional EMF, self-inductance, mutual inductance, and magnetic energy stored in inductors.',
      concepts: [
        { title: 'Faraday & Lenz Law', detail: 'ε = −N dΦ/dt. The minus sign (Lenz’s law) enforces conservation of energy: induced current opposes the flux change causing it.' },
        { title: 'Motional EMF', detail: 'Rod of length l moving with speed v perpendicular to B develops ε = Blv. Rotating rod of radius R: ε = ½BωR².' },
        { title: 'Self-Inductance (L)', detail: 'Φ = LI, ε = −L dI/dt. Long solenoid: L = μ₀n²Al (independent of current I!).' },
        { title: 'Mutual Inductance (M)', detail: 'ε₂ = −M dI₁/dt. Coaxial solenoids: M = μ₀n₁n₂πr₁²l (using the smaller inner cross-section!).' }
      ],
      formulas: [
        { expr: 'ε = −N dΦ_B / dt', label: 'Faraday–Lenz Law' },
        { expr: 'ε = B l v  (rotating: ½BωR²)', label: 'Motional EMF' },
        { expr: 'U = ½ L I²', label: 'Energy Stored in Inductor (u = B²/2μ₀)' }
      ],
      traps: [
        'Use the SMALLER radius r₁ when computing mutual inductance of two coaxial solenoids.',
        'Lenz’s law opposes the CHANGE in flux, NOT necessarily the flux itself!'
      ],
      flashcards: [
        { q: 'Which fundamental law gives Lenz’s law?', a: 'Law of conservation of energy.' },
        { q: 'SI unit of self-inductance L?', a: 'Henry (H) = Wb/A = V·s/A.' },
        { q: 'EMF induced in a rod rotating at ω in uniform B?', a: 'ε = ½ B ω R².' }
      ],
      quiz: [
        { q: 'Lenz’s law is a direct consequence of conservation of:', opts: ['Charge', 'Mass', 'Energy', 'Angular momentum'], ans: 2, diff: 'Board', exp: 'Mechanical work must be done against the opposing magnetic force to generate electrical energy.' },
        { q: 'If the number of turns per unit length n of a solenoid doubles, its self-inductance L becomes:', opts: ['2L', '4L', 'L/2', '8L'], ans: 1, diff: 'Standard', exp: 'L = μ₀n²Al, so L ∝ n² ⇒ 4L.' },
        { q: 'The energy stored in a 2 H inductor carrying 3 A current is:', opts: ['3 J', '6 J', '9 J', '18 J'], ans: 2, diff: 'Board', exp: 'U = ½LI² = ½ × 2 × 9 = 9 J.' }
      ]
    },
    {
      id: 'ch7', num: 7, title: 'Alternating Current', unit: 'EMI & AC', weightage: 'High (~6m)',
      summary: 'RMS values, phasors, pure R/L/C circuits, series LCR impedance & resonance, quality factor, power factor, and ideal transformers.',
      concepts: [
        { title: 'RMS & Mean Values', detail: 'I_rms = I₀/√2 ≈ 0.707 I₀, V_rms = V₀/√2. Household 220 V is RMS (peak ≈ 311 V).' },
        { title: 'Phase Relations', detail: 'Pure R: in phase. Pure L: V leads I by 90° (X_L = ωL). Pure C: I leads V by 90° (X_C = 1/ωC).' },
        { title: 'Series LCR Resonance', detail: 'Occurs when X_L = X_C ⇒ ω₀ = 1/√(LC). Impedance is minimum (Z = R), current is maximum, power factor cosφ = 1.' },
        { title: 'Power & Transformers', detail: 'P_avg = V_rms I_rms cosφ (wattless current when φ = 90°). Ideal transformer: V_s/V_p = N_s/N_p = I_p/I_s (AC only!).' }
      ],
      formulas: [
        { expr: 'Z = √[R² + (X_L − X_C)²]', label: 'Series LCR Impedance' },
        { expr: 'ω₀ = 1 / √(LC) ,  Q = (1/R)√(L/C)', label: 'Resonant Frequency & Quality Factor' },
        { expr: 'P_avg = V_rms I_rms cosφ  (cosφ = R/Z)', label: 'Average AC Power' },
        { expr: 'V_s / V_p = N_s / N_p = I_p / I_s', label: 'Ideal Transformer' }
      ],
      traps: [
        'Transformers do NOT work on steady DC because dΦ/dt = 0.',
        'At resonance in series LCR, V_L and V_C can individually exceed the source voltage V_s!'
      ],
      flashcards: [
        { q: 'Phase difference between V and I in a pure capacitor?', a: 'Current leads voltage by π/2 (90°).' },
        { q: 'Average power consumed by a pure inductor over a full AC cycle?', a: 'Zero (cos 90° = 0; wattless current).' },
        { q: 'What is peak voltage of a 220 V RMS AC supply?', a: '220 × √2 ≈ 311 V.' }
      ],
      quiz: [
        { q: 'At resonance in a series LCR circuit, the power factor cosφ equals:', opts: ['0', '0.5', '1', '1/√2'], ans: 2, diff: 'Board', exp: 'At resonance X_L = X_C, so Z = R and cosφ = R/Z = 1.' },
        { q: 'A capacitor offers infinite reactance to:', opts: ['High-frequency AC', 'Direct current (f = 0)', 'Resonant AC', 'Radio waves'], ans: 1, diff: 'Board', exp: 'X_C = 1/(2πfC) → ∞ as f → 0.' },
        { q: 'Peak value of a 220 V AC supply is approximately:', opts: ['155 V', '220 V', '311 V', '440 V'], ans: 2, diff: 'Board', exp: 'V₀ = V_rms√2 = 220 × 1.414 ≈ 311 V.' }
      ]
    },
    {
      id: 'ch8', num: 8, title: 'Electromagnetic Waves', unit: 'EM Waves', weightage: 'Low (~3m)',
      summary: 'Displacement current, transverse nature of EM waves, E × B propagation rule, and the complete electromagnetic spectrum with real-world uses.',
      concepts: [
        { title: 'Displacement Current', detail: 'I_d = ε₀ dΦ_E/dt fixes Ampère’s law for charging capacitors; inside the gap I_d equals conduction current I_c.' },
        { title: 'Transverse EM Wave Properties', detail: 'E ⊥ B ⊥ direction of propagation (given by E × B). In vacuum c = 1/√(μ₀ε₀) = E₀/B₀ = 3×10⁸ m/s.' },
        { title: 'EM Spectrum (Increasing ν)', detail: 'Radio → Microwave → Infrared → Visible → UV → X-rays → Gamma rays. Wavelength decreases in this order.' }
      ],
      formulas: [
        { expr: 'I_d = ε₀ (dΦ_E / dt)', label: 'Maxwell’s Displacement Current' },
        { expr: 'c = 1 / √(μ₀ε₀) = E₀ / B₀', label: 'Speed of EM Waves in Vacuum' },
        { expr: 'u_E = u_B = ½ u_total', label: 'Equal Energy Sharing Between E & B' }
      ],
      traps: [
        'All EM waves travel at the SAME speed c in vacuum regardless of frequency or wavelength.',
        'Check direction using E × B — not B × E!'
      ],
      flashcards: [
        { q: 'Which direction does an EM wave travel if E is along +y and B is along +z?', a: 'Along +x (since ŷ × ẑ = x̂).' },
        { q: 'Which EM waves are called heat waves and used in remote controls?', a: 'Infrared (IR) waves.' },
        { q: 'How is energy split between E and B fields in an EM wave?', a: 'Equally: 50% electric, 50% magnetic.' }
      ],
      quiz: [
        { q: 'Which EM wave has the SHORTEST wavelength?', opts: ['X-rays', 'UV rays', 'Gamma rays', 'Microwaves'], ans: 2, diff: 'Board', exp: 'Gamma rays have the highest frequency and shortest wavelength.' },
        { q: 'If E₀ = 60 V/m for a light wave in vacuum, then B₀ equals:', opts: ['2×10⁻⁷ T', '1.8×10¹⁰ T', '5×10⁻⁶ T', '2×10⁻⁸ T'], ans: 0, diff: 'Standard', exp: 'B₀ = E₀/c = 60 / (3×10⁸) = 2×10⁻⁷ T.' }
      ]
    },
    {
      id: 'ch9', num: 9, title: 'Ray Optics and Optical Instruments', unit: 'Optics', weightage: 'Very High (~9m)', labId: 'phys-lens',
      summary: 'Spherical mirrors, refraction, total internal reflection (TIR), prisms, lens maker’s formula, lens combinations, microscopes, and telescopes.',
      concepts: [
        { title: 'Mirror & Lens Formulas', detail: 'Mirror: 1/v + 1/u = 1/f (m = −v/u). Lens: 1/v − 1/u = 1/f (m = +v/u). Always apply New Cartesian sign convention.' },
        { title: 'Total Internal Reflection (TIR)', detail: 'Needs denser→rarer medium AND i > i_c, where sin i_c = 1/μ. Powers optical fibers, diamonds, and mirages.' },
        { title: 'Lens Maker’s Formula', detail: '1/f = (μ_lens/μ_med − 1)(1/R₁ − 1/R₂). Submerging a glass lens in water increases its focal length ~4×!' },
        { title: 'Optical Instruments', detail: 'Compound microscope M ≈ (L/f_o)(D/f_e). Astronomical telescope (normal adjustment): M = f_o/f_e, length L = f_o + f_e.' }
      ],
      formulas: [
        { expr: '1/v − 1/u = 1/f ,  P = 1/f(m)', label: 'Thin Lens Formula & Power (Dioptre)' },
        { expr: '1/f = (μ − 1)(1/R₁ − 1/R₂)', label: 'Lens Maker’s Formula' },
        { expr: 'sin i_c = 1 / μ', label: 'Critical Angle for TIR' },
        { expr: 'μ = sin[(A+δ_m)/2] / sin(A/2)', label: 'Prism Minimum Deviation' }
      ],
      traps: [
        'Don’t confuse lens (1/v − 1/u) and mirror (1/v + 1/u) signs!',
        'If a lens is immersed in a liquid with μ_liq > μ_lens, a convex lens behaves as a diverging lens!'
      ],
      flashcards: [
        { q: 'Two conditions required for Total Internal Reflection?', a: '1) Light travels denser → rarer. 2) Angle of incidence i > critical angle i_c.' },
        { q: 'Power of a convex lens of focal length 25 cm?', a: 'P = 1/0.25 = +4 D.' },
        { q: 'Magnifying power of astronomical telescope in normal adjustment?', a: 'M = f_o / f_e, tube length L = f_o + f_e.' }
      ],
      quiz: [
        { q: 'A glass lens (μ=1.5) is placed in a liquid of μ=1.6. It behaves as:', opts: ['Converging lens', 'Diverging lens', 'Plane glass plate', 'Prism'], ans: 1, diff: 'HOTS', exp: '(μ_lens/μ_liq − 1) becomes negative, flipping the sign of focal length.' },
        { q: 'The refractive index of a medium with critical angle 30° is:', opts: ['1.5', '2.0', '√2', '1.33'], ans: 1, diff: 'Board', exp: 'μ = 1/sin 30° = 1/0.5 = 2.0.' },
        { q: 'Which phenomenon is responsible for signal transmission in optical fibres?', opts: ['Diffraction', 'Polarisation', 'Total internal reflection', 'Dispersion'], ans: 2, diff: 'Board', exp: 'Repeated TIR traps light inside the higher-index core.' }
      ]
    },
    {
      id: 'ch10', num: 10, title: 'Wave Optics', unit: 'Optics', weightage: 'High (~7m)', labId: 'phys-ydse',
      summary: 'Huygens’ principle, coherent interference, Young’s Double-Slit Experiment (YDSE), single-slit diffraction, and Malus’s law of polarisation.',
      concepts: [
        { title: 'Huygens’ Principle', detail: 'Every point on a wavefront emits secondary wavelets. Explains reflection, refraction (Snell’s law), and wave bending.' },
        { title: 'Young’s Double-Slit (YDSE)', detail: 'Constructive: Δx = nλ. Destructive: Δx = (n+½)λ. Uniform fringe width β = λD/d.' },
        { title: 'Single-Slit Diffraction', detail: 'Minima at a sinθ = nλ. Central maximum is TWICE as wide (2λD/a) as secondary maxima and holds most intensity.' },
        { title: 'Intensity & Polarisation', detail: 'I = I₁ + I₂ + 2√(I₁I₂)cosφ. Unpolarised → polariser gives I₀/2; second polariser gives Malus’s law I = I_max cos²θ.' }
      ],
      formulas: [
        { expr: 'β = λ D / d', label: 'YDSE Fringe Width' },
        { expr: 'I = 4 I₀ cos²(φ/2)', label: 'Two Equal Coherent Sources' },
        { expr: 'W_central = 2 λ D / a', label: 'Central Diffraction Maximum Width' },
        { expr: 'I = I₀ cos²θ', label: 'Malus’s Law' }
      ],
      traps: [
        'Submerging YDSE in water reduces λ → λ/μ, so fringe width β shrinks to β/μ.',
        'Condition nλ gives MAXIMA in interference (YDSE) but MINIMA in single-slit diffraction!'
      ],
      flashcards: [
        { q: 'Width ratio of central maximum to first secondary maximum in single-slit diffraction?', a: '2 : 1 (central is twice as wide).' },
        { q: 'What happens to YDSE fringe width if the apparatus is submerged in water?', a: 'Decreases to β/μ because λ_water = λ_air / μ.' },
        { q: 'Can two independent sodium lamps form a sustained interference pattern?', a: 'No — they are not coherent (phase difference varies randomly).' }
      ],
      quiz: [
        { q: 'In YDSE, if slit separation d is doubled and screen distance D is doubled, fringe width β:', opts: ['Doubles', 'Halves', 'Stays the same', 'Quadruples'], ans: 2, diff: 'Board', exp: 'β = λ(2D)/(2d) = λD/d (unchanged).' },
        { q: 'Two coherent waves of equal intensity I₀ interfere. The maximum intensity is:', opts: ['I₀', '2I₀', '4I₀', 'I₀/2'], ans: 2, diff: 'Board', exp: 'I_max = (√I₀ + √I₀)² = 4I₀.' },
        { q: 'Unpolarised light of intensity I₀ passes through a polaroid and then an analyser at 60°. Output intensity is:', opts: ['I₀/2', 'I₀/4', 'I₀/8', '3I₀/8'], ans: 2, diff: 'HOTS', exp: 'After first polaroid: I₀/2. After analyser at 60°: (I₀/2)cos²60° = (I₀/2)(1/4) = I₀/8.' }
      ]
    },
    {
      id: 'ch11', num: 11, title: 'Dual Nature of Radiation and Matter', unit: 'Modern Physics', weightage: 'High (~6m)',
      summary: 'Photoelectric effect laws, Einstein’s photoelectric equation, stopping potential, photon momentum, and de Broglie matter waves.',
      concepts: [
        { title: 'Photoelectric Effect Observations', detail: 'Instantaneous emission (no lag). Photocurrent ∝ intensity; max kinetic energy depends ONLY on frequency ν (not intensity!).' },
        { title: 'Einstein’s Photoelectric Equation', detail: 'K_max = eV₀ = hν − Φ₀. Threshold frequency ν₀ = Φ₀/h. Graph of V₀ vs ν has slope h/e (universal!).' },
        { title: 'de Broglie Wavelength', detail: 'λ = h/p = h/(mv) = h/√(2mK). For an electron accelerated through V volts: λ = 1.227 / √V nm.' }
      ],
      formulas: [
        { expr: 'K_max = eV₀ = hν − Φ₀', label: 'Einstein’s Photoelectric Equation' },
        { expr: 'λ = h / p = h / √(2m qV)', label: 'de Broglie Matter Wave' },
        { expr: 'λ_e (nm) = 1.227 / √V', label: 'Electron Accelerated by V Volts' }
      ],
      traps: [
        'Increasing light intensity does NOT increase stopping potential V₀ or max KE — only increases photocurrent!',
        'Slope of V₀ vs ν graph is h/e, which is identical for EVERY metal.'
      ],
      flashcards: [
        { q: 'Does doubling light intensity double the maximum KE of photoelectrons?', a: 'No! Max KE depends only on frequency ν, while current doubles.' },
        { q: 'Slope of stopping potential V₀ vs frequency ν graph?', a: 'h / e (universal constant).' },
        { q: 'Shortcut formula for λ of an electron accelerated through V volts?', a: 'λ = 1.227 / √V nm (or 12.27 / √V Å).' }
      ],
      quiz: [
        { q: 'If frequency of incident light exceeds ν₀ and its intensity doubles, stopping potential V₀:', opts: ['Doubles', 'Halves', 'Stays constant', 'Quadruples'], ans: 2, diff: 'Board', exp: 'eV₀ = hν − Φ₀ depends only on ν and Φ₀, not intensity.' },
        { q: 'A proton and an alpha particle are accelerated through the same voltage V. Ratio λ_p / λ_α is:', opts: ['1 : 1', '2 : 1', '2√2 : 1', '1 : 2√2'], ans: 2, diff: 'HOTS', exp: 'λ ∝ 1/√(mq). Since m_α = 4m_p and q_α = 2q_p, λ_p/λ_α = √(4×2) = √8 = 2√2.' }
      ]
    },
    {
      id: 'ch12', num: 12, title: 'Atoms', unit: 'Modern Physics', weightage: 'Medium (~4m)',
      summary: 'Rutherford’s alpha-scattering, Bohr’s atomic model quantisation postulates, energy levels, hydrogen spectral series, and limitations.',
      concepts: [
        { title: 'Rutherford Scattering', detail: 'Most α-particles pass straight → atom is mostly empty space. Distance of closest approach r₀ = k(2Ze²)/K.' },
        { title: 'Bohr’s Postulates', detail: 'Angular momentum L = nh/(2π). Electrons occupy stationary orbits with r_n ∝ n², v_n ∝ 1/n, and E_n = −13.6/n² eV.' },
        { title: 'Hydrogen Spectral Series', detail: 'Lyman (n_f=1, UV), Balmer (n_f=2, Visible), Paschen (n_f=3, IR), Brackett (n_f=4, IR), Pfund (n_f=5, IR).' }
      ],
      formulas: [
        { expr: 'E_n = −13.6 / n² eV', label: 'Hydrogen Energy Levels' },
        { expr: 'r_n = 0.529 n² Å ,  L = nh/(2π)', label: 'Bohr Radius & Quantised Angular Momentum' },
        { expr: '1/λ = R (1/n₁² − 1/n₂²)', label: 'Rydberg Formula (R = 1.097×10⁷ m⁻¹)' }
      ],
      traps: [
        'Total energy E_n = −KE and PE = 2E_n = −2KE (always remember ratio KE : PE : E = 1 : −2 : −1).'
      ],
      flashcards: [
        { q: 'Ground state energy and ionisation energy of hydrogen?', a: 'Ground state: −13.6 eV. Ionisation energy: +13.6 eV.' },
        { q: 'Which hydrogen spectral series falls in the visible region?', a: 'Balmer series (transitions ending at n = 2).' },
        { q: 'Ratio of KE : PE : Total Energy in Bohr orbit?', a: '1 : −2 : −1.' }
      ],
      quiz: [
        { q: 'Energy required to excite a hydrogen atom from n = 1 to n = 2 is:', opts: ['13.6 eV', '10.2 eV', '3.4 eV', '1.5 eV'], ans: 1, diff: 'Board', exp: 'ΔE = E₂ − E₁ = (−3.4) − (−13.6) = 10.2 eV.' },
        { q: 'In Bohr’s hydrogen model, the radius of the 3rd orbit compared to the 1st is:', opts: ['3r₁', '6r₁', '9r₁', 'r₁/9'], ans: 2, diff: 'Board', exp: 'r_n ∝ n², so r₃ = 9r₁.' }
      ]
    },
    {
      id: 'ch13', num: 13, title: 'Nuclei', unit: 'Modern Physics', weightage: 'Medium (~4m)',
      summary: 'Nuclear size & constant density, mass defect, binding energy per nucleon curve, nuclear force properties, fission, and fusion.',
      concepts: [
        { title: 'Nuclear Size & Density', detail: 'R = R₀ A¹ᐟ³ (R₀ ≈ 1.2 fm). Because volume ∝ A, nuclear density ρ is CONSTANT (~2.3×10¹⁷ kg/m³) for all nuclei!' },
        { title: 'Mass Defect & Binding Energy', detail: 'Δm = [Zm_p + (A−Z)m_n] − M_nucleus. BE = Δm × 931.5 MeV (for Δm in amu).' },
        { title: 'BE/A Curve, Fission & Fusion', detail: 'Peaks around Fe-56 (~8.75 MeV/nucleon). Heavy nuclei undergo fission; very light nuclei undergo fusion — both move toward higher BE/A!' },
        { title: 'Nuclear Force', detail: 'Strongest known force, very short range (~fm), charge-independent (n-n = p-p = n-p), saturates.' }
      ],
      formulas: [
        { expr: 'R = R₀ A¹ᐟ³  (ρ ≈ constant)', label: 'Nuclear Radius' },
        { expr: 'BE = Δm × 931.5 MeV', label: 'Mass-Energy Equivalence (1 u = 931.5 MeV/c²)' }
      ],
      traps: [
        'Density ratio of two nuclei (even Hydrogen vs Uranium) is ALWAYS 1 : 1!'
      ],
      flashcards: [
        { q: 'Ratio of nuclear densities of Al-27 and Fe-56?', a: '1 : 1 (nuclear density is independent of mass number A).' },
        { q: 'Why do both fission and fusion release energy?', a: 'Products have higher binding energy per nucleon (BE/A) than reactants.' }
      ],
      quiz: [
        { q: 'The ratio of nuclear radii of two nuclei with A = 8 and A = 27 is:', opts: ['8 : 27', '2 : 3', '3 : 2', '1 : 1'], ans: 1, diff: 'Board', exp: 'R ∝ A¹ᐟ³ ⇒ 8¹ᐟ³ : 27¹ᐟ³ = 2 : 3.' },
        { q: 'Nuclear force between two nucleons is:', opts: ['Charge-dependent', 'Long-range', 'Strongest & short-range', 'Purely repulsive'], ans: 2, diff: 'Board', exp: 'It is attractive around 1–2 fm, strongly repulsive below 0.8 fm, and charge-independent.' }
      ]
    },
    {
      id: 'ch14', num: 14, title: 'Semiconductor Electronics', unit: 'Electronic Devices', weightage: 'High (~7m)',
      summary: 'Energy bands, intrinsic & extrinsic (p/n-type) semiconductors, p-n junction diode, forward/reverse bias, half-wave & full-wave rectifiers.',
      concepts: [
        { title: 'Energy Band Classification', detail: 'Conductors: overlapping bands (E_g ≈ 0). Semiconductors: small gap (Si ≈ 1.1 eV, Ge ≈ 0.7 eV). Insulators: large gap (> 3 eV).' },
        { title: 'Intrinsic vs Extrinsic Doping', detail: 'n-type: pentavalent (P, As, Sb) donors → n_e ≫ n_h. p-type: trivalent (B, Al, In) acceptors → n_h ≫ n_e. Both stay electrically NEUTRAL!' },
        { title: 'p-n Junction Diode', detail: 'Forward bias shrinks depletion layer & conducts easily. Reverse bias widens depletion layer (tiny drift current).' },
        { title: 'Rectifiers', detail: 'Half-wave uses 1 diode (f_out = f_in). Full-wave uses 2 diodes + center-tap (f_out = 2f_in). Capacitors filter ripple into smooth DC.' }
      ],
      formulas: [
        { expr: 'n_e · n_h = n_i²', label: 'Mass-Action Law in Equilibrium' },
        { expr: 'f_full-wave = 2 f_in ,  f_half-wave = f_in', label: 'Ripple Frequency of Rectifiers' }
      ],
      traps: [
        'n-type and p-type semiconductors are electrically NEUTRAL (never negatively or positively charged overall!).'
      ],
      flashcards: [
        { q: 'Is an n-type semiconductor negatively charged overall?', a: 'No! It is electrically neutral because donor atoms bring equal protons and electrons.' },
        { q: 'Output ripple frequency of a full-wave rectifier fed with 50 Hz AC?', a: '100 Hz (2 × f_in).' },
        { q: 'Band gap energy of pure Silicon at room temperature?', a: '~1.1 eV.' }
      ],
      quiz: [
        { q: 'Doping pure silicon with Boron produces:', opts: ['n-type semiconductor', 'p-type semiconductor', 'Insulator', 'Superconductor'], ans: 1, diff: 'Board', exp: 'Boron is trivalent (Group 13), creating holes as majority carriers.' },
        { q: 'In a full-wave rectifier supplied with 50 Hz AC, the output fundamental frequency is:', opts: ['25 Hz', '50 Hz', '100 Hz', '200 Hz'], ans: 2, diff: 'Board', exp: 'Both positive and negative half-cycles produce output pulses, doubling frequency to 100 Hz.' }
      ]
    }
  ]
};
