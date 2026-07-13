import { Topic, ExperienceItem, StatItem } from './types';

export const statsData: StatItem[] = [
  {
    value: '8+',
    label: 'Years teaching',
    description: 'Deep pedagogical expertise helping students build analytical confidence.'
  },
  {
    value: '2,000+',
    label: 'Students taught',
    description: 'Mentored diverse minds, transforming average learners into high performers.'
  },
  {
    value: '500+',
    label: 'Doubt sessions',
    description: 'Daily personalized query solving where no question is left unanswered.'
  },
  {
    value: '94%',
    label: 'Score improvement',
    description: 'Consistently proven batch records in Board exams and competitive preps.'
  }
];

export const topicsData: Topic[] = [
  // Class 11 Topics
  {
    id: 'c11-sets-relations-functions',
    title: 'Sets, Relations & Functions',
    classLevel: 'Class 11',
    description: 'Fundamental concepts of set theory, subset relations, power sets, Cartesian products, relation equivalence, and injection/surjection mappings.',
    subTopics: ['Types of Sets & Representations', 'Venn Diagrams & Set Operations', 'Equivalence Relations', 'Domain & Range of Functions'],
    iconName: 'Layers',
    difficulty: 'Easy'
  },
  {
    id: 'c11-trig-functions',
    title: 'Trigonometric Functions',
    classLevel: 'Class 11',
    description: 'An in-depth exploration of circular functions, sum-to-product identities, general solutions, and plotting complex trigonometric waves.',
    subTopics: ['Signs of Circular Functions', 'Compound Angle Identities', 'Trigonometric Equations', 'Properties of Triangles'],
    iconName: 'RotateCw',
    difficulty: 'Hard'
  },
  {
    id: 'c11-complex-numbers',
    title: 'Complex Numbers and Quadratic Equations',
    classLevel: 'Class 11',
    description: 'Introduction to imaginary numbers, algebraic properties, Argand planes, polar coordinate representations, and quadratic equations with complex roots.',
    subTopics: ['Imaginary Unit & Powers of i', 'Conjugate, Modulus & Argument', 'Polar Form Representation', 'Roots of Quadratic Equations'],
    iconName: 'Binary',
    difficulty: 'Medium'
  },
  {
    id: 'c11-linear-inequalities',
    title: 'Linear Inequalities',
    classLevel: 'Class 11',
    description: 'Algebraic solutions of linear inequalities in one and two variables, and graphical representation on the coordinate Cartesian plane.',
    subTopics: ['Solutions in One Variable', 'Graphical Representation', 'System of Linear Inequalities', 'Practical Word Problems'],
    iconName: 'Split',
    difficulty: 'Easy'
  },
  {
    id: 'c11-permutations-combinations',
    title: 'Permutations and Combinations',
    classLevel: 'Class 11',
    description: 'The science of arrangement and selection. Master fundamental counting rules, factorial notation, nPr/nCr formulas, and circular layouts.',
    subTopics: ['Fundamental Principle of Counting', 'Factorial Notations', 'Permutations & Circular Perms', 'Combinations & Group Formations'],
    iconName: 'Grid',
    difficulty: 'Hard'
  },
  {
    id: 'c11-binomial-theorem',
    title: 'Binomial Theorem',
    classLevel: 'Class 11',
    description: 'Expansion of binomial statements for positive integral indices, finding general terms, middle terms, and applying algebraic coefficients.',
    subTopics: ['Binomial Expansion Statement', 'Pascal’s Triangle Rules', 'General and Middle Terms', 'Properties of Coefficients'],
    iconName: 'Network',
    difficulty: 'Medium'
  },
  {
    id: 'c11-sequences-series',
    title: 'Sequences and Series',
    classLevel: 'Class 11',
    description: 'Arithmetic Progression (AP), Geometric Progression (GP), infinite series, calculating various mathematical means, and special series formulas.',
    subTopics: ['AP General Term & Summation', 'GP General Term & Summation', 'Arithmetic and Geometric Means', 'Sum of Special Series (Sigma)'],
    iconName: 'Sigma',
    difficulty: 'Medium'
  },
  {
    id: 'c11-straight-lines',
    title: 'Straight Lines',
    classLevel: 'Class 11',
    description: 'Exploring slope traits, standard equation configurations (slope-intercept, intercept, normal), distance formulas, and shift of origin.',
    subTopics: ['Slope of a Line & Angle Between', 'Forms of Equation of a Line', 'Distance of Point from a Line', 'Family of Straight Lines'],
    iconName: 'Percent',
    difficulty: 'Easy'
  },
  {
    id: 'c11-conic-sections',
    title: 'Conic Sections',
    classLevel: 'Class 11',
    description: 'Geometric and algebraic analysis of curves formed by intersecting a cone: circle, parabola, ellipse, and hyperbola.',
    subTopics: ['Equations of Circles', 'Parabola Properties & Focus', 'Ellipse Directrix & Foci', 'Hyperbola Asymptotes & Eccentricity'],
    iconName: 'Compass',
    difficulty: 'Hard'
  },
  {
    id: 'c11-three-dimensional-geometry',
    title: 'Introduction to Three Dimensional Geometry',
    classLevel: 'Class 11',
    description: 'Transitioning geometry into 3D. Coordinates of a point in space, octants recognition, distance calculations, and section division.',
    subTopics: ['3D Coordinate Axes & Planes', 'Octants Recognition', 'Distance Formula in 3D Space', 'Section Formula Divisions'],
    iconName: 'Box',
    difficulty: 'Easy'
  },
  {
    id: 'c11-limits-derivatives',
    title: 'Limits and Derivatives',
    classLevel: 'Class 11',
    description: 'The absolute gateway to Calculus. Learn limit definitions, standard trigonometric limit formulas, and finding derivatives from first principles.',
    subTopics: ['Concept & Existence of Limits', 'Limits of Trigonometric Functions', 'Derivative from First Principle', 'Product & Quotient Rules'],
    iconName: 'TrendingUp',
    difficulty: 'Medium'
  },
  {
    id: 'c11-probability-statistics',
    title: 'Probability and Statistics',
    classLevel: 'Class 11',
    description: 'Computing measures of central dispersion like variance and standard deviation, random trials, sample spaces, and probability axioms.',
    subTopics: ['Mean Deviation & Range', 'Variance & Standard Deviation', 'Sample Spaces & Event Classes', 'Axiomatic Probability Rules'],
    iconName: 'BarChart3',
    difficulty: 'Medium'
  },
  // Class 12 Topics
  {
    id: 'c12-relations-functions',
    title: 'Relations and Functions',
    classLevel: 'Class 12',
    description: 'Types of relations (reflexive, symmetric, transitive, equivalence), one-one and onto functions, composite functions, and invertible operations.',
    subTopics: ['Types of Relations', 'One-One & Onto Functions', 'Composition of Functions', 'Invertible Functions'],
    iconName: 'Layers',
    difficulty: 'Medium'
  },
  {
    id: 'c12-inverse-trig',
    title: 'Inverse Trigonometric Functions',
    classLevel: 'Class 12',
    description: 'Definition, range, domain, principal value branches, and properties of inverse trigonometric functions.',
    subTopics: ['Domain & Range of Inverse Trig', 'Principal Value Branches', 'Graphs of Inverse Functions', 'Properties & Identities'],
    iconName: 'RotateCw',
    difficulty: 'Medium'
  },
  {
    id: 'c12-matrices-determinants',
    title: 'Matrices and Determinants',
    classLevel: 'Class 12',
    description: 'Concept, notation, order, equality, types, operations, properties of determinants, adjoint and inverse of a matrix, and solving linear systems.',
    subTopics: ['Matrix Operations & Transpose', 'Determinants of Order 3', 'Adjoint & Inverse Matrices', 'Solving Systems of Linear Equations'],
    iconName: 'Table2',
    difficulty: 'Medium'
  },
  {
    id: 'c12-continuity-differentiability',
    title: 'Continuity and Differentiability',
    classLevel: 'Class 12',
    description: 'Continuity and differentiability, derivative of composite functions, chain rule, implicit functions, exponential and logarithmic differentiation.',
    subTopics: ['Continuity at a Point/Interval', 'Differentiability & Chain Rule', 'Logarithmic & Parametric Differentiation', 'Second Order Derivatives'],
    iconName: 'Activity',
    difficulty: 'Hard'
  },
  {
    id: 'c12-application-derivatives',
    title: 'Application of Derivatives',
    classLevel: 'Class 12',
    description: 'Applications of derivatives: rate of change of bodies, increasing/decreasing functions, tangents and normals, maxima and minima.',
    subTopics: ['Rate of Change of Quantities', 'Increasing & Decreasing intervals', 'Tangents and Normals equations', 'Maxima and Minima (1st & 2nd Derivative test)'],
    iconName: 'TrendingUp',
    difficulty: 'Hard'
  },
  {
    id: 'c12-integrals-applications',
    title: 'Integrals and Application of Integrals',
    classLevel: 'Class 12',
    description: 'Integration as an inverse process of differentiation, integration by substitution, by parts, definite integrals and their applications in finding areas under simple curves.',
    subTopics: ['Indefinite Integrals & Substitutions', 'Definite Integrals & Properties', 'Area Under Curves & Simple Regions', 'Area Between Two Curves'],
    iconName: 'Sigma',
    difficulty: 'Hard'
  },
  {
    id: 'c12-differential-equations',
    title: 'Differential Equations',
    classLevel: 'Class 12',
    description: 'Definition, order and degree, general and particular solutions of a differential equation, separation of variables, and homogeneous and linear differential equations.',
    subTopics: ['Order and Degree of Equations', 'Variable Separable Method', 'Homogeneous Differential Equations', 'Linear Differential Equations (Integrating Factor)'],
    iconName: 'Binary',
    difficulty: 'Hard'
  },
  {
    id: 'c12-vector-algebra',
    title: 'Vector Algebra',
    classLevel: 'Class 12',
    description: 'Vectors and scalars, direction cosines and direction ratios of a vector, types of vectors, position vector of a point, algebraic operations, scalar and vector products.',
    subTopics: ['Position Vectors & Direction Cosines', 'Addition & Scalar Multiplication', 'Dot Product of Two Vectors', 'Cross Product & Scalar Triple Product'],
    iconName: 'Compass',
    difficulty: 'Medium'
  },
  {
    id: 'c12-three-dimensional-geometry',
    title: 'Three Dimensional Geometry',
    classLevel: 'Class 12',
    description: 'Direction cosines and direction ratios of a line, cartesian and vector equations of a line, coplanar and skew lines, shortest distance between lines.',
    subTopics: ['Direction Cosines & Ratios of Line', 'Vector & Cartesian Equations of Line', 'Angle Between Two Lines/Planes', 'Shortest Distance Between Two Lines'],
    iconName: 'Box',
    difficulty: 'Hard'
  },
  {
    id: 'c12-linear-programming',
    title: 'Linear Programming',
    classLevel: 'Class 12',
    description: 'Introduction, related terminology such as constraints, objective function, optimization, graphical method of solving linear programming problems.',
    subTopics: ['Mathematical Formulation of LPP', 'Feasible and Infeasible Regions', 'Bounded & Unbounded Objective Max/Min', 'Graphical Corner Point Method'],
    iconName: 'Grid',
    difficulty: 'Medium'
  },
  {
    id: 'c12-probability',
    title: 'Probability',
    classLevel: 'Class 12',
    description: 'Conditional probability, multiplication theorem on probability, independent events, total probability, Bayes’ theorem, random variable and probability distribution.',
    subTopics: ['Conditional Probability & Multi-rule', 'Bayes Theorem & Applications', 'Random Variables & Distributions', 'Mean and Variance of Random Variables'],
    iconName: 'Sparkles',
    difficulty: 'Hard'
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-1',
    yearRange: '2021 – Present',
    role: 'Senior Mathematics Educator & Founder',
    institution: 'Kishan’s Mathematics Batches (Online)',
    description: 'Established a premium online coaching environment for Class 11 & 12 students. Crafted highly interactive curriculum focusing on conceptual clarity, resulting in an average batch performance improvement of 94% with multiple students achieving perfect 100/100 scores.',
    skills: ['Live Interactive Teaching', 'Curriculum Design', 'Doubt Resolution', 'Mentoring']
  },
  {
    id: 'exp-2',
    yearRange: '2018 – 2021',
    role: 'Senior Mathematics Faculty',
    institution: 'Premier National Coaching Institute, Delhi',
    description: 'Led classrooms of 120+ students preparing for board exams and competitive engineering preps. Spearheaded the creation of standard textbooks, revision micro-sheets, and advanced mock papers.',
    skills: ['Large Batch Management', 'Study Material Creation', 'JEE Main Prep', 'Board Exam Evaluation']
  },
  {
    id: 'exp-3',
    yearRange: '2014 – 2018',
    role: 'M.Tech / Student Tutor',
    institution: 'Indian Institute of Technology (IIT) Dhanbad',
    description: 'Completed Master’s degree at a highly prestigious institution. Founded a student-led community teaching initiative in Dhanbad, tutoring underprivileged local children in high-school mathematics, which established a lifelong calling for education.',
    skills: ['IIT Dhanbad Alumni', 'Peer Tutoring', 'Foundational Mathematics', 'Community Service']
  }
];

export const testimonials = [
  {
    name: 'Aarav Mehta',
    class: 'Class 12',
    text: 'Kishan Sir’s style is completely different. He doesn’t make you memorize formulas. He shows you *why* they work. Calculus felt like a game after his sessions!'
  },
  {
    name: 'Ananya Sharma',
    class: 'Class 11 Student',
    text: 'I used to dread Permutations & Combinations, but Kishan Sir stayed online during the daily doubt hour until I solved 15 problems myself. Best teacher ever.'
  },
  {
    name: 'Rohan Deshmukh',
    class: 'Class 12',
    text: 'The small batch size made a huge difference. Sir knew exactly where I was struggling in Vectors and customized his home sheets for me.'
  }
];

export const faqData = [
  {
    question: 'How are the doubt-solving sessions organized?',
    answer: 'Doubt sessions run daily outside of the regular class hours. Students submit photos or text of their homework problems or school tasks before the session, and we solve them live, step-by-step.'
  },
  {
    question: 'What is the batch size for live classes?',
    answer: 'To ensure personalized attention, every live batch is strictly limited to 15-20 students. This allows me to track everyone’s responses, ask individual questions, and adapt the pacing.'
  },
  {
    question: 'Do you provide study materials and tests?',
    answer: 'Yes! Students receive highly targeted "Concept Worksheets" after every class and participate in fortnightly mock tests patterned after current Board and competitive exam structures.'
  },
  {
    question: 'Can I book a trial class if I am not sure?',
    answer: 'Absolutely. You can book a free 45-minute interactive trial session where we will cover a topic of your choice. This helps you experience the teaching method before committing.'
  }
];
