import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const manifest = JSON.parse(
  await readFile(new URL('../src/content/blog/interactive-posts.json', import.meta.url), 'utf8'),
)

test('lists both VSO Proof Lab days as visible notebook entries', () => {
  const vsoEntries = manifest.posts.filter((post) => post.slug.startsWith('vso-proof-lab'))

  assert.deepEqual(
    vsoEntries.map(({ title, path }) => ({ title, path })),
    [
      { title: 'VSO Proof Lab · Jour 1', path: 'vso-proof-lab/' },
      { title: 'VSO Proof Lab · Jour 2', path: 'vso-proof-lab/jour-2/' },
    ],
  )
})
