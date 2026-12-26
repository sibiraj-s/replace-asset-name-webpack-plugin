import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'node',
    include: ['tests/**/*.test.js'],
    clearMocks: true,
    coverage: {
      enabled: true,
      provider: 'v8',
      include: ['src/**/*.js'],
      reportsDirectory: 'coverage',
      reporter: ['json', 'text', 'lcov', 'clover'],
    },
  },
});
