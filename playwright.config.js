const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './e2e',
  use: {
    baseURL: 'http://127.0.0.1:4270',
    browserName: 'chromium',
    channel: 'chrome',
  },
  webServer: {
    command: 'npm start -- --host 127.0.0.1 --port 4270',
    url: 'http://127.0.0.1:4270',
    reuseExistingServer: false,
    timeout: 120000,
  },
});
