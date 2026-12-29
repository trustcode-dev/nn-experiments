const { defineConfig } = require('@playwright/test');
// CHROME: opcjonalna ścieżka do zainstalowanej przeglądarki
module.exports = defineConfig({
  testDir: 'tests', timeout: 120000, reporter: [['list'], ['html', { open: 'never' }]],
  use: { launchOptions: process.env.CHROME ? { executablePath: process.env.CHROME } : {}, screenshot: 'only-on-failure' },
  projects: [
    { name: 'telefon', use: { viewport: { width: 390, height: 844 } } },
    { name: 'komputer', use: { viewport: { width: 1200, height: 900 } } },
  ],
});
