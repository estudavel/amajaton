import { defineConfig } from '@playwright/test'

const production = process.env.AMAJATON_TEST_MODE === 'production'
const port = production ? 3201 : 3200
const baseURL = `http://127.0.0.1:${port}`

export default defineConfig({
  testDir: './tests',
  workers: 2,
  use: {
    baseURL,
    browserName: 'chromium',
    launchOptions: { executablePath: process.env.CODEX_CHROMIUM_EXECUTABLE || undefined },
  },
  webServer: {
    command: `npm run ${production ? 'preview' : 'dev'} -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !production,
    gracefulShutdown: { signal: 'SIGINT', timeout: 5000 },
  },
})
