import { useState } from 'react'

const explanations = {
  keyIdea: {
    title: 'Why this step matters',
    body: 'Replace this text with a self-contained explanation, example, definition, or diagram. Do not add links to another side explanation here.',
  },
} as const

type ExplanationId = keyof typeof explanations

export default function InteractiveNotebookTemplate() {
  const [activeExplanation, setActiveExplanation] = useState<ExplanationId | null>(null)
  const explanation = activeExplanation ? explanations[activeExplanation] : null

  return (
    <main className="interactive-notebook" id="top">
      <header className="notebook-header">
        <a href="/#blog">← Interactive Notebooks</a>
        <span>akambire.dev</span>
      </header>

      <section className="notebook-masthead">
        <p>Topic · Context</p>
        <h1>Notebook title</h1>
      </section>

      <div className={explanation ? 'notebook-reader is-explaining' : 'notebook-reader'}>
        <article className="notebook-paper">
          <p className="notebook-intro">Write the main exposition here.</p>
          <p>
            Keep the prose readable, then make a short phrase such as{' '}
            <button
              type="button"
              className="notebook-highlight"
              aria-pressed={activeExplanation === 'keyIdea'}
              onClick={() => setActiveExplanation((current) => current === 'keyIdea' ? null : 'keyIdea')}
            >
              this key idea
            </button>{' '}
            available for deeper explanation.
          </p>

          <details>
            <summary>Next section</summary>
            <div className="notebook-section">Put substantial notebook content here.</div>
          </details>
        </article>

        {explanation && (
          <>
            <button className="notebook-backdrop" type="button" aria-label="Close explanation" onClick={() => setActiveExplanation(null)} />
            <aside className="notebook-explanation" aria-live="polite">
              <div className="notebook-explanation-tools">
                <span>Explanation</span>
                <button type="button" onClick={() => setActiveExplanation(null)}>Close</button>
              </div>
              <div className="notebook-explanation-body">
                <h2>{explanation.title}</h2>
                <p>{explanation.body}</p>
              </div>
            </aside>
          </>
        )}
      </div>
    </main>
  )
}
