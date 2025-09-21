import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react({
    include: "**/*.jsx",
  })],
  esbuild: {
    include: /src\/.*\.(jsx?)$/,
    exclude: [],
    loader: 'jsx'
  }
})