window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS.mathematics = {
  id: 'mathematics',
  name: 'Mathematics',
  shortName: 'Math',
  colorVar: '--math',
  bgVar: '--math-bg',
  badgeClass: 'badge-math',
  icon: '∫',
  boardMarks: '80 Theory + 20 Internal',
  description: 'All 13 NCERT Class 12 Mathematics chapters spanning Relations, Matrices, Calculus, Vectors, 3D Geometry, LPP & Probability.',
  chapters: [
    {
      id: 'ch1', num: 1, title: 'Relations and Functions', unit: 'Relations & Functions', weightage: 'Medium (~4m)',
      summary: 'Reflexive, symmetric, transitive, and equivalence relations; one-one (injective), onto (surjective), and bijective functions.',
      concepts: [
        { title: 'Equivalence Relation', detail: 'Must be simultaneously reflexive ((a,a)∈R), symmetric ((a,b)⇒(b,a)), and transitive ((a,b),(b,c)⇒(a,c)).' },
        { title: 'One-One (Injective)', detail: 'f(x₁) = f(x₂) ⇒ x₁ = x₂. Graph passes every horizontal line at most once.' },
        { title: 'Onto (Surjective) & Bijective', detail: 'Range = Codomain ⇒ onto. Both one-one and onto ⇒ bijective (invertible).' }
      ],
      formulas: [
        { expr: 'Total relations A→B: 2^(mn)', label: 'If n(A)=m, n(B)=n' },
        { expr: 'Injections A→A: n!  (bijections = n!)', label: 'For Finite Set of Size n' }
      ],
      traps: [
        'For finite sets A→A of equal size, one-one automatically implies onto (and vice versa) — NOT true for infinite sets!'
      ],
      flashcards: [
        { q: 'Three properties required for an equivalence relation?', a: 'Reflexive, symmetric, and transitive.' },
        { q: 'How many bijections exist on a 4-element set?', a: '4! = 24.' }
      ],
      quiz: [
        { q: 'If n(A) = 3, the total number of reflexive relations on A is:', opts: ['2³', '2⁶', '2⁹', '6'], ans: 1, diff: 'HOTS', exp: 'Diagonal pairs (3) must be included; remaining n²−n = 6 pairs are optional ⇒ 2⁶ = 64.' },
        { q: 'f : R → R defined by f(x) = x² is:', opts: ['One-one & onto', 'Many-one & into', 'One-one & into', 'Many-one & onto'], ans: 1, diff: 'Board', exp: 'f(1)=f(−1) so many-one; range is [0, ∞) ≠ R so into.' }
      ]
    },
    {
      id: 'ch2', num: 2, title: 'Inverse Trigonometric Functions', unit: 'Relations & Functions', weightage: 'Medium (~4m)',
      summary: 'Principal value branches (domain & range) for all six inverse trig functions and core simplification identities.',
      concepts: [
        { title: 'Principal Value Ranges', detail: 'sin⁻¹x, tan⁻¹x, cosec⁻¹x lie in [−π/2, π/2]. cos⁻¹x, cot⁻¹x, sec⁻¹x lie in [0, π].' },
        { title: 'Negative Input Rules', detail: 'Odd family: sin⁻¹(−x) = −sin⁻¹x. π-complement family: cos⁻¹(−x) = π − cos⁻¹x.' }
      ],
      formulas: [
        { expr: 'sin⁻¹x ∈ [−π/2, π/2] ,  cos⁻¹x ∈ [0, π]', label: 'Principal Value Branches' },
        { expr: 'sin⁻¹x + cos⁻¹x = π/2 ,  tan⁻¹x + cot⁻¹x = π/2', label: 'Complementary Identities' }
      ],
      traps: [
        'NEVER write sin⁻¹(sin(2π/3)) = 2π/3! Reduce into [−π/2, π/2] → π − 2π/3 = π/3.'
      ],
      flashcards: [
        { q: 'Principal value of cos⁻¹(−1/2)?', a: 'π − cos⁻¹(1/2) = π − π/3 = 2π/3.' },
        { q: 'Value of sin⁻¹(sin(3π/5))?', a: 'π − 3π/5 = 2π/5.' }
      ],
      quiz: [
        { q: 'The principal value of tan⁻¹(−√3) is:', opts: ['π/3', '−π/3', '2π/3', '−2π/3'], ans: 1, diff: 'Board', exp: 'tan⁻¹ range is (−π/2, π/2), so tan⁻¹(−√3) = −π/3.' },
        { q: 'cos⁻¹(cos(7π/6)) equals:', opts: ['7π/6', '5π/6', 'π/6', '−π/6'], ans: 1, diff: 'Standard', exp: 'cos(7π/6) = cos(2π − 7π/6) = cos(5π/6), and 5π/6 ∈ [0, π].' }
      ]
    },
    {
      id: 'ch3', num: 3, title: 'Matrices', unit: 'Algebra', weightage: 'High (~5m)',
      summary: 'Matrix operations, transpose, symmetric & skew-symmetric decomposition, and inverse via elementary properties.',
      concepts: [
        { title: 'Matrix Multiplication', detail: 'AB exists only if cols(A) = rows(B). AB ≠ BA in general. (AB)ᵀ = BᵀAᵀ (reversal law!).' },
        { title: 'Symmetric & Skew-Symmetric', detail: 'A = Aᵀ (symmetric), A = −Aᵀ (skew-symmetric; diagonal entries MUST be zero!). Every square matrix = ½(A+Aᵀ) + ½(A−Aᵀ).' }
      ],
      formulas: [
        { expr: '(AB)ᵀ = BᵀAᵀ ,  (AB)⁻¹ = B⁻¹A⁻¹', label: 'Reversal Laws' },
        { expr: 'A = ½(A + Aᵀ) + ½(A − Aᵀ)', label: 'Symmetric + Skew-Symmetric Split' }
      ],
      traps: [
        'Diagonal elements of ANY skew-symmetric matrix must be zero (a_ii = −a_ii ⇒ a_ii = 0).'
      ],
      flashcards: [
        { q: 'What are the diagonal entries of a skew-symmetric matrix?', a: 'All zero.' },
        { q: 'If A is 2×3 and B is 3×4, what is the order of (AB)ᵀ?', a: 'AB is 2×4, so (AB)ᵀ is 4×2.' }
      ],
      quiz: [
        { q: 'If A is a skew-symmetric matrix of order 3, then |A| is always:', opts: ['1', '−1', '0', '3'], ans: 2, diff: 'Board', exp: 'For odd-order skew-symmetric matrices, |A| = |−Aᵀ| = (−1)³|A| = −|A| ⇒ |A| = 0.' },
        { q: 'If A is 3×4 and B is such that AᵀB and BAᵀ are both defined, order of B is:', opts: ['3×4', '4×3', '3×3', '4×4'], ans: 0, diff: 'Standard', exp: 'Aᵀ is 4×3, so B must have 3 rows and 4 columns (3×4).' }
      ]
    },
    {
      id: 'ch4', num: 4, title: 'Determinants', unit: 'Algebra', weightage: 'High (~5m)',
      summary: 'Determinant properties, area of triangles, minors/cofactors, adjoint properties, inverse A⁻¹ = adj(A)/|A|, and matrix method for linear systems.',
      concepts: [
        { title: 'Scaling Property', detail: 'For an n×n matrix A, |kA| = kⁿ|A| (not k|A|!).' },
        { title: 'Adjoint & Inverse', detail: 'A(adj A) = |A|I. |adj A| = |A|ⁿ⁻¹. A⁻¹ exists iff |A| ≠ 0 (non-singular).' },
        { title: 'Solving AX = B', detail: 'Unique solution X = A⁻¹B when |A| ≠ 0. If |A| = 0: check (adj A)B (= 0 → infinite/consistent; ≠ 0 → inconsistent).' }
      ],
      formulas: [
        { expr: '|kA| = kⁿ|A| ,  |adj A| = |A|ⁿ⁻¹', label: 'Order-n Determinant Laws' },
        { expr: 'A⁻¹ = (1 / |A|) adj(A)', label: 'Inverse Matrix Formula' }
      ],
      traps: [
        'For a 3×3 matrix with |A| = 2, |3A| = 3³ × 2 = 54 (NOT 6!).'
      ],
      flashcards: [
        { q: 'For a 3×3 matrix A with |A| = 5, what is |adj A|?', a: '|A|^(3−1) = 5² = 25.' },
        { q: 'What is |2A| for a 3×3 matrix if |A| = 4?', a: '2³ × 4 = 32.' }
      ],
      quiz: [
        { q: 'If A is a 3×3 matrix with |A| = 3, then |2A| equals:', opts: ['6', '12', '24', '27'], ans: 2, diff: 'Board', exp: '|2A| = 2³|A| = 8 × 3 = 24.' },
        { q: 'For a square matrix A of order 3, if |adj A| = 16, then |A| can be:', opts: ['±4', '±8', '16', '2'], ans: 0, diff: 'Standard', exp: '|adj A| = |A|² = 16 ⇒ |A| = ±4.' }
      ]
    },
    {
      id: 'ch5', num: 5, title: 'Continuity and Differentiability', unit: 'Calculus', weightage: 'Very High (~8m)', labId: 'math-deriv',
      summary: 'Continuity checks, differentiability, chain rule, implicit, logarithmic, and parametric differentiation, and second-order derivatives.',
      concepts: [
        { title: 'Continuity vs Differentiability', detail: 'Continuity: LHL = RHL = f(a). Differentiability: LHD = RHD. Every differentiable function is continuous, but |x| is continuous yet NOT differentiable at 0.' },
        { title: 'Logarithmic Differentiation', detail: 'Use ln on both sides whenever variable appears in BOTH base and exponent (e.g. xˣ, (sin x)ˣ).' },
        { title: 'Parametric Second Derivative', detail: 'dy/dx = (dy/dt)/(dx/dt). For d²y/dx², differentiate dy/dx with respect to t AND divide by dx/dt!' }
      ],
      formulas: [
        { expr: 'd/dx(xˣ) = xˣ(1 + ln x)', label: 'Classic Logarithmic Derivative' },
        { expr: 'd²y/dx² = [d/dt(dy/dx)] / (dx/dt)', label: 'Parametric Second Derivative' }
      ],
      traps: [
        'Forgetting to divide by dx/dt when computing parametric d²y/dx² is the #1 Class 12 calculus mistake!'
      ],
      flashcards: [
        { q: 'Give a function that is continuous at x=0 but NOT differentiable at x=0.', a: 'f(x) = |x| (sharp corner at x=0).' },
        { q: 'Derivative of e^(log x) for x > 0?', a: 'e^(log x) = x, so derivative is 1!' }
      ],
      quiz: [
        { q: 'The derivative of f(x) = xˣ (x > 0) is:', opts: ['x·x^(x−1)', 'xˣ(1 + ln x)', 'xˣ ln x', 'x^(x+1)'], ans: 1, diff: 'Board', exp: 'ln y = x ln x ⇒ y′/y = 1 + ln x ⇒ y′ = xˣ(1 + ln x).' },
        { q: 'Where is f(x) = |x − 2| NOT differentiable?', opts: ['x = 0', 'x = 2', 'x = −2', 'Everywhere'], ans: 1, diff: 'Board', exp: 'LHD = −1 and RHD = +1 at x = 2.' }
      ]
    },
    {
      id: 'ch6', num: 6, title: 'Application of Derivatives', unit: 'Calculus', weightage: 'Very High (~8m)', labId: 'math-deriv',
      summary: 'Rates of change, increasing/decreasing intervals, critical points, first & second derivative tests, and word-problem maxima/minima optimisation.',
      concepts: [
        { title: 'Increasing & Decreasing', detail: 'f′(x) > 0 ⇒ strictly increasing. f′(x) < 0 ⇒ strictly decreasing. Use sign chart of f′(x) around critical points.' },
        { title: 'Second Derivative Test', detail: 'At f′(c) = 0: f″(c) < 0 ⇒ local MAX; f″(c) > 0 ⇒ local MIN; f″(c) = 0 ⇒ inconclusive (use first derivative test).' },
        { title: 'Absolute Extrema on [a, b]', detail: 'Compare f(x) at all critical points AND BOTH endpoints a and b!' }
      ],
      formulas: [
        { expr: 'f′(c) = 0 ,  f″(c) < 0 ⇒ Local Max', label: 'Second Derivative Test' },
        { expr: 'dV/dt = 4πr² (dr/dt)', label: 'Example Related Rate (Sphere)' }
      ],
      traps: [
        'Don’t confuse local maxima/minima with absolute maxima/minima on a closed interval [a, b] — always test endpoints!'
      ],
      flashcards: [
        { q: 'If f′(c) = 0 and f″(c) = −5, is x = c a local max or min?', a: 'Local maximum (concave down).' },
        { q: 'What is the maximum value of sin x + cos x?', a: '√2 (at x = π/4).' }
      ],
      quiz: [
        { q: 'Function f(x) = x³ − 3x has a local minimum at:', opts: ['x = −1', 'x = 0', 'x = 1', 'x = 3'], ans: 2, diff: 'Board', exp: 'f′(x) = 3x²−3 = 0 ⇒ x = ±1. f″(x) = 6x ⇒ f″(1) = +6 > 0 (min).' },
        { q: 'The interval where f(x) = x² − 4x + 3 is strictly increasing is:', opts: ['(−∞, 2)', '(2, ∞)', '(1, 3)', '(−∞, ∞)'], ans: 1, diff: 'Board', exp: 'f′(x) = 2x − 4 > 0 ⇒ x > 2.' }
      ]
    },
    {
      id: 'ch7', num: 7, title: 'Integrals', unit: 'Calculus', weightage: 'Very High (~10m)', labId: 'math-integral',
      summary: 'Substitution, partial fractions, integration by parts (ILATE), special standard forms, King’s property, and definite integral symmetry.',
      concepts: [
        { title: 'Integration by Parts (ILATE)', detail: '∫ u dv = u v − ∫ v du. Pick u in order: Inverse trig, Log, Algebraic, Trig, Exponential.' },
        { title: 'King’s Property (Definite)', detail: '∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx. Solves trigonometric definite integrals in 3 lines!' },
        { title: 'Even & Odd Functions', detail: 'On symmetric [−a, a]: odd f(−x)=−f(x) gives 0! Even f(−x)=f(x) gives 2∫_0^a f(x)dx.' }
      ],
      formulas: [
        { expr: '∫ eˣ[f(x) + f′(x)] dx = eˣ f(x) + C', label: 'High-Yield Board Shortcut' },
        { expr: '∫_a^b f(x)dx = ∫_a^b f(a+b−x)dx', label: 'King’s Property' },
        { expr: '∫_−a^a (odd) dx = 0', label: 'Symmetric Interval Rule' }
      ],
      traps: [
        'Always check if an integral on [−a, a] is odd BEFORE doing long substitution!'
      ],
      flashcards: [
        { q: 'Value of ∫_0^(π/2) sin²x dx (using King’s property)?', a: 'π / 4.' },
        { q: 'What does ILATE stand for?', a: 'Inverse trig, Logarithmic, Algebraic, Trigonometric, Exponential.' }
      ],
      quiz: [
        { q: 'Evaluate ∫_−π/2^(π/2) sin⁷x dx:', opts: ['2', '1', '0', 'π/2'], ans: 2, diff: 'Board', exp: 'sin⁷x is an odd function on symmetric interval [−π/2, π/2], so integral = 0.' },
        { q: '∫ eˣ(sin x + cos x) dx equals:', opts: ['eˣ cos x + C', 'eˣ sin x + C', '−eˣ cos x + C', 'eˣ tan x + C'], ans: 1, diff: 'Board', exp: 'Matches ∫ eˣ[f(x)+f′(x)]dx with f(x) = sin x.' }
      ]
    },
    {
      id: 'ch8', num: 8, title: 'Application of Integrals', unit: 'Calculus', weightage: 'Medium (~5m)',
      summary: 'Finding enclosed area under simple curves — lines, circles, parabolas, and ellipses — using vertical or horizontal strips.',
      concepts: [
        { title: 'Area Formula', detail: 'Vertical strip: ∫_a^b |y| dx. Horizontal strip: ∫_c^d |x| dy. Always take absolute value for regions below the x-axis.' },
        { title: 'Ellipse & Circle Shortcut', detail: 'Circle x²+y² = r² has area πr². Ellipse x²/a² + y²/b² = 1 has area πab (use to verify your integration!).' }
      ],
      formulas: [
        { expr: 'A_ellipse = π a b ,  A_circle = π r²', label: 'Sanity-Check Area Formulas' },
        { expr: 'A = ∫_a^b |f(x)| dx', label: 'Unsigned Geometric Area' }
      ],
      traps: [
        'Forgetting to multiply a single-quadrant area by 4 for symmetric circles/ellipses!'
      ],
      flashcards: [
        { q: 'Area enclosed by ellipse x²/9 + y²/4 = 1?', a: 'π × 3 × 2 = 6π sq. units.' }
      ],
      quiz: [
        { q: 'Area enclosed by the circle x² + y² = 16 in the FIRST quadrant is:', opts: ['16π', '8π', '4π', '2π'], ans: 2, diff: 'Board', exp: 'Total area = π(4²) = 16π; first quadrant is ¼ × 16π = 4π.' }
      ]
    },
    {
      id: 'ch9', num: 9, title: 'Differential Equations', unit: 'Calculus', weightage: 'High (~6m)',
      summary: 'Order & degree, variable separable, homogeneous equations (y = vx), and linear differential equations using Integrating Factor (IF).',
      concepts: [
        { title: 'Order vs Degree', detail: 'Order = highest derivative present. Degree = power of highest derivative AFTER clearing radicals/fractions in derivatives (polynomial form).' },
        { title: 'Linear Differential Equation', detail: 'dy/dx + Py = Q ⇒ IF = e^(∫P dx). Solution: y · IF = ∫(Q · IF) dx + C.' },
        { title: 'Homogeneous Equations', detail: 'dy/dx = f(y/x) → substitute y = vx, dy/dx = v + x dv/dx, then separate variables.' }
      ],
      formulas: [
        { expr: 'IF = e^(∫ P dx) ,  y·IF = ∫ Q·IF dx + C', label: 'First-Order Linear DE' }
      ],
      traps: [
        'If sin(dy/dx) or e^(y′) appears, the degree is NOT defined!'
      ],
      flashcards: [
        { q: 'Degree of d²y/dx² + sin(dy/dx) = 0?', a: 'Not defined (not a polynomial in derivatives).' },
        { q: 'Integrating Factor of dy/dx + (2/x)y = x?', a: 'e^(∫ 2/x dx) = e^(2 ln x) = x².' }
      ],
      quiz: [
        { q: 'The Integrating Factor of dy/dx + y tan x = sec x is:', opts: ['cos x', 'sec x', 'tan x', 'e^(tan x)'], ans: 1, diff: 'Board', exp: 'IF = e^(∫ tan x dx) = e^(ln sec x) = sec x.' },
        { q: 'Sum of order and degree of (d²y/dx²)³ + dy/dx = 0 is:', opts: ['3', '4', '5', '6'], ans: 2, diff: 'Board', exp: 'Order = 2, degree = 3 ⇒ sum = 5.' }
      ]
    },
    {
      id: 'ch10', num: 10, title: 'Vector Algebra', unit: 'Vectors & 3D', weightage: 'High (~6m)',
      summary: 'Unit vectors, direction cosines, scalar (dot) product, projection, vector (cross) product, and area of triangle/parallelogram.',
      concepts: [
        { title: 'Dot Product & Projection', detail: 'a·b = |a||b|cosθ. Orthogonal iff a·b = 0. Projection of a onto b = (a·b)/|b|.' },
        { title: 'Cross Product & Area', detail: 'a×b = |a||b|sinθ n̂ (perpendicular to both). Parallelogram area = |a×b|; triangle area = ½|a×b|.' }
      ],
      formulas: [
        { expr: 'proj_b(a) = (a · b) / |b|', label: 'Scalar Projection' },
        { expr: 'l² + m² + n² = 1', label: 'Direction Cosines Identity' },
        { expr: 'Area_△ = ½ |a × b|', label: 'Triangle Area via Cross Product' }
      ],
      traps: [
        'For projection of a ON b, always divide by |b| (the vector projected ONTO).'
      ],
      flashcards: [
        { q: 'Condition for two non-zero vectors a and b to be perpendicular?', a: 'a · b = 0.' },
        { q: 'What is î · (ĵ × k̂)?', a: '1 (î · î = 1).' }
      ],
      quiz: [
        { q: 'If |a| = 3, |b| = 4, and a·b = 6, the angle between a and b is:', opts: ['30°', '45°', '60°', '90°'], ans: 2, diff: 'Board', exp: 'cosθ = 6/(3×4) = 1/2 ⇒ θ = 60°.' },
        { q: 'Value of î×ĵ + ĵ×k̂ + k̂×î is:', opts: ['0', 'î + ĵ + k̂', '3', '−(î+ĵ+k̂)'], ans: 1, diff: 'Board', exp: 'Cyclic cross products yield k̂ + î + ĵ.' }
      ]
    },
    {
      id: 'ch11', num: 11, title: 'Three Dimensional Geometry', unit: 'Vectors & 3D', weightage: 'Very High (~8m)',
      summary: 'Direction cosines/ratios, vector & Cartesian equations of lines in 3D, angle between lines, and shortest distance between skew lines.',
      concepts: [
        { title: 'Line Equations', detail: 'Vector: r = a + λb. Cartesian: (x−x₁)/a = (y−y₁)/b = (z−z₁)/c.' },
        { title: 'Skew Lines Shortest Distance', detail: 'Lines neither parallel nor intersecting: d = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|. Intersect iff d = 0.' },
        { title: 'Parallel Lines Distance', detail: 'd = |(a₂−a₁) × b| / |b|.' }
      ],
      formulas: [
        { expr: 'd_skew = |(a₂−a₁)·(b₁×b₂)| / |b₁×b₂|', label: 'Shortest Distance Between Skew Lines' },
        { expr: 'cosθ = |b₁·b₂| / (|b₁||b₂|)', label: 'Acute Angle Between Two Lines' }
      ],
      traps: [
        'Always rewrite Cartesian line equations with +1 coefficients on x, y, z before reading direction ratios!'
      ],
      flashcards: [
        { q: 'Direction ratios of a line perpendicular to both x- and y-axes?', a: '0, 0, 1 (parallel to z-axis).' },
        { q: 'When do two skew-formula lines intersect?', a: 'When (a₂ − a₁) · (b₁ × b₂) = 0.' }
      ],
      quiz: [
        { q: 'If a line makes equal angles with all three coordinate axes, each direction cosine is:', opts: ['±1/3', '±1/√3', '±1/√2', '±1'], ans: 1, diff: 'Board', exp: '3l² = 1 ⇒ l = m = n = ±1/√3.' }
      ]
    },
    {
      id: 'ch12', num: 12, title: 'Linear Programming', unit: 'Linear Programming', weightage: 'Medium (~5m)',
      summary: 'Formulating constraints, plotting feasible regions, Corner Point Method for bounded and unbounded regions, and identifying multiple optimal solutions.',
      concepts: [
        { title: 'Corner Point Method', detail: 'Optimal value of Z = ax + by occurs at a vertex (corner point) of the feasible region (if bounded).' },
        { title: 'Unbounded Feasibility Check', detail: 'After finding candidate M, plot ax+by > M (for max). If open half-plane shares NO points with feasible region, M IS the max!' }
      ],
      formulas: [
        { expr: 'Z = ax + by  (evaluate at corner points)', label: 'Objective Function Optimisation' }
      ],
      traps: [
        'For unbounded regions, never skip the open half-plane check — a max/min may not exist at all!'
      ],
      flashcards: [
        { q: 'Where does the optimum occur if two adjacent corner points give the same max value M?', a: 'At every point along the line segment joining those two corner points.' }
      ],
      quiz: [
        { q: 'Corner points of a bounded feasible region are (0,0), (4,0), (2,3), (0,4). Max of Z = 3x + 2y is:', opts: ['8', '10', '12', '14'], ans: 2, diff: 'Board', exp: 'At (0,0)→0, (4,0)→12, (2,3)→12, (0,4)→8. Max Z = 12 (everywhere on line from (4,0) to (2,3)).' }
      ]
    },
    {
      id: 'ch13', num: 13, title: 'Probability', unit: 'Probability', weightage: 'Very High (~8m)', labId: 'math-prob',
      summary: 'Conditional probability, multiplication theorem, independent events, Law of Total Probability, Bayes’ Theorem, and random variable mean/distribution.',
      concepts: [
        { title: 'Conditional & Independent', detail: 'P(A|B) = P(A∩B)/P(B). Events are independent iff P(A∩B) = P(A)·P(B) (NOT mutually exclusive!).' },
        { title: 'Bayes’ Theorem', detail: 'Flips the condition: P(E_i|A) = P(E_i)P(A|E_i) / Σ P(E_j)P(A|E_j). Draw a quick probability tree first!' },
        { title: 'Random Variable Mean', detail: 'E(X) = Σ x_i p_i, Variance = Σ x_i² p_i − [E(X)]².' }
      ],
      formulas: [
        { expr: 'P(A|B) = P(A∩B) / P(B)', label: 'Conditional Probability' },
        { expr: 'P(E_i|A) = P(E_i)P(A|E_i) / ΣP(E_j)P(A|E_j)', label: 'Bayes’ Theorem' }
      ],
      traps: [
        'Mutually exclusive (disjoint) non-empty events are NEVER independent (if A happens, P(B|A)=0 ≠ P(B))!'
      ],
      flashcards: [
        { q: 'Condition for two events A and B to be independent?', a: 'P(A ∩ B) = P(A) · P(B).' },
        { q: 'Sum of all probabilities in a discrete probability distribution?', a: 'Always exactly 1.' }
      ],
      quiz: [
        { q: 'If P(A) = 0.4, P(B) = 0.5 and A, B are independent, then P(A ∪ B) is:', opts: ['0.9', '0.7', '0.2', '0.6'], ans: 1, diff: 'Board', exp: 'P(A∩B) = 0.4×0.5 = 0.2 ⇒ P(A∪B) = 0.4 + 0.5 − 0.2 = 0.7.' },
        { q: 'Two dice are rolled. Probability sum is 8 given the first die shows 5 is:', opts: ['5/36', '1/6', '1/3', '1/5'], ans: 1, diff: 'Standard', exp: 'Only 1 outcome (5,3) out of 6 outcomes starting with 5 ⇒ 1/6.' }
      ]
    }
  ]
};
