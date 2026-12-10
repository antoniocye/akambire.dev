import { lazy, Suspense, useCallback, useEffect, useState, type MouseEvent } from 'react'
import './App.css'

const BlogMode = lazy(() =>
  import('./blog/BlogMode').then((m) => ({ default: m.BlogMode })),
)

type ViewMode = 'view' | 'blog'

type ThemeScheme = 'dark' | 'light' | 'purple' | 'red' | 'blue' | 'green'

const projects = [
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

const workExperiences: Array<{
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

const awards: Array<{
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

const classes = {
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

const education: Array<{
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


const THEME_OPTIONS: ThemeScheme[] = ['light', 'dark', 'purple', 'red', 'blue', 'green']

const buildEmail = (user: string, domain: string) => `${user}@${domain}`
const obfuscateEmail = (user: string, domain: string) =>
  `${user} [at] ${domain.replace('.', ' [dot] ')}`
const THEME_STORAGE_KEY = 'preferredTheme'

/** Shown at the top of View mode — edit freely. Use `\n` or a multi-line template literal for line breaks. */
const viewIntro = {
  headline: 'Yo!',
  lede: `I am a junior at Stanford interested in modern cryptography (protocol cryptography like zero-knowledge proofs as well as post-quantum cryptography), secure systems, AI Safety, and open source AI.

Take a look at some of my writing on the blog!`,
} as const

const isThemeScheme = (value: string): value is ThemeScheme =>
  THEME_OPTIONS.includes(value as ThemeScheme)

type Route = { mode: ViewMode; slug: string | null }

/** URL for a view: `/` (about) or `/blog`, `/blog/<slug>`. */
function routePath({ mode, slug }: Route): string {
  if (mode === 'blog') return slug ? `/blog/${encodeURIComponent(slug)}` : '/blog'
  return '/'
}

function decodeSlug(s: string): string | null {
  if (!s) return null
  try {
    return decodeURIComponent(s)
  } catch {
    return s
  }
}

/** Reads the route from the address. Old `#blog/…` links still work. */
function readRoute(): Route {
  if (typeof window === 'undefined') return { mode: 'view', slug: null }
  const h = window.location.hash
  if (h === '#blog' || h.startsWith('#blog/')) return { mode: 'blog', slug: decodeSlug(h.slice(6)) }
  const path = window.location.pathname.replace(/\/+$/, '')
  if (path === '/blog') return { mode: 'blog', slug: null }
  if (path.startsWith('/blog/')) return { mode: 'blog', slug: decodeSlug(path.slice(6)) }
  return { mode: 'view', slug: null }
}

const INITIAL_ROUTE = readRoute()

function App() {
  const [viewMode, setViewMode] = useState<ViewMode>(INITIAL_ROUTE.mode)
  const [blogPostSlug, setBlogPostSlug] = useState<string | null>(INITIAL_ROUTE.slug)
  const [theme, setTheme] = useState<ThemeScheme>(() => {
    if (typeof window === 'undefined') return 'light'
    const stored = window.localStorage.getItem(THEME_STORAGE_KEY)?.toLowerCase()
    if (stored && isThemeScheme(stored)) return stored
    // First visit: light or dark, following the system setting.
    return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    root.style.colorScheme = theme === 'light' ? 'light' : 'dark'
  }, [theme])

  const chooseTheme = (next: ThemeScheme) => {
    setTheme(next)
    window.localStorage.setItem(THEME_STORAGE_KEY, next)
  }

  /** Shows a view and puts its path in the address bar (a new history entry, so Back works). */
  const navigate = useCallback((mode: ViewMode, slug: string | null = null) => {
    setViewMode(mode)
    setBlogPostSlug(slug)
    const next = routePath({ mode, slug })
    if (window.location.pathname !== next || window.location.hash) {
      window.history.pushState(null, '', next)
    }
    window.scrollTo(0, 0)
  }, [])

  const navigateBlogSlug = useCallback(
    (slug: string | null) => navigate('blog', slug),
    [navigate],
  )

  useEffect(() => {
    // Canonicalize the first address (old hash links, /terminal, a trailing slash).
    const first = routePath(INITIAL_ROUTE)
    if (window.location.pathname !== first || window.location.hash) {
      window.history.replaceState(null, '', first + window.location.search)
    }
    const onPop = () => {
      const r = readRoute()
      setViewMode(r.mode)
      setBlogPostSlug(r.slug)
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navLink = (mode: ViewMode) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return
    event.preventDefault()
    navigate(mode)
  }

  const primaryEmail = buildEmail('akambire', 'stanford.edu')
  const primaryEmailLabel = obfuscateEmail('akambire', 'stanford.edu')

  return (
    <div className="page">
      <div className="page-body">
      <div className="sidebar-shell">
      <aside className="sidebar">
        <div className="profile">
          <div className="profile-header">
            <div className="profile-image-wrapper">
              <img
                src="/profile.jpg"
                alt="Antonio Kambire"
                className="profile-image"
              />
            </div>
            <h1 className="profile-name">Antonio Kambiré</h1>
          </div>
          <div className="profile-education">
            <p className="profile-school">Stanford University</p>
            <div className="profile-degree-list">
              {education.map((entry) => (
                <div
                  key={`${entry.degree}-${entry.period}`}
                  className="profile-degree-item"
                >
                  <div className="profile-degree-row">
                    <p className="profile-degree-title">{entry.degree}</p>
                    <span className="profile-degree-period">{entry.period}</span>
                  </div>
                  {entry.detail && (
                    <p className="profile-degree-detail">{entry.detail}</p>
                  )}
                  {entry.focus && entry.focus.length > 0 && (
                    <ul className="profile-education-focus-list">
                      {entry.focus.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <section className="sidebar-section" aria-labelledby="sidebar-location-heading">
          <h2 id="sidebar-location-heading" className="sidebar-section-heading">
            Location
          </h2>
          <div className="location-lines">
            <span>From Burkina Faso 🇧🇫</span>
            <span>Currently in California, U.S.</span>
          </div>
        </section>

        <section className="sidebar-section" aria-labelledby="sidebar-interests-heading">
          <h2 id="sidebar-interests-heading" className="sidebar-section-heading">
            Skills
          </h2>
          <ul className="sidebar-interests-list">
            <li>I speak C/C++, Rust, Python & JS</li>
            <li>I can teach myself hard things</li>
          </ul>
        </section>

        <section className="sidebar-section" aria-labelledby="sidebar-contact-heading">
          <h2 id="sidebar-contact-heading" className="sidebar-section-heading">
            Contact
          </h2>
          <ul className="contact-list">
            <li>
              <a href={`mailto:${primaryEmail}`}>{primaryEmailLabel}</a>
            </li>
            <li>
              <a href="/resume.pdf" target="_blank" rel="noreferrer">Resume (PDF)</a>
            </li>
          </ul>
        </section>
      </aside>
      </div>

      <main className="terminal-panel">
        <header className="site-nav">
          <nav aria-label="Site">
            <a href="/" aria-current={viewMode === 'view' ? 'page' : undefined} onClick={navLink('view')}>
              About
            </a>
            <a href="/blog" aria-current={viewMode === 'blog' ? 'page' : undefined} onClick={navLink('blog')}>
              Blog
            </a>
          </nav>
          <label className="theme-picker">
            <span className="visually-hidden">Theme</span>
            <select value={theme} onChange={(e) => chooseTheme(e.target.value as ThemeScheme)}>
              {THEME_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t[0].toUpperCase() + t.slice(1)}
                </option>
              ))}
            </select>
          </label>
        </header>

        {viewMode === 'view' ? (
          <div className="view-mode">
            <section
              className="view-intro"
              aria-labelledby="view-intro-heading"
            >
              <h2 id="view-intro-heading" className="view-intro-headline">
                {viewIntro.headline}
              </h2>
              <p className="view-intro-lede">{viewIntro.lede}</p>
            </section>

            <section className="view-section">
              <h2 className="view-section-title">Experience</h2>
              <div className="view-flat-list">
                {workExperiences.map((role) => (
                  <article key={`${role.role}-${role.org}`} className="view-flat-item">
                    <div className="view-flat-header">
                      <h3>{role.role}</h3>
                      <span className="view-flat-meta">{role.period}</span>
                    </div>
                    <p className="view-flat-org">
                      {role.orgUrl ? (
                        <a
                          href={role.orgUrl}
                          className="view-flat-org-link"
                          target="_blank"
                          rel="noreferrer"
                        >
                          {role.org}
                        </a>
                      ) : (
                        role.org
                      )}
                    </p>
                    {role.links && role.links.length > 0 && (
                      <div className="project-links work-experience-view-links">
                        {role.links.map((link) => (
                          <a key={`${link.label}-${link.url}`} href={link.url} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                    <ul className="view-flat-bullets">
                      {role.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section className="view-section">
              <h2 className="view-section-title">Projects</h2>
              <div className="view-flat-list">
                {projects.map((project) => (
                  <article key={project.title} className="view-flat-item">
                    <h3>{project.title}</h3>
                    <p className="view-flat-desc">{project.description}</p>
                    <p className="project-meta">{project.tags.join(' / ')}</p>
                    {project.links && project.links.length > 0 && (
                      <div className="project-links">
                        {project.links.map((link) => (
                          <a key={link.label} href={link.url} target="_blank" rel="noreferrer">
                            {link.label}
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </section>

            <section className="view-section">
              <h2 className="view-section-title">Awards & Programs</h2>
              <div className="view-flat-list view-flat-list--awards">
                {awards.map((award) => (
                  <article key={`${award.title}-${award.year}`} className="view-flat-item">
                    <div className="view-flat-header">
                      <h3>{award.title}</h3>
                      <span className="view-flat-meta">{award.year}</span>
                    </div>
                    {award.details && <p className="view-flat-desc">{award.details}</p>}
                  </article>
                ))}
              </div>
            </section>

            <section className="view-section view-section--coursework">
              <h2 className="view-section-title">Coursework</h2>
              <div className="view-course-columns">
                <div className="view-subsection">
                  <h3 className="view-subsection-title">Computer Science</h3>
                  <div className="view-course-grid">
                    {classes.cs.map((course) => (
                      <div key={`${course.code}-${course.term}`} className="view-course">
                        <span className="view-course-code">{course.code}</span>
                        <span className="view-course-name">{course.name}</span>
                        <span className="view-course-term">{course.term}</span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="view-subsection">
                  <h3 className="view-subsection-title">Mathematics</h3>
                  <div className="view-course-grid">
                    {classes.math.map((course) => (
                      <div key={`${course.code}-${course.term}`} className="view-course">
                        <span className="view-course-code">{course.code}</span>
                        <span className="view-course-name">{course.name}</span>
                        <span className="view-course-term">{course.term}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          </div>
        ) : (
          <Suspense fallback={<div className="blog-mode blog-loading" role="status">Loading…</div>}>
            <BlogMode selectedSlug={blogPostSlug} onSelectSlug={navigateBlogSlug} />
          </Suspense>
        )}
      </main>
      </div>
    </div>
  )
}

export default App
