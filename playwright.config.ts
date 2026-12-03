import { defineConfig, devices } from "@playwright/test";

const PORT = Number(process.env.PORT ?? 3100);
const baseURL = `http://localhost:${PORT}`;

/**
 * End-to-end tests run against the production build (run `npm run build` first),
 * at a phone width and a desktop width.
 */
export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [["github"], ["html", { open: "never" }]]
    : [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "mobile-390",
      use: { ...devices["Desktop Chrome"], viewport: { width: 390, height: 844 }, hasTouch: true },
    },
    {
      name: "desktop-1280",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } },
    },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    // A placeholder, not a secret: it makes the server render the Online Retail summary panel.
    // Every e2e test mocks /api/online-retail/summary with page.route, so nothing reaches Anthropic.
    // Empty, not unset: Next doesn't override a variable that already exists, so a local
    // .env.local database URL can't switch the tests (which expect the snapshot) to live data.
    env: { ANTHROPIC_API_KEY: "e2e-placeholder-not-a-key", ONLINE_RETAIL_DATABASE_URL: "" },
  },
});
