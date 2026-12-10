/**
 * Build plugin: publishes the site's content in forms that agents and crawlers can read
 * without running JavaScript.
 *
 * - index.html gets the About page and the blog index as plain HTML inside #root.
 *   React replaces it on load; a script in <head> hides it first, so visitors never see it.
 * - /llms.txt (llmstxt.org): a short summary with links to everything below.
 * - /llms-full.txt: About and every written post in one Markdown file.
 * - /about.md and /blog/<slug>.md: each page as Markdown.
 * - /robots.txt and /sitemap.xml.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import type { Plugin } from 'vite'
import { awards, classes, education, projects, viewIntro, workExperiences } from './src/content/site'

const SITE = 'https://akambire.dev'
const NAME = 'Antonio Kambiré'
const blogDir = fileURLToPath(new URL('./src/content/blog', import.meta.url))

type Post = { slug: string; title: string; date: string; summary?: string; body?: string; url: string; kind: string }

const flat = (s: string) => s.replace(/\s+/g, ' ').trim()
const esc = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

function readJson<T>(file: string): T {
  return JSON.parse(fs.readFileSync(path.join(blogDir, file), 'utf8')) as T
}

function loadPosts(): Post[] {
  const posts: Post[] = []
  for (const f of fs.readdirSync(path.join(blogDir, 'posts')).filter((f) => f.endsWith('.md'))) {
    const raw = fs.readFileSync(path.join(blogDir, 'posts', f), 'utf8')
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/)
    const meta: Record<string, string> = {}
    for (const line of (m?.[1] ?? '').split(/\r?\n/)) {
      const kv = line.match(/^([\w-]+):\s*(.*)$/)
      if (kv) meta[kv[1]] = kv[2].trim().replace(/^["']|["']$/g, '')
    }
    const slug = f.replace(/\.md$/, '')
    posts.push({
      slug,
      kind: 'writing',
      title: meta.title ?? slug,
      date: meta.date ?? '',
      summary: meta.summary,
      body: (m?.[2] ?? raw).trim(),
      url: `/blog/${slug}`,
    })
  }
  type Entry = { slug: string; title: string; date: string; description?: string }
  for (const p of readJson<{ posts: Array<Entry & { file: string }> }>('pdf-posts.json').posts) {
    posts.push({ ...p, kind: 'pdf', summary: p.description, url: `/blog/${p.file}` })
  }
  for (const p of readJson<{ posts: Array<Entry & { url: string }> }>('link-posts.json').posts) {
    posts.push({ ...p, kind: 'link', summary: p.description })
  }
  for (const p of readJson<{ posts: Array<Entry & { path: string }> }>('interactive-posts.json').posts) {
    posts.push({ ...p, kind: 'notebook', summary: p.description, url: `/blog/${p.path}` })
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date))
}

function aboutMarkdown(): string {
  const out: string[] = [`# ${NAME}`, '', flat(viewIntro.lede.replace(/`/g, '')), '']
  out.push('## Education', '')
  for (const e of education) out.push(`- ${e.degree}, ${e.school} (${e.period})${e.focus?.length ? `: ${e.focus.join(', ')}` : ''}`)
  out.push('', '## Experience', '')
  for (const r of workExperiences) {
    out.push(`### ${r.role}, ${r.org} (${r.period})`, '')
    for (const h of r.highlights) out.push(`- ${flat(h)}`)
    for (const l of r.links ?? []) out.push(`- ${l.label}: ${l.url}`)
    out.push('')
  }
  out.push('## Projects', '')
  for (const p of projects) {
    out.push(`### ${p.title}`, '', flat(p.description), '', `Tags: ${p.tags.join(', ')}`)
    for (const l of p.links) out.push(`- ${l.label}: ${l.url}`)
    out.push('')
  }
  out.push('## Awards and programs', '')
  for (const a of awards) out.push(`- ${a.title} (${a.year})${a.details ? `: ${a.details}` : ''}`)
  out.push('', '## Coursework', '')
  for (const [label, list] of [['Computer science', classes.cs], ['Mathematics', classes.math]] as const) {
    out.push(`### ${label}`, '')
    for (const c of list) out.push(`- ${c.code}: ${c.name} (${c.term})`)
    out.push('')
  }
  out.push('## Contact', '', '- Email: akambire [at] stanford [dot] edu', `- Resume (PDF): ${SITE}/resume.pdf`, '')
  return out.join('\n')
}

function blogMarkdown(posts: Post[]): string {
  const out = ['## Blog', '']
  for (const p of posts) {
    const link = p.kind === 'writing' ? `${SITE}/blog/${p.slug}.md` : `${SITE}${p.url}`
    out.push(`- [${p.title}](${link}) (${p.date}, ${p.kind})${p.summary ? `: ${p.summary}` : ''}`)
  }
  return out.join('\n') + '\n'
}

/** About and the blog list as plain HTML, for agents that read index.html without running scripts. */
function staticHtml(posts: Post[]): string {
  const h: string[] = ['<div class="static-content">', `<h1>${esc(NAME)}</h1>`, `<p>${esc(flat(viewIntro.lede.replace(/`/g, '')))}</p>`]
  h.push('<p><a href="/llms.txt">llms.txt</a> · <a href="/llms-full.txt">llms-full.txt</a> · <a href="/resume.pdf">Resume (PDF)</a></p>')
  h.push('<h2>Experience</h2>')
  for (const r of workExperiences) {
    h.push(`<h3>${esc(r.role)}, ${esc(r.org)} (${esc(r.period)})</h3><ul>`)
    for (const x of r.highlights) h.push(`<li>${esc(flat(x))}</li>`)
    h.push('</ul>')
  }
  h.push('<h2>Projects</h2>')
  for (const p of projects) {
    h.push(`<h3>${esc(p.title)}</h3><p>${esc(flat(p.description))}</p>`)
    if (p.links.length) h.push(`<p>${p.links.map((l) => `<a href="${esc(l.url)}">${esc(l.label)}</a>`).join(' · ')}</p>`)
  }
  h.push('<h2>Coursework</h2><ul>')
  for (const c of [...classes.cs, ...classes.math]) h.push(`<li>${esc(c.code)}: ${esc(c.name)} (${esc(c.term)})</li>`)
  h.push('</ul><h2>Blog</h2><ul>')
  for (const p of posts) h.push(`<li><a href="${esc(p.url)}">${esc(p.title)}</a> (${esc(p.date)})${p.summary ? `: ${esc(p.summary)}` : ''}</li>`)
  h.push('</ul></div>')
  return h.join('\n')
}

export function agentContent(): Plugin {
  return {
    name: 'agent-content',
    transformIndexHtml: {
      order: 'post',
      handler(html, ctx) {
        // Only the main page; the notebooks have their own HTML entries.
        if (ctx.path !== '/index.html') return html
        const posts = loadPosts()
        const desc = esc(flat(viewIntro.lede.replace(/`/g, '')).split('. ')[0] + '.')
        return html
          .replace(
            '</head>',
            `  <meta name="description" content="${desc}" />
    <link rel="alternate" type="text/markdown" href="/llms-full.txt" title="Site content as Markdown" />
    <script>document.documentElement.classList.add('js')</script>
    <style>.js .static-content{display:none}</style>
  </head>`,
          )
          .replace('<div id="root"></div>', `<div id="root">${staticHtml(posts)}</div>`)
      },
    },
    generateBundle() {
      const posts = loadPosts()
      const about = aboutMarkdown()
      const emit = (fileName: string, source: string) => this.emitFile({ type: 'asset', fileName, source })
      const writing = posts.filter((p) => p.kind === 'writing')

      emit('about.md', about)
      for (const p of writing) emit(`blog/${p.slug}.md`, `# ${p.title}\n\n${p.date}\n\n${p.body!.replace(/^# .*\n+/, '')}\n`)

      emit(
        'llms.txt',
        [
          `# ${NAME}`,
          '',
          `> ${flat(viewIntro.lede.replace(/`/g, '')).split('. ')[0]}.`,
          '',
          'Personal site: experience, projects, coursework and writing.',
          '',
          '## Pages',
          '',
          `- [About](${SITE}/about.md): education, experience, projects, awards and coursework`,
          `- [Full content](${SITE}/llms-full.txt): About plus every written post in one file`,
          `- [Resume (PDF)](${SITE}/resume.pdf)`,
          `- [Practice cards](${SITE}/cards/): flashcards for Math 210A and CS144; card data at ${SITE}/cards/data/math210a.json and ${SITE}/cards/data/cs144.json`,
          '',
          blogMarkdown(posts),
        ].join('\n'),
      )

      emit(
        'llms-full.txt',
        [about, blogMarkdown(posts), ...writing.map((p) => `---\n\n# ${p.title} (${p.date})\n\n${p.body!.replace(/^# .*\n+/, '')}\n`)].join('\n'),
      )

      emit('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`)

      const urls = ['/', '/blog', ...writing.map((p) => `/blog/${p.slug}`), '/cards/', '/resume.pdf', '/llms.txt']
      emit(
        'sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((u) => `  <url><loc>${SITE}${u}</loc></url>`)
          .join('\n')}\n</urlset>\n`,
      )
    },
  }
}
