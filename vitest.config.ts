import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright';

export default defineConfig({
  test: {
    projects: [{
      test: {
        exclude: ['**/*.browser.test.*', 'node_modules', 'dist'],
        testTimeout: 10000,
        environment: 'jsdom',
        setupFiles: 'src/__tests__/test.setup.ts',
      }
    },{
      test: {
        include: ['src/**/__tests__/**/*.browser.test.ts'],
        testTimeout: 10000,
        setupFiles: ['src/__tests__/test.setup.ts', 'src/__tests__/browser.setup.ts'],
        browser: {
          provider: playwright(),
          enabled: true,
          headless: true,
          instances: [
            { browser: 'chromium' },
          ],
        },
      },
    }]
  },
});
