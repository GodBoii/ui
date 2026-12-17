import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    environment: 'jsdom',
    // One jsdom per thread freezes a laptop.
    maxWorkers: 4,
    setupFiles: ['./vitest.setup.ts'],
    coverage: {
      provider: 'v8',
      include: ['source/**/*.{ts,tsx}'],
      exclude: ['source/icons/**', 'source/**/*.stories.tsx', 'source/**/*.generated.ts'],
      // A floor, not a goal: raise it as tests are added.
      thresholds: { lines: 80, statements: 80, functions: 70, branches: 75 },
    },
    include: ['tests/**/*.test.{ts,tsx}', 'scripts/**/*.test.ts'],
  },
})
