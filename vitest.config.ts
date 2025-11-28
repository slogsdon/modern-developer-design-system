import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    exclude: ['**/*.browser.test.*', 'node_modules', 'dist'],
    testTimeout: 10000,
  },
});
