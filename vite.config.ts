import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'
import { agentContent } from './agent-content'

const fromProjectRoot = (path: string) =>
  fileURLToPath(new URL(path, import.meta.url))

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react({
      babel: {
        plugins: [['babel-plugin-react-compiler']],
      },
    }),
    agentContent(),
  ],
  build: {
    rollupOptions: {
      input: {
        site: fromProjectRoot('./index.html'),
        vsoProofLab: fromProjectRoot('./blog/vso-proof-lab/index.html'),
        vsoProofLabDayTwo: fromProjectRoot('./blog/vso-proof-lab/jour-2/index.html'),
        vsoProofLabDayThree: fromProjectRoot('./blog/vso-proof-lab/jour-3/index.html'),
      },
    },
  },
})
