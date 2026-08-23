# Interactive notebooks

Interactive notebooks are a separate collection from the writing archive. Each notebook is a standalone page with its own visual language and interactions, but it should remain easy to return to `akambire.dev/#blog`.

## Add a notebook

1. Copy `src/notebooks/_template/` to `src/notebooks/<slug>/` and replace the sample content.
2. Create `blog/<slug>/index.html` from the template HTML and point its module script at the new `main.tsx`.
3. Add that HTML file to `build.rollupOptions.input` in `vite.config.ts`.
4. Add the title, date, path, and description to `src/content/blog/interactive-posts.json`.
5. Test the collection page and notebook at desktop width and at 390 px. The document itself must never scroll horizontally; wide equations and diagrams may scroll inside a clearly bounded region.

## Reader rules

- Start with the main exposition. Explanations appear only after a reader asks for them.
- Show one side explanation at a time and do not link from it into another explanation.
- Keep clickable highlights short enough that neighboring highlights never visually overlap.
- Use one highlight color and a distinct active color.
- Render mathematics with KaTeX and make every long display equation horizontally scrollable on small screens.
- On mobile, present the side explanation as a bottom sheet with an obvious close control.
- Keep the page standalone: its wording must not depend on an earlier conversation.
- Include a visible route back to the Interactive Notebooks collection.

The template supplies a responsive reading shell, one-level explanation panel, short highlight behavior, and the shared return link. The mathematical content, diagrams, and interactions should remain specific to each notebook.
