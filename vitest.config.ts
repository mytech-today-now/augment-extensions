import { configDefaults, defineConfig } from 'vitest/config';
import path from 'path';
import coverageInventory from './scripts/vitest-coverage-inventory.json';

const coverageReportsDirectory = process.env.AUGX_VITEST_COVERAGE_REPORTS
  || path.resolve(__dirname, 'test-artifacts', 'vitest-coverage', `run-${Date.now()}-${process.pid}`);

export default defineConfig({
  poolOptions: {
    threads: {
      singleThread: true
    }
  },
  test: {
    globals: true,
    environment: 'node',
    setupFiles: ['./tests/setup.ts'],
    include: [
      'tests/**/*.test.ts',
      'cli/src/utils/__tests__/**/*.test.ts'
    ],
    // These fixtures use Jest and remain covered by npm test.
    exclude: [
      ...configDefaults.exclude,
      'cli/src/utils/__tests__/extractCommandHelp.test.ts',
      'cli/src/utils/__tests__/init-integrations.test.ts',
      'cli/src/utils/__tests__/decision-runner-hosts.test.ts',
      'cli/src/utils/__tests__/init-jev.test.ts',
      'cli/src/utils/__tests__/release-automation.test.ts',
      'cli/src/utils/__tests__/auto-sync.test.ts'
    ],
    coverage: {
      provider: 'v8',
      include: coverageInventory,
      reporter: ['text', 'json', 'json-summary', 'html', 'lcov'],
      reportsDirectory: coverageReportsDirectory,
      exclude: [
        'node_modules/',
        'tests/',
        '**/__tests__/**',
        '**/*.d.ts',
        '**/*.config.*',
        '**/dist/',
        '**/*.test.*',
        'augment-extensions/workflows/**/examples/**',
        'test-all.ts',
        'cli/dist/**',
        'benchmarks/**',
        'scripts/**'
      ],
      thresholds: {
        lines: 80,
        branches: 70,
        functions: 75,
        statements: 80
      },
      reportOnFailure: true,
      clean: true
    },
    testTimeout: 5000,
    hookTimeout: 10000,
    isolate: true,
    pool: 'forks',
    maxConcurrency: 1
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './cli/src'),
      '@tests': path.resolve(__dirname, './tests'),
      '@cli': path.resolve(__dirname, './cli/src')
    }
  }
});

