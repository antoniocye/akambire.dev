import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import InteractiveNotebookTemplate from './Notebook'
import './notebook.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <InteractiveNotebookTemplate />
  </StrictMode>,
)
