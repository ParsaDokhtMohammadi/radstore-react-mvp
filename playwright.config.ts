import { defineConfig } from '@playwright/test'
export default defineConfig({
  testDir: './tests',
  timeout: 45000,
  workers: 1,
  use: {
    baseURL: 'http://localhost:5173',
    channel: process.env.BROWSER_CHANNEL || 'chromium',
    headless: true,
  },
  webServer: {
    command: 'pnpm run dev --port 5173 --strictPort',
    url: 'http://localhost:5173',
    reuseExistingServer: true,
  },
})
