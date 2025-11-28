import { defineConfig } from 'vitest/config';
import { playwright } from '@vitest/browser-playwright'

export default defineConfig({
  test: {
    include: ['src/**/__tests__/**/*.browser.test.ts'],
    testTimeout: 10000,
    browser: {
      provider: playwright(),
      enabled: true,
      headless: false,
      instances: [
        { browser: 'chromium' },
      ],
    },
    setupFiles: 'src/__tests__/browser.setup.ts',
  },
});
