import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  reporter: 'html',
  timeout: 300 * 1000,
  retries: 3,
  workers: 3,
  use: {
    browserName: 'chromium',
    headless: true,
    trace: 'on-first-retry',
  },

});
