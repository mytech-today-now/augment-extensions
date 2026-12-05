'use strict';

const assert = require('node:assert/strict');
const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const repoRoot = path.resolve(__dirname, '..');
const vitestCli = path.join(repoRoot, 'node_modules', 'vitest', 'vitest.mjs');
const coverageRunner = path.join(__dirname, 'run-vitest-coverage.cjs');
const artifactRoot = path.join(repoRoot, 'test-artifacts');
const unverifiedMessage = 'Coverage gate did not run; release coverage is unverified.';
const coverageInventory = require('./vitest-coverage-inventory.json');
const { hasCoverageInventory } = require('./run-vitest-coverage.cjs');
const requiredMetrics = ['lines', 'branches', 'functions', 'statements'];

function writeFile(root, relativePath, content) {
  const filePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, content, 'utf8');
}

function loadCoverage(directory) {
  const coveragePath = path.join(directory, 'coverage-final.json');
  const summaryPath = path.join(directory, 'coverage-summary.json');
  assert.ok(fs.existsSync(coveragePath), `Expected coverage report: ${coveragePath}`);
  assert.ok(fs.existsSync(summaryPath), `Expected coverage summary: ${summaryPath}`);
  return {
    coverage: JSON.parse(fs.readFileSync(coveragePath, 'utf8')),
    summary: JSON.parse(fs.readFileSync(summaryPath, 'utf8'))
  };
}

function normalizedPath(filePath) {
  return filePath.replace(/\\/g, '/').toLowerCase();
}

function runFixture(vitestConfig, workingDirectory, reportDirectory, complete) {
  const result = spawnSync(process.execPath, [vitestCli, 'run', '--coverage', '--maxWorkers=1', '--no-file-parallelism', '--config', vitestConfig], {
    cwd: workingDirectory,
    env: {
      ...process.env,
      AUGX_FIXTURE_COVERAGE_COMPLETE: complete ? 'true' : 'false',
      AUGX_VITEST_COVERAGE_REPORTS: reportDirectory
    },
    encoding: 'utf8',
    shell: false,
    windowsHide: true,
    timeout: 120000,
    maxBuffer: 10 * 1024 * 1024
  });
  if (result.error) throw result.error;
  fs.writeFileSync(path.join(path.dirname(reportDirectory), 'vitest-output.log'), `${result.stdout || ''}${result.stderr || ''}`, 'utf8');
  return result;
}

function run() {
  assert.ok(fs.existsSync(vitestCli), 'The locked local Vitest CLI is unavailable.');
  fs.mkdirSync(artifactRoot, { recursive: true });
  const fixtureRoot = fs.mkdtempSync(path.join(artifactRoot, 'vitest-threshold-rehearsal-'));
  const configPath = path.join(fixtureRoot, 'vitest.config.mjs');

  const inventoryReports = path.join(fixtureRoot, 'inventory-validation');
  const completeReportDirectory = path.join(inventoryReports, 'complete');
  const completeCoverage = Object.fromEntries(coverageInventory.map(filePath => [path.resolve(repoRoot, filePath), {}]));
  const completeSummary = {
    total: Object.fromEntries(requiredMetrics.map(metric => [metric, { pct: 100 }]))
  };
  fs.mkdirSync(completeReportDirectory, { recursive: true });
  fs.writeFileSync(path.join(completeReportDirectory, 'coverage-final.json'), JSON.stringify(completeCoverage), 'utf8');
  fs.writeFileSync(path.join(completeReportDirectory, 'coverage-summary.json'), JSON.stringify(completeSummary), 'utf8');
  assert.equal(hasCoverageInventory(completeReportDirectory), true, 'Every declared source must satisfy the inventory check.');

  const missingReportDirectory = path.join(inventoryReports, 'missing-source');
  const missingCoverage = { ...completeCoverage };
  delete missingCoverage[path.resolve(repoRoot, coverageInventory[0])];
  fs.mkdirSync(missingReportDirectory, { recursive: true });
  fs.writeFileSync(path.join(missingReportDirectory, 'coverage-final.json'), JSON.stringify(missingCoverage), 'utf8');
  fs.writeFileSync(path.join(missingReportDirectory, 'coverage-summary.json'), JSON.stringify(completeSummary), 'utf8');
  assert.equal(hasCoverageInventory(missingReportDirectory), false, 'A report missing one declared source must be rejected.');

  const extraReportDirectory = path.join(inventoryReports, 'unexpected-source');
  const extraCoverage = { ...completeCoverage, [path.join(repoRoot, 'cli', 'src', 'unlisted.ts')]: {} };
  fs.mkdirSync(extraReportDirectory, { recursive: true });
  fs.writeFileSync(path.join(extraReportDirectory, 'coverage-final.json'), JSON.stringify(extraCoverage), 'utf8');
  fs.writeFileSync(path.join(extraReportDirectory, 'coverage-summary.json'), JSON.stringify(completeSummary), 'utf8');
  assert.equal(hasCoverageInventory(extraReportDirectory), false, 'A report with undeclared sources must be rejected.');

  writeFile(fixtureRoot, 'src/covered.ts', [
    'export function classify(value: number): string {',
    "  if (value > 0) return 'positive';",
    "  return 'not positive';",
    '}'
  ].join('\n'));
  writeFile(fixtureRoot, 'src/untested.ts', [
    'export function classifyUntested(value: number): string {',
    "  if (value === 0) return 'zero';",
    "  return 'nonzero';",
    '}'
  ].join('\n'));
  writeFile(fixtureRoot, 'tests/coverage.test.ts', [
    "import { expect, it } from 'vitest';",
    "import { classify } from '../src/covered';",
    "import { classifyUntested } from '../src/untested';",
    "it('covers one branch in a production source', () => {",
    "  expect(classify(1)).toBe('positive');",
    '});',
    "if (process.env.AUGX_FIXTURE_COVERAGE_COMPLETE === 'true') {",
    "  it('covers the other branch in the first source', () => {",
    "    expect(classify(0)).toBe('not positive');",
    '  });',
    "  it('covers every branch in the initially untested source', () => {",
    "    expect(classifyUntested(0)).toBe('zero');",
    "    expect(classifyUntested(1)).toBe('nonzero');",
    '  });',
    '}'
  ].join('\n'));
  writeFile(fixtureRoot, 'vitest.config.mjs', [
    "import { defineConfig } from 'vitest/config';",
    'export default defineConfig({',
    '  test: {',
    "    include: ['tests/**/*.test.ts'],",
    '    coverage: {',
    "      provider: 'v8',",
    "      include: ['src/**/*.ts'],",
    "      exclude: ['**/*.d.ts', '**/*.test.*', '**/__tests__/**'],",
    "      reporter: ['text', 'json', 'json-summary'],",
    '      reportsDirectory: process.env.AUGX_VITEST_COVERAGE_REPORTS,',
    '      thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 },',
    '      reportOnFailure: true,',
    '      clean: true',
    '    }',
    '  }',
    '});'
  ].join('\n'));

  const undercoveredReports = path.join(fixtureRoot, 'under-covered', 'coverage');
  const undercovered = runFixture(configPath, fixtureRoot, undercoveredReports, false);
  assert.notEqual(undercovered.status, 0, 'Under-covered production sources must fail their thresholds.');
  const undercoveredData = loadCoverage(undercoveredReports);
  const sourceFiles = Object.keys(undercoveredData.coverage).map(normalizedPath);
  const untestedSource = sourceFiles.find(filePath => filePath.endsWith('/src/untested.ts'));
  assert.ok(untestedSource, 'The explicitly included untested production source must appear in the report.');
  const untestedSummaryKey = Object.keys(undercoveredData.summary).find(filePath => normalizedPath(filePath) === untestedSource);
  assert.ok(untestedSummaryKey, 'The untested source must have a per-file coverage summary.');
  for (const metric of ['lines', 'branches', 'functions', 'statements']) {
    assert.ok(undercoveredData.summary.total[metric].pct < 100, `${metric} must fail while a production source is untested.`);
    assert.equal(undercoveredData.summary[untestedSummaryKey][metric].pct, 0, `${metric} must identify the untested source as uncovered.`);
  }

  const coveredReports = path.join(fixtureRoot, 'covered', 'coverage');
  const covered = runFixture(configPath, fixtureRoot, coveredReports, true);
  assert.equal(covered.status, 0, 'Fully covered production sources must pass their thresholds.');
  const coveredData = loadCoverage(coveredReports);
  for (const metric of ['lines', 'branches', 'functions', 'statements']) {
    assert.equal(coveredData.summary.total[metric].pct, 100, `${metric} must pass after every fixture branch is covered.`);
  }

  const guardedOutputPath = path.join(fixtureRoot, 'guarded-run-output.log');
  const guardedOutputFd = fs.openSync(guardedOutputPath, 'w');
  let guardedRun;
  try {
    guardedRun = spawnSync(process.execPath, [coverageRunner, '--maxWorkers=1', '--no-file-parallelism', '--root', fixtureRoot, '--config', configPath], {
      cwd: repoRoot,
      env: { ...process.env, AUGX_FIXTURE_COVERAGE_COMPLETE: 'true' },
      shell: false,
      windowsHide: true,
      timeout: 120000,
      stdio: ['ignore', guardedOutputFd, guardedOutputFd]
    });
  } finally {
    fs.closeSync(guardedOutputFd);
  }
  if (guardedRun.error) throw guardedRun.error;
  const guardedOutput = fs.readFileSync(guardedOutputPath, 'utf8');
  assert.notEqual(guardedRun.status, 0, 'The wrapper must reject a passing report without the repository production inventory.');
  assert.ok(guardedOutput.includes(unverifiedMessage), 'An incomplete inventory must print the unverified message.');

  const unsupportedConfigPath = path.join(fixtureRoot, 'unsupported-provider.config.mjs');
  writeFile(fixtureRoot, 'unsupported-provider.config.mjs', [
    "import { defineConfig } from 'vitest/config';",
    'export default defineConfig({',
    '  test: {',
    "    include: ['tests/**/*.test.ts'],",
    '    coverage: {',
    "      provider: 'unsupported-provider',",
    "      include: ['src/**/*.ts'],",
    '      thresholds: { lines: 100, branches: 100, functions: 100, statements: 100 }',
    '    }',
    '  }',
    '});'
  ].join('\n'));
  const unsupportedOutputPath = path.join(fixtureRoot, 'unsupported-provider-output.log');
  const unsupportedOutputFd = fs.openSync(unsupportedOutputPath, 'w');
  let unsupportedRun;
  try {
    unsupportedRun = spawnSync(process.execPath, [coverageRunner, '--maxWorkers=1', '--no-file-parallelism', '--root', fixtureRoot, '--config', unsupportedConfigPath], {
      cwd: repoRoot,
      env: { ...process.env, AUGX_FIXTURE_COVERAGE_COMPLETE: 'true' },
      shell: false,
      windowsHide: true,
      timeout: 120000,
      stdio: ['ignore', unsupportedOutputFd, unsupportedOutputFd]
    });
  } finally {
    fs.closeSync(unsupportedOutputFd);
  }
  if (unsupportedRun.error) throw unsupportedRun.error;
  const unsupportedOutput = fs.readFileSync(unsupportedOutputPath, 'utf8');
  assert.notEqual(unsupportedRun.status, 0, 'An unsupported coverage provider must fail the wrapper.');
  assert.ok(unsupportedOutput.includes(unverifiedMessage), 'An unsupported coverage provider must print the unverified message.');

  console.log('Vitest coverage rehearsal passed: under-covered sources failed all four metrics, fully covered sources passed, missing and unexpected inventory sources and unsupported providers were rejected with the unverified message.');
  console.log(`Coverage rehearsal artifacts: ${path.relative(repoRoot, fixtureRoot).replace(/\\/g, '/')}`);
}

try {
  run();
} catch (error) {
  console.error(`Vitest coverage rehearsal failed: ${error instanceof Error ? error.message : String(error)}`);
  process.exitCode = 1;
}
