import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: "list",
  use: {
    baseURL: "http://127.0.0.1:3457",
    trace: "on-first-retry",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        launchOptions: {
          executablePath: "/usr/bin/google-chrome",
          args: ["--no-proxy-server"],
        },
      },
    },
  ],
  webServer: {
    command: "NEXT_DIST_DIR=.next-e2e npx next start -p 3457 -H 127.0.0.1",
    url: "http://127.0.0.1:3457",
    reuseExistingServer: false,
    timeout: 120000,
  },
});
