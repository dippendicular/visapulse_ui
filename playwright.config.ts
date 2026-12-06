import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  use: { baseURL: 'http://localhost:3000' },
  // Mid-range Android profile (CLAUDE.md rule 10).
  projects: [{ name: 'moto-g', use: { ...devices['Moto G4'] } }],
  webServer: { command: 'pnpm start', url: 'http://localhost:3000', reuseExistingServer: true },
});
