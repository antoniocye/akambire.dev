import {
  Component,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ErrorInfo,
  type ReactNode,
} from 'react'
import ReactMarkdown from 'react-markdown'
import rehypeKatex from 'rehype-katex'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import 'katex/dist/katex.min.css'

import { getAllPosts } from './loadPosts'
import type { BlogPost } from './types'

type BlogModeProps = {
  selectedSlug: string | null
  onSelectSlug: (slug: string | null) => void
}

class MarkdownErrorBoundary extends Component<
  { children: ReactNode },
  { error: Error | null }
> {
  state: { error: Error | null } = { error: null }

  static getDerivedStateFromError(error: Error) {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Blog markdown render failed:', error, info.componentStack)
  }

  render() {
    if (this.state.error) {
      return (
        <p className="blog-render-error" role="alert">
          Could not render this post (markdown/math error). Try editing the source{' '}
          <code>.md</code> file.
        </p>
      )
    }
    return this.props.children
  }
}

/** `YYYY-MM-DD` from JSON/frontmatter is parsed as UTC by `new Date()`, so in US timezones it shows as the previous calendar day. Parse as local midnight instead. */
function parseCalendarDate(value: string): Date | null {
  const m = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!m) return null
  const y = Number(m[1])
  const month = Number(m[2])
  const day = Number(m[3])
  if (!y || month < 1 || month > 12 || day < 1 || day > 31) return null
  return new Date(y, month - 1, day)
}

function formatDate(iso: string): string {
  const d = parseCalendarDate(iso) ?? new Date(iso)
  if (Number.isNaN(d.getTime())) return iso
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(d)
}

/** One line per post: title and date, then the description cut to the line width. */
function BlogLink({
  post,
  onOpenMarkdown,
}: {
  post: BlogPost
  onOpenMarkdown: (slug: string) => void
}) {
  const excerpt =
    post.kind === 'markdown'
      ? post.summary ?? post.body.replace(/[#*_`>[\]]/g, '').replace(/\s+/g, ' ').trim()
      : post.description ?? ''
  const external = post.kind !== 'markdown'
  return (
    <li className="blog-link">
      <a
        href={external ? post.url : `/blog/${encodeURIComponent(post.slug)}`}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        onClick={(e) => {
          if (external || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
          e.preventDefault()
          onOpenMarkdown(post.slug)
        }}
      >
        <span className="blog-link-row">
          <span className="blog-link-title">
            {post.title}
            {post.kind === 'pdf' && <span className="blog-link-kind"> (PDF)</span>}
          </span>
          <time className="blog-link-date" dateTime={post.date}>
            {formatDate(post.date)}
          </time>
        </span>
        {excerpt && <span className="blog-link-desc">{excerpt}</span>}
      </a>
    </li>
  )
}

function MarkdownReader({
  post,
  onBack,
}: {
  post: Extract<BlogPost, { kind: 'markdown' }>
  onBack: () => void
}) {
  return (
    <article className="blog-article" aria-labelledby={`blog-title-${post.slug}`}>
      <nav className="blog-article-nav">
        <button type="button" className="blog-back" onClick={onBack}>
          ← All posts
        </button>
      </nav>
      <header className="blog-article-header">
        <h1 id={`blog-title-${post.slug}`} className="blog-article-title">
          {post.title}
        </h1>
        <time className="blog-article-date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
      </header>
      <div className="blog-article-body">
        <MarkdownErrorBoundary>
          <ReactMarkdown
            remarkPlugins={[remarkGfm, remarkMath]}
            rehypePlugins={[
              [
                rehypeKatex,
                {
                  errorColor: 'var(--app-text-muted)',
                  strict: false,
                },
              ],
            ]}
            components={{
              a: ({ href, children, node, ...props }) => {
                void node
                const external =
                  href?.startsWith('http://') || href?.startsWith('https://')
                return (
                  <a
                    href={href}
                    {...props}
                    {...(external
                      ? { target: '_blank', rel: 'noreferrer noopener' }
                      : {})}
                  >
                    {children}
                  </a>
                )
              },
            }}
          >
            {post.body}
          </ReactMarkdown>
        </MarkdownErrorBoundary>
      </div>
    </article>
  )
}

export function BlogMode({ selectedSlug, onSelectSlug }: BlogModeProps) {
  const posts = useMemo(() => getAllPosts(), [])
  const [query, setQuery] = useState('')
  const openedLinkedSlugRef = useRef<string | null>(null)

  /** `/blog/<slug>` for a PDF, notebook or link goes straight to that page. */
  useEffect(() => {
    if (!selectedSlug) {
      openedLinkedSlugRef.current = null
      return
    }
    const post = posts.find((p) => p.slug === selectedSlug)
    if (!post || post.kind === 'markdown') {
      return
    }
    if (openedLinkedSlugRef.current === selectedSlug) {
      return
    }
    openedLinkedSlugRef.current = selectedSlug
    window.location.replace(post.url)
  }, [selectedSlug, posts])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return posts
    return posts.filter((p) => {
      if (p.title.toLowerCase().includes(q) || p.slug.toLowerCase().includes(q)) {
        return true
      }
      if (p.kind === 'markdown') {
        return (
          (p.summary?.toLowerCase().includes(q) ?? false) ||
          p.body.toLowerCase().includes(q)
        )
      }
      return p.description?.toLowerCase().includes(q) ?? false
    })
  }, [posts, query])

  const selected = useMemo(
    () => (selectedSlug ? posts.find((p) => p.slug === selectedSlug) : undefined),
    [posts, selectedSlug],
  )

  const isClassNotes = (post: BlogPost) =>
    (post.kind === 'pdf' || post.kind === 'link') && post.collection === 'class-notes'
  const classNotes = filtered.filter(isClassNotes)
  const writing = filtered.filter((post) => post.kind !== 'interactive' && !isClassNotes(post))
  const notebooks = filtered.filter((post) => post.kind === 'interactive')

  if (selectedSlug && !selected) {
    return (
      <div className="blog-mode">
        <div className="blog-missing">
          <p>No post with slug “{selectedSlug}”.</p>
          <button type="button" className="blog-back" onClick={() => onSelectSlug(null)}>
            ← All posts
          </button>
        </div>
      </div>
    )
  }

  if (selected && selected.kind === 'markdown') {
    return (
      <MarkdownReader post={selected} onBack={() => onSelectSlug(null)} />
    )
  }

  return (
    <div className="blog-mode">
      <header className="blog-index-header">
        <h2 className="blog-index-title">Writing and notes</h2>
        <input
          type="search"
          className="blog-search-input"
          placeholder="Search"
          aria-label="Search posts"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          autoComplete="off"
        />
      </header>

      {filtered.length === 0 ? (
        <p className="blog-empty">
          {posts.length === 0
            ? 'No posts yet. Add .md files under src/content/blog/posts/ or PDFs under public/blog/.'
            : 'No posts match your search.'}
        </p>
      ) : (
        <div className="blog-collections">
          {writing.length > 0 && (
            <section className="blog-collection" aria-labelledby="writing-heading">
              <h3 id="writing-heading" className="blog-collection-title">
                Writing
              </h3>
              <ul className="blog-links">
                {writing.map((post) => (
                  <BlogLink
                    key={`${post.kind}-${post.slug}`}
                    post={post}
                    onOpenMarkdown={(slug) => onSelectSlug(slug)}
                  />
                ))}
              </ul>
            </section>
          )}
          {classNotes.length > 0 && (
            <section className="blog-collection" aria-labelledby="class-notes-heading">
              <h3 id="class-notes-heading" className="blog-collection-title">
                Class notes
              </h3>
              <ul className="blog-links">
                {classNotes.map((post) => (
                  <BlogLink
                    key={`${post.kind}-${post.slug}`}
                    post={post}
                    onOpenMarkdown={(slug) => onSelectSlug(slug)}
                  />
                ))}
              </ul>
            </section>
          )}
          {notebooks.length > 0 && (
            <section className="blog-collection" aria-labelledby="notebooks-heading">
              <h3 id="notebooks-heading" className="blog-collection-title">
                Interactive notebooks<span className="blog-collection-note"> · Made with AI</span>
              </h3>
              <ul className="blog-links">
                {notebooks.map((post) => (
                  <BlogLink
                    key={`${post.kind}-${post.slug}`}
                    post={post}
                    onOpenMarkdown={(slug) => onSelectSlug(slug)}
                  />
                ))}
              </ul>
            </section>
          )}
        </div>
      )}
    </div>
  )
}
