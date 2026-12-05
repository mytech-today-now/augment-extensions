'use strict';

const { spawnSync } = require('node:child_process');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const coverageInventory = require('./vitest-coverage-inventory.json');

const repoRoot = path.resolve(__dirname, '..');
const unverifiedMessage = 'Coverage gate did not run; release coverage is unverified.';
const expectedFiles = coverageInventory.map(filePath => path.resolve(repoRoot, filePath));
const requiredMetrics = ['lines', 'branches', 'functions', 'statements'];

function normalizedPath(filePath) {
  return filePath.replace(/\\/g, '/').toLowerCase();
}

function isExcludedReportPath(filePath) {
  const normalized = normalizedPath(filePath);
  return normalized.includes('/node_modules/')
    || normalized.includes('/tests/')
    || normalized.includes('/__tests__/')
    || normalized.includes('/examples/')
    || normalized.includes('/dist/')
    || normalized.endsWith('.d.ts')
    || normalized.includes('.test.')
    || normalized.includes('.config.');
}

function hasCoverageInventory(reportDirectory) {
  try {
    const coverage = JSON.parse(fs.readFileSync(path.join(reportDirectory, 'coverage-final.json'), 'utf8'));
    const summary = JSON.parse(fs.readFileSync(path.join(reportDirectory, 'coverage-summary.json'), 'utf8'));
    if (!coverage || typeof coverage !== 'object' || Array.isArray(coverage)) return false;

    const reportFiles = Object.keys(coverage).map(normalizedPath);
    if (reportFiles.length === 0 || reportFiles.some(isExcludedReportPath)) return false;

    const expected = expectedFiles.map(filePath => normalizedPath(filePath)).sort();
    const actual = reportFiles.sort();
    if (actual.length !== expected.length || !expected.every((filePath, index) => filePath === actual[index])) return false;

    return requiredMetrics.every(metric => Number.isFinite(summary.total?.[metric]?.pct));
  } catch {
    return false;
  }
}

function createReportDirectory() {
  const reportsRoot = path.join(repoRoot, 'test-artifacts', 'vitest-coverage');
  let reportDirectory;
  do {
    const runId = `${Date.now()}-${process.pid}-${crypto.randomBytes(6).toString('hex')}`;
    reportDirectory = path.join(reportsRoot, `run-${runId}`);
  } while (fs.existsSync(reportDirectory));
  return reportDirectory;
}

function runCoverage() {
  const vitestCli = path.join(repoRoot, 'node_modules', 'vitest', 'vitest.mjs');
  if (!fs.existsSync(vitestCli)) {
    console.error(unverifiedMessage);
    return 1;
  }

  const reportDirectory = createReportDirectory();
  const child = spawnSync(process.execPath, [vitestCli, 'run', '--coverage', ...process.argv.slice(2)], {
    cwd: repoRoot,
    env: { ...process.env, AUGX_VITEST_COVERAGE_REPORTS: reportDirectory },
    shell: false,
    windowsHide: true,
    stdio: 'inherit'
  });

  console.log(`Vitest coverage reports: ${path.relative(repoRoot, reportDirectory).replace(/\\/g, '/')}`);

  const validInventory = hasCoverageInventory(reportDirectory);
  if (!validInventory) console.error(unverifiedMessage);
  if (child.error || typeof child.status !== 'number') return 1;
  if (child.status === 0 && !validInventory) return 1;
  return child.status;
}

module.exports = { hasCoverageInventory, unverifiedMessage };

if (require.main === module) process.exitCode = runCoverage();
