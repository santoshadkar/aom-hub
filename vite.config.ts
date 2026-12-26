import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'
import vercel from './vercel.json' with { type: 'json' }

// The local preview sends the same security headers as the real site, so the end-to-end tests check them.
const headers = Object.fromEntries(vercel.headers[0]!.headers.map((h) => [h.key, h.value]))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  server: { port: 3023, strictPort: true },
  preview: { port: 3023, strictPort: true, headers },
  test: { include: ['tests/**/*.test.{ts,tsx}'], setupFiles: ['tests/setup.ts'] },
})
