const path = require('path');

const DRIVE = path.resolve(__dirname, '..');

module.exports = {
  testDir: path.resolve(__dirname, 'tests'),
  timeout: 30_000,
  retries: 1,
  workers: 1,
  reporter: [
    ['list'],
    ['html', { outputFolder: path.resolve(__dirname, 'playwright-report'), open: 'never' }],
  ],
  use: {
    headless: true,
    viewport: { width: 1280, height: 800 },
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: `npx serve "${path.resolve(DRIVE, 'PROYECTOS/patricia-tienda-deportiva')}" -p 3001 -n`,
      port: 3001,
      reuseExistingServer: true,
      timeout: 15_000,
    },
    {
      command: `npx serve "${path.resolve(DRIVE, 'NUESTRA PAGINA WEB')}" -p 3002 -n`,
      port: 3002,
      reuseExistingServer: true,
      timeout: 15_000,
    },
  ],
  projects: [
    {
      name: 'chromium',
      use: {
        browserName: 'chromium',
        viewport: { width: 1280, height: 800 },
        screenshot: 'only-on-failure',
        video: 'retain-on-failure',
        trace: 'retain-on-failure',
      },
    },
  ],
};
