/** Content of the About page. The app renders it, and the build also publishes it as plain text for agents. */

export const projects = [
  {
    title: 'Bare-Metal Systems',
    description: `Built a bare-metal OS for Raspberry Pi from scratch, with a bootloader, memory management, interrupts, drivers, filesystems, and a shell.
    Built a secure-boot lab for the Pi Zero W: reverse-engineered VideoCore ROM checks, provisioned an owner-controlled OTP key, and patched firmware to enforce bootloader authentication.
    Built an ARM heap checker using MMU faults, watchpoints, and shadow memory to detect out-of-bounds accesses, use-after-free, and uninitialized reads.`,
    tags: ['c', 'rust', 'arm-assembly'],
    links: [
      { label: 'Secure-boot lab', url: 'https://github.com/dddrrreee/cs340lx-26aut/tree/main/labs/11-secure-boot' },
    ],
  },
  {
    title: 'Isomorph',
    description: `Offline document authentication. Built a browser verifier that authenticates printed documents from photos and scans using signed commitments in page footers, without uploading documents.
    Built issuer and key-registry services with Ed25519 signing, key rotation, and revocation.`,
    tags: ['python', 'typescript'],
    links: [] as Array<{ label: string; url: string }>,
  },
  {
    title: 'evolve(browser)',
    description: `Built a Chrome extension and simple fork of Chromium empowering anybody to create cool extensions in order to modify any website to fit their workflow. 
    All of this is done in one prompt using an agentic system with context fed directly from the browser.
    First place winner of the Y Combinator challenge at TreeHacks 2026.`,
    tags: [
      'chrome-extensions-api',
      'typescript',
      'python',
      'openai'
    ],
    links: [
      { label: 'Devpost', url: 'https://devpost.com/software/evolve-browser' },
      { label: 'GitHub Repo', url: 'https://github.com/adeng27/evolve-browser/' },
    ],
  },
  {
    title: 'Phantom Dependencies: Ghost Busting',
    description:
      `Conducted a large scale study of 'phantom' dependencies in npm and PyPI and evaluated how these
packages are exposed to a version downgrade attack that we introduced. The analysis covered >12,000 packages and uncovered that >23% of the top 1000 downloaded packages in
npm may be vulnerable.`,
    tags: ['software-supply-chain', 
      'dependency-analysis',
      'python',
      'js'
    ],
    links: [{label: "GitHub Repo", url: "https://github.com/antoniocye/cs356"}],
  },
  {
    title: 'Snails Image Classification Project',
    description:
      `Built an end-to-end pipeline to classify snail images, including dataset prep, model training, evaluation, and a web application prototype for real-time inference.
      This would allow dam-builders to quickly recognize potentially disease-carrying snails (based on species) during early prospection without needing a human expert on site. `,
    tags: ['image-classification', 'disease-ecology', 'python', 'js'],
    links: [{label: "Poster", url: "https://github.com/antoniocye/de-leo-snails/blob/main/Poster.pdf"}, {label: "Demo", url: "https://snailsproject2024.web.app"}, {label: "GitHub Repo", url: "https://github.com/antoniocye/de-leo-snails"}],
  },
]

export const workExperiences: Array<{
  role: string
  org: string
  orgUrl?: string
  period: string
  highlights: string[]
  links?: Array<{ label: string; url: string }>
}> = [
  {
    role: "Cryptography Research Intern",
    org: "zkSecurity",
    orgUrl: "https://www.zksecurity.xyz",
    period: "June 2026 - Sept. 2026",
    links: [
      {label: "Audit report", url: "https://reports.zksecurity.xyz/reports/epfl-eid/"}
    ],
    highlights: [
      "Found high-severity flaws in EPFL/SICPA's zero-knowledge credential software; wrote exploit proofs of concept and co-authored the audit report.",
      "Built four Circom credential circuits; cut constraints by 48% for single-claim and 17% for residency proofs.",
      "Built a Python framework to benchmark proof generation and verification across zero-knowledge backends; wrote differential tests for private-data leaks in protocol messages.",
      "Enabled private credential verification in a Java/Spring service and Kotlin/Android wallet."
    ]
  },
  {
    role: "Research Contributor, Prof. Dan Boneh @ Stanford",
    org: "Stanford Applied Cryptography Group",
    orgUrl: "https://crypto.stanford.edu/",
    links: [
      {label: "Paper", url: "https://arxiv.org/abs/2604.09724"},
      {label: "Work Ackowledged", url: "https://eprint.iacr.org/2026/680"}
    ],
    period: "Jan. 2026 - Present",
    highlights: [
      "Expanded a proof sketch on error-correcting codes into a sole-author preprint, advised by Dan Boneh.",
      "Worked on a detailed proof showing that the Proximity Gaps Conjecture fails near capacity for certain Reed-Solomon codes over prime fields."
    ]
  },
  {
    role: "Section Leader",
    org: "Stanford CS Department",
    orgUrl: "https://cs.stanford.edu/",
    period: "Sept. 2024 - Present",
    highlights: ["Course assistant for CS 106A and 106B classes at Stanford",
      "Teaching C++ and Python sections to a dozen students, helping students debug during office hours, and grading assignments and exams."]
  },
  {
    role: "Founder & Technical Lead",
    org: "Communauté Mathématique (CMath)",
    orgUrl: "https://cmathburkina.org/",
    period: "Aug. 2020 - Present",
    links: [
      {label: "VSO", url: "https://vso.cmathburkina.org/"}
    ],
    highlights: [
      "Founded CMath, whose competition and training tools serve nearly 7,000 students annually.",
      "Built and deployed VSO for olympiad training, with student submissions, staff scoring, and rankings.",
      "Operated the PostgreSQL backend for a national olympiad with 2,000+ competitors and peaks above 422K database requests/hour; debugged production issues and shipped live hotfixes.",
      "Taught classes in number theory from a cryptography perspective to selected students.",
      "Led the national team of Burkina to: Silver/Bronze medals in PAMO 2025 and a Bronze medal in PAMO 2024.",
      "Served as a deputy leader for the team to IMO 2023 in Japan."
    ]
  },
  {
    role: "Junior Counselor & Instructor",
    org: "Canada/USA Mathcamp",
    orgUrl: "https://www.mathcamp.org/",
    period: "June 2025 - Aug. 2025",
    highlights: ["Taught a class on the Groth16 zero-knowledge proof system to mathematically gifted high school students.",
      "Served as a residential advisor, helped run day-to-day camp operations, and led activities and field trips."]
  }
]

export const awards: Array<{
  title: string
  year: string
  details?: string
}> = [
  {
    title: 'TreeHacks Winner',
    year: '2026',
    details: 'Y Combinator challenge winner.',
  },
  {
    title: 'Rise Fellow',
    year: '2023',
    details: 'Full-ride scholarship.',
  },
  {
    title: 'Atlas Fellow',
    year: '2022',
    details: '$50k scholarship.',
  },
  {
    title: 'Canada/USA Mathcamp',
    details: 'Coolest people ever.',
    year: '2020, 2021',
  },
  {
    title: 'Summer Science Program',
    details: 'Alumnus of the Astrophysics program @ UNC.',
    year: '2022',
  },
]

export const classes = {
  cs: [
    { code: 'CS 350S', name: 'Privacy-Preserving Systems', term: 'Fall 2026'},
    { code: 'CS 340LX', name: 'Advanced Operating Systems Laboratory', term: 'Fall 2026'},
    { code: 'CS 144', name: 'Introduction to Computer Networking', term: 'Fall 2026'},
    { code: 'CS 259Q', name: 'Quantum Computing', term: 'Spring 2026'},
    { code: 'CS 355', name: 'Advanced Topics in Cryptography', term: 'Spring 2026'},
    { code: 'CS 240LX', name: 'Advanced Systems Laboratory, Accelerated', term: 'Spring 2026'},
    { code: 'CS 140E', name: 'Operating systems design and implementation', term: 'Winter 2026'},
    { code: 'CS 356', name: 'Topics in Computer and Network Security', term: 'Fall 2025' },
    { code: 'CS 251', name: 'Cryptocurrencies and blockchain technologies', term: 'Fall 2025' },
    { code: 'CS 258', name: 'Quantum Cryptography', term: 'Fall 2025' },
    { code: 'CS 155', name: 'Computer and Network Security', term: 'Spring 2025' },
    { code: 'CS 355', name: 'Zero-Knowledge Proofs', term: 'Spring 2025' },
    { code: 'CS 255', name: 'Introduction to Cryptography', term: 'Winter 2025' },
    { code: 'CS 229', name: 'Machine Learning', term: 'Winter 2025' },
    { code: 'CS 161', name: 'Design and Analysis of Algorithms', term: 'Fall 2024' },
    { code: 'CS 107E', name: 'Computer Systems from the Ground Up', term: 'Winter 2024' },
    { code: 'CS 103', name: 'Mathematical Foundations of Computing', term: 'Winter 2024' },
    { code: 'CS 106B', name: 'Programming Abstractions', term: 'Fall 2023' },
  ],
  math: [
    { code: 'MATH 210A', name: 'Modern Algebra I', term: 'Fall 2026' },
    { code: 'MATH 197A', name: 'Senior Honors Thesis', term: 'Fall 2026' },
    { code: 'MATH 122', name: 'Modules and Group Representations', term: 'Spring 2026' },
    { code: 'MATH 121', name: 'Galois Theory', term: 'Winter 2026' },
    { code: 'MATH 62DM', name: 'Modern Mathematics', term: 'Winter 2026' },
    { code: 'MATH 120', name: 'Groups and Rings', term: 'Fall 2025' },
    { code: 'MATH 116', name: 'Complex Analysis', term: 'Fall 2025' },
    { code: 'MATH 151', name: 'Introduction to Probability Theory', term: 'Winter 2025' },
    { code: 'MATH 172', name: 'Lebesgue Integration and Fourier Analysis', term: 'Fall 2024' },
    { code: 'MATH 171', name: 'Fundamental Concepts of Analysis', term: 'Spring 2024' },
    { code: 'MATH 53', name: 'Differential Equations, and Fourier Methods', term: 'Spring 2024' },
    { code: 'MSE 111X', name: 'Introduction to Optimization (Accelerated)', term: 'Spring 2024' },
    { code: 'MATH 113', name: 'Linear Algebra and Matrix Theory', term: 'Winter 2024' },
    { code: 'MATH 51', name: 'Linear Algebra and Multivariable Calculus', term: 'Fall 2023' },
  ],
}

export const education: Array<{
  school: string
  degree: string
  period: string
  detail?: string
  focus?: string[]
}> = [
  {
    school: 'Stanford University',
    degree: 'B.S. in Mathematics',
    period: '2023-2027',
    focus: ['Honors'],
  },
  {
    school: 'Stanford University',
    degree: 'M.S. in Computer Science',
    period: '2026-2027',
    focus: ['Computer and Network Security'],
  },
]


/** Shown at the top of View mode — edit freely. Use `\n` or a multi-line template literal for line breaks. */
export const viewIntro = {
  headline: 'Yo!',
  lede: `I am a junior at Stanford interested in modern cryptography (protocol cryptography like zero-knowledge proofs as well as post-quantum cryptography), secure systems, AI Safety, and open source AI.

Take a look at some of my writing on the blog!`,
} as const

