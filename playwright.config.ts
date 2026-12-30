import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 1 : undefined,

  reporter: "html",

  use: {
    baseURL: "http://localhost:3000",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },

  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "firefox",
      use: { ...devices["Desktop Firefox"] },
    },
    {
      name: "webkit",
      use: { ...devices["Desktop Safari"] },
    },
    {
      name: "mobile-chrome",
      use: { ...devices["Pixel 7"] },
    },
  ],

  webServer: [
    {
      command: "node tests/e2e/courses-server.mjs",
      url: "http://localhost:4010/api/v1/courses",
      reuseExistingServer: !process.env.CI,
    },
    {
      command: "npm run dev",
      url: "http://localhost:3000",
      // The tests expect the bundled content, whatever .env.local says.
      env: {
        HOME_DATA_SOURCE: "mock",
        NEXT_PUBLIC_ACCOUNT_API_URL: "http://localhost:4010/api/v1",
      },
      reuseExistingServer: !process.env.CI,
      timeout: 120000,
    },
  ],
});
