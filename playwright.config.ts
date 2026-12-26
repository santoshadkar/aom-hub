import { defineConfig } from '@playwright/test'

const PORT = 3024

/** Tests the production build, with the security headers of the real site. */
export default defineConfig({
  testDir: 'e2e',
  fullyParallel: true,
  workers: 4,
  retries: 0,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:${PORT}`,
    // Uses a browser that is already installed. Set E2E_CHANNEL=chrome for Google Chrome, or to nothing for
    // Playwright's own Chromium (npx playwright install chromium).
    channel: process.env.E2E_CHANNEL ?? 'msedge',
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `npx vite build && npx vite preview --port ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
})
