import { lazy, Suspense, useCallback, useEffect, useState, type MouseEvent } from 'react'
import './App.css'
import { awards, classes, education, projects, viewIntro, workExperiences } from './content/site'

const BlogMode = lazy(() =>
  import('./blog/BlogMode').then((m) => ({ default: m.BlogMode })),
)

type ViewMode = 'view' | 'blog'

type ThemeScheme = 'dark' | 'light' | 'purple' | 'red' | 'blue' | 'green'

const THEME_OPTIONS: ThemeScheme[] = ['light', 'dark', 'purple', 'red', 'blue', 'green']

const buildEmail = (user: string, domain: string) => `${user}@${domain}`
const obfuscateEmail = (user: string, domain: string) =>
  `${user} [at] ${domain.replace('.', ' [dot] ')}`
const THEME_STORAGE_KEY = 'preferredTheme'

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
