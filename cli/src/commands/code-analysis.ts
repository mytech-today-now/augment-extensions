/**
 * Code Analysis Command
 */

import chalk from 'chalk';
import * as fs from 'fs';
import * as path from 'path';
import { analyzeFileComplexity } from '../analysis/complexity-analyzer';
import { analyzeDependencies, detectCircularDependencies } from '../analysis/dependency-analyzer';
import { analyzePatterns } from '../analysis/pattern-analyzer';
import { scanFile } from '../analysis/security-scanner';
import {
  AnalysisIssue,
  AnalysisFailureResult,
  AnalysisOptions,
  AnalysisResult,
  DependencyAnalysis,
  FileComplexityAnalysis,
  PatternDetection,
  SecurityVulnerability,
  Severity
} from '../analysis/types';

const SUPPORTED_EXTENSIONS = new Set(['.ts', '.tsx', '.js', '.jsx']);
const SEVERITY_ORDER: Severity[] = ['low', 'medium', 'high', 'critical'];
const SAFE_FAILURE_CODES = new Set(['EACCES', 'EISDIR', 'ELOOP', 'ENOENT', 'ENOTDIR', 'EPERM']);
const MAX_ANALYSIS_FILES = 1000;
const MAX_ANALYSIS_BYTES = 10 * 1024 * 1024;
const ANALYSIS_LIMIT_WARNING = 'Analysis stopped at the configured limit; results are partial.';
const HUMAN_ANALYSIS_FAILURE = 'Analysis could not complete; see stderr for a safe error summary.';
const PARTIAL_COVERAGE_WARNING =
  'Skipped inputs may contain findings; do not treat this as complete security coverage.';
const EXCLUDED_DIRECTORIES = new Set([
  'node_modules',
  'vendor',
  'vendor_modules',
  'generated',
  '.git',
  '.augment',
  '.beads',
  '.codegraph',
  '.codex',
  '.vscode',
  '.idea',
  'dist',
  'build',
  'out',
  'target',
  'coverage',
  '.nyc_output',
  'tmp',
  'temp',
  '.next',
  '.nuxt',
  '.output',
  '.turbo',
  '.cache',
  '.parcel-cache',
  '.svelte-kit'
]);

interface CollectionState {
  files: Set<string>;
  totalBytes: number;
  partial: boolean;
  stopped: boolean;
  warnings: Set<string>;
}

interface AnalysisDiagnostics {
  partial: boolean;
  warnings: Set<string>;
}

interface FileCollection {
  files: string[];
  partial: boolean;
  warnings: string[];
}

export async function codeAnalysisCommand(options: AnalysisOptions): Promise<void> {
  try {
    if (!options.file && !options.dir && !options.pattern) {
      const failure: AnalysisFailureResult = {
        error: 'Must specify --file, --dir, or --pattern',
        code: 'missing-input'
      };
      if (options.format === 'json') {
        outputJsonFailure(failure);
      } else {
        console.error(chalk.red(`Error: ${failure.error}`));
      }
      process.exitCode = 1;
      return;
    }

    const collection = await getFilesToAnalyze(options);
    if (collection.files.length === 0 && !collection.partial) {
      if (options.format === 'json') {
        outputResults(performAnalysis(collection.files, options, collection), options);
      } else {
        console.log(chalk.yellow('No files found to analyze'));
      }
      return;
    }

    const progress = `\n🔍 Analyzing ${collection.files.length} file(s)...\n`;
    if (options.format === 'json') {
      console.error(progress);
    } else {
      console.log(chalk.blue(progress));
    }

    const result = performAnalysis(collection.files, options, collection);
    outputResults(result, options);
  } catch (error) {
    const failure: AnalysisFailureResult = {
      error: HUMAN_ANALYSIS_FAILURE,
      code: getSafeFailureCode(error)
    };
    if (options.format !== 'json') {
      console.error(HUMAN_ANALYSIS_FAILURE);
    }
    console.error(`Analysis failed (${failure.code}).`);
    if (options.format === 'json') {
      outputJsonFailure(failure);
    }
    process.exitCode = 1;
  }
}

async function getFilesToAnalyze(options: AnalysisOptions): Promise<FileCollection> {
  const state: CollectionState = {
    files: new Set<string>(),
    totalBytes: 0,
    partial: false,
    stopped: false,
    warnings: new Set<string>()
  };

  if (options.file) {
    await addExplicitFile(options.file, state);
  }

  if (options.dir) {
    const directory = path.resolve(options.dir);
    await requireExplicitDirectory(directory, options.dir);
    await collectFilesRecursively(directory, state, undefined, true);
  }

  if (options.pattern) {
    await resolvePatternFiles(options.pattern, state);
  }

  return {
    files: Array.from(state.files).sort(comparePaths),
    partial: state.partial,
    warnings: Array.from(state.warnings)
  };
}

function performAnalysis(files: string[], options: AnalysisOptions, collection: FileCollection): AnalysisResult {
  const diagnostics: AnalysisDiagnostics = {
    partial: collection.partial,
    warnings: new Set(collection.warnings)
  };
  const result: AnalysisResult = {
    summary: {
      filesAnalyzed: files.length,
      issuesFound: 0,
      criticalIssues: 0,
      highIssues: 0,
      mediumIssues: 0,
      lowIssues: 0
    },
    issues: []
  };

  switch (options.type) {
    case 'complexity':
      result.complexity = analyzeComplexity(files, diagnostics);
      result.issues = complexityToIssues(result.complexity, options.severity);
      break;
    case 'security':
      result.security = analyzeSecurity(files, diagnostics);
      result.issues = securityToIssues(result.security, options.severity);
      break;
    case 'dependencies':
      result.dependencies = analyzeDeps(files, diagnostics);
      result.issues = dependenciesToIssues(result.dependencies, options.severity);
      break;
    case 'patterns':
      result.patterns = analyzePatterns(files, () => {
        markPartial(diagnostics, 'One or more selected files could not be analyzed; results are partial.');
      });
      result.issues = patternsToIssues(result.patterns, options.severity);
      break;
    case 'quality':
    default:
      result.complexity = analyzeComplexity(files, diagnostics);
      result.security = analyzeSecurity(files, diagnostics);
      result.dependencies = analyzeDeps(files, diagnostics);
      result.issues = [
        ...complexityToIssues(result.complexity, options.severity),
        ...securityToIssues(result.security, options.severity),
        ...dependenciesToIssues(result.dependencies, options.severity)
      ];
      break;
  }

  updateSummary(result);
  if (diagnostics.partial) {
    markPartial(diagnostics, PARTIAL_COVERAGE_WARNING);
    result.partial = true;
    result.warnings = Array.from(diagnostics.warnings);
  }
  return result;
}

function analyzeComplexity(files: string[], diagnostics: AnalysisDiagnostics): FileComplexityAnalysis[] {
  const results: FileComplexityAnalysis[] = [];

  for (const file of files) {
    try {
      results.push(analyzeFileComplexity(file));
    } catch {
      markPartial(diagnostics, 'One or more selected files could not be analyzed; results are partial.');
    }
  }

  return results;
}

function analyzeSecurity(files: string[], diagnostics: AnalysisDiagnostics): SecurityVulnerability[] {
  const results: SecurityVulnerability[] = [];

  for (const file of files) {
    try {
      results.push(...scanFile(file));
    } catch {
      markPartial(diagnostics, 'One or more selected files could not be analyzed; results are partial.');
    }
  }

  return results;
}

function analyzeDeps(files: string[], diagnostics: AnalysisDiagnostics): DependencyAnalysis[] {
  const results: DependencyAnalysis[] = [];

  for (const file of files) {
    try {
      results.push(analyzeDependencies(file));
    } catch {
      markPartial(diagnostics, 'One or more selected files could not be analyzed; results are partial.');
    }
  }

  try {
    const circularDeps = detectCircularDependencies(files);
    if (circularDeps.length > 0 && results.length > 0) {
      results[0].circularDependencies = circularDeps;
    }
  } catch {
    markPartial(diagnostics, 'One or more selected files could not be analyzed; results are partial.');
  }

  return results;
}

function complexityToIssues(complexity: FileComplexityAnalysis[], minSeverity: Severity): AnalysisIssue[] {
  const minIndex = SEVERITY_ORDER.indexOf(minSeverity);
  const issues: AnalysisIssue[] = [];

  for (const fileAnalysis of complexity) {
    for (const func of fileAnalysis.functions) {
      const severityIndex = SEVERITY_ORDER.indexOf(func.severity);
      if (severityIndex >= minIndex && func.severity !== 'low') {
        issues.push({
          file: fileAnalysis.file,
          line: func.startLine,
          type: 'complexity',
          severity: func.severity,
          message: `Function '${func.name}' has high complexity`,
          recommendation: `Cyclomatic: ${func.cyclomatic}, Cognitive: ${func.cognitive}. Consider refactoring.`
        });
      }
    }
  }

  return issues;
}

function securityToIssues(vulnerabilities: SecurityVulnerability[], minSeverity: Severity): AnalysisIssue[] {
  const minIndex = SEVERITY_ORDER.indexOf(minSeverity);

  return vulnerabilities
    .filter((vulnerability) => SEVERITY_ORDER.indexOf(vulnerability.severity) >= minIndex)
    .map((vulnerability) => ({
      file: vulnerability.file,
      line: vulnerability.line,
      column: vulnerability.column,
      type: vulnerability.type,
      severity: vulnerability.severity,
      message: vulnerability.description,
      recommendation: vulnerability.fix,
      code: vulnerability.cwe
    }));
}

function dependenciesToIssues(dependencies: DependencyAnalysis[], minSeverity: Severity): AnalysisIssue[] {
  const minIndex = SEVERITY_ORDER.indexOf(minSeverity);
  const issues: AnalysisIssue[] = [];

  for (const depAnalysis of dependencies) {
    for (const circular of depAnalysis.circularDependencies) {
      const severityIndex = SEVERITY_ORDER.indexOf(circular.severity);
      if (severityIndex >= minIndex) {
        issues.push({
          file: depAnalysis.file,
          line: 1,
          type: 'circular-dependency',
          severity: circular.severity,
          message: 'Circular dependency detected',
          recommendation: `Cycle: ${circular.cycle.join(' → ')}`
        });
      }
    }
  }

  return issues;
}

function patternsToIssues(patterns: PatternDetection[] | undefined, minSeverity: Severity): AnalysisIssue[] {
  if (!patterns || patterns.length === 0) {
    return [];
  }

  const minIndex = SEVERITY_ORDER.indexOf(minSeverity);
  const patternSeverity: Severity = 'medium';
  const severityIndex = SEVERITY_ORDER.indexOf(patternSeverity);

  if (severityIndex < minIndex) {
    return [];
  }

  return patterns.map((pattern) => ({
    file: pattern.file,
    line: pattern.line,
    type: pattern.type,
    severity: patternSeverity,
    message: pattern.description,
    recommendation: 'Extract the shared logic into a helper function or shared utility.'
  }));
}

function updateSummary(result: AnalysisResult): void {
  result.summary.issuesFound = result.issues.length;

  for (const issue of result.issues) {
    switch (issue.severity) {
      case 'critical':
        result.summary.criticalIssues += 1;
        break;
      case 'high':
        result.summary.highIssues += 1;
        break;
      case 'medium':
        result.summary.mediumIssues += 1;
        break;
      case 'low':
        result.summary.lowIssues += 1;
        break;
    }
  }

  if (result.complexity && result.complexity.length > 0) {
    const totalComplexity = result.complexity.reduce((sum, file) => sum + file.metrics.cyclomatic, 0);
    result.summary.averageComplexity = Math.round(totalComplexity / result.complexity.length);
  }
}

function outputResults(result: AnalysisResult, options: AnalysisOptions): void {
  if (options.format === 'json') {
    const serialized = JSON.stringify(result, null, 2);
    console.log(serialized);
    return;
  }

  if (options.format === 'markdown') {
    outputMarkdown(result);
    return;
  }

  outputText(result);
}

function outputJsonFailure(failure: AnalysisFailureResult): void {
  const serialized = JSON.stringify(failure, null, 2);
  console.log(serialized);
}

function getSafeFailureCode(error: unknown): string {
  let code: unknown;
  if (typeof error === 'object' && error !== null && 'code' in error) {
    code = (error as { code: unknown }).code;
  } else if (error instanceof Error) {
    code = error.message.match(/\(([A-Z]+)\)\.?$/)?.[1];
  }

  if (typeof code !== 'string') {
    return 'analysis-failed';
  }

  return SAFE_FAILURE_CODES.has(code) ? `input-${code.toLowerCase()}` : 'analysis-failed';
}

function outputText(result: AnalysisResult): void {
  const { summary, issues } = result;

  console.log(chalk.blue('\n📊 Analysis Summary\n'));
  console.log(chalk.gray('─'.repeat(50)));
  console.log(`Files Analyzed:    ${summary.filesAnalyzed}`);
  console.log(`Issues Found:      ${summary.issuesFound}`);

  if (summary.criticalIssues > 0) console.log(chalk.red(`  Critical:        ${summary.criticalIssues}`));
  if (summary.highIssues > 0) console.log(chalk.red(`  High:            ${summary.highIssues}`));
  if (summary.mediumIssues > 0) console.log(chalk.yellow(`  Medium:          ${summary.mediumIssues}`));
  if (summary.lowIssues > 0) console.log(chalk.gray(`  Low:             ${summary.lowIssues}`));
  if (summary.averageComplexity !== undefined) console.log(`Average Complexity: ${summary.averageComplexity}`);

  if (issues.length > 0) {
    console.log(chalk.blue('\n🔍 Issues Found\n'));
    console.log(chalk.gray('─'.repeat(50)));

    for (const issue of issues) {
      const severityColor = getSeverityColor(issue.severity);
      const icon = getSeverityIcon(issue.severity);
      console.log(`\n${icon} ${severityColor(issue.severity.toUpperCase())}: ${issue.message}`);
      console.log(chalk.gray(`   File: ${issue.file}:${issue.line}`));
      if (issue.recommendation) console.log(chalk.cyan(`   Fix: ${issue.recommendation}`));
      if (issue.code) console.log(chalk.gray(`   Code: ${issue.code}`));
    }
  }

  outputTextDiagnostics(result);

  console.log(chalk.gray(`\n${'─'.repeat(50)}\n`));
}

function outputMarkdown(result: AnalysisResult): void {
  console.log('# Code Analysis Report\n');
  console.log('## Summary\n');
  console.log(`- **Files Analyzed**: ${result.summary.filesAnalyzed}`);
  console.log(`- **Issues Found**: ${result.summary.issuesFound}`);
  console.log(`  - Critical: ${result.summary.criticalIssues}`);
  console.log(`  - High: ${result.summary.highIssues}`);
  console.log(`  - Medium: ${result.summary.mediumIssues}`);
  console.log(`  - Low: ${result.summary.lowIssues}`);

  if (result.summary.averageComplexity !== undefined) {
    console.log(`- **Average Complexity**: ${result.summary.averageComplexity}`);
  }

  if (result.issues.length > 0) {
    console.log('\n## Issues\n');
    for (const issue of result.issues) {
      console.log(`### ${issue.severity.toUpperCase()}: ${issue.message}\n`);
      console.log(`- **File**: \`${issue.file}:${issue.line}\``);
      if (issue.recommendation) console.log(`- **Fix**: ${issue.recommendation}`);
      if (issue.code) console.log(`- **Code**: ${issue.code}`);
      console.log('');
    }
  }

  if (result.partial && result.warnings) {
    console.log('\n## Partial Results\n');
    for (const warning of result.warnings) {
      console.log(`- **Warning**: ${warning}`);
    }
    console.log('- **Recovery**: Press Ctrl+C to cancel, or use `--file <path>` to analyze a narrower scope.');
  }
}

function outputTextDiagnostics(result: AnalysisResult): void {
  if (!result.partial || !result.warnings) {
    return;
  }

  console.log(chalk.yellow('\nPartial results:'));
  for (const warning of result.warnings) {
    console.log(chalk.yellow(`- ${warning}`));
  }
  console.log(chalk.gray('Use --file <path> for a narrower scan, or press Ctrl+C to cancel.'));
}

function getSeverityColor(severity: Severity): (text: string) => string {
  switch (severity) {
    case 'critical':
      return chalk.red.bold;
    case 'high':
      return chalk.red;
    case 'medium':
      return chalk.yellow;
    case 'low':
    default:
      return chalk.gray;
  }
}

function getSeverityIcon(severity: Severity): string {
  switch (severity) {
    case 'critical':
      return '🔴';
    case 'high':
      return '🟠';
    case 'medium':
      return '🟡';
    case 'low':
    default:
      return '🟢';
  }
}

async function addExplicitFile(file: string, state: CollectionState): Promise<void> {
  const resolved = path.resolve(file);
  let stats: fs.Stats;

  try {
    stats = await fs.promises.stat(resolved);
  } catch (error) {
    throw new Error(`Cannot read explicitly requested file "${file}" (${getErrorCode(error)}).`);
  }

  if (!stats.isFile()) {
    throw new Error(`Explicitly requested path "${file}" is not a file.`);
  }

  await addFile(resolved, state);
}

async function requireExplicitDirectory(directory: string, requestedPath: string): Promise<void> {
  let stats: fs.Stats;

  try {
    stats = await fs.promises.lstat(directory);
  } catch (error) {
    throw new Error(`Cannot read explicitly requested directory "${requestedPath}" (${getErrorCode(error)}).`);
  }

  if (!stats.isDirectory()) {
    throw new Error(`Explicitly requested analysis root "${requestedPath}" is not a readable directory.`);
  }
}

async function addFile(file: string, state: CollectionState): Promise<void> {
  const resolved = path.resolve(file);
  if (state.stopped || state.files.has(resolved)) {
    return;
  }

  let stats: fs.Stats;
  try {
    stats = await fs.promises.stat(resolved);
  } catch {
    markPartial(state, 'Skipped an unreadable file; results are partial.');
    return;
  }

  if (!stats.isFile()) {
    return;
  }

  if (state.files.size >= MAX_ANALYSIS_FILES || stats.size > MAX_ANALYSIS_BYTES - state.totalBytes) {
    state.stopped = true;
    markPartial(state, ANALYSIS_LIMIT_WARNING);
    return;
  }

  state.files.add(resolved);
  state.totalBytes += stats.size;
}

async function collectFilesRecursively(
  directory: string,
  state: CollectionState,
  matcher?: RegExp,
  isRequestedRoot = false
): Promise<void> {
  if (state.stopped) {
    return;
  }

  let entries: fs.Dirent[];
  try {
    entries = await fs.promises.readdir(directory, { withFileTypes: true });
  } catch (error) {
    if (isRequestedRoot) {
      throw new Error(`Cannot read explicitly requested analysis root "${directory}" (${getErrorCode(error)}).`);
    }
    markPartial(state, 'Skipped an unreadable subtree; results are partial.');
    return;
  }

  entries.sort((left, right) => comparePaths(left.name, right.name));

  for (const entry of entries) {
    if (state.stopped) {
      return;
    }

    const fullPath = path.join(directory, entry.name);
    const excludedName = EXCLUDED_DIRECTORIES.has(entry.name.toLowerCase());

    if (entry.isDirectory()) {
      if (!excludedName) {
        await collectFilesRecursively(fullPath, state, matcher);
      }
      continue;
    }

    if (entry.isSymbolicLink()) {
      if (!excludedName) {
        markPartial(state, 'Skipped a symlink without following it; results are partial.');
      }
      continue;
    }

    if (!entry.isFile() || !SUPPORTED_EXTENSIONS.has(path.extname(entry.name))) {
      continue;
    }

    if (matcher && !matcher.test(toPosix(path.relative(process.cwd(), fullPath)))) {
      continue;
    }

    await addFile(fullPath, state);
  }
}

async function resolvePatternFiles(pattern: string, state: CollectionState): Promise<void> {
  const normalizedPattern = toPosix(pattern);
  if (!hasWildcard(normalizedPattern)) {
    const resolved = path.resolve(pattern);
    let stats: fs.Stats;
    try {
      stats = await fs.promises.stat(resolved);
    } catch (error) {
      if (getErrorCode(error) === 'ENOENT') {
        return;
      }
      throw new Error(`Cannot read explicitly requested pattern path "${pattern}" (${getErrorCode(error)}).`);
    }

    if (stats.isFile()) {
      await addFile(resolved, state);
    }
    return;
  }

  const baseDir = resolvePatternBaseDir(normalizedPattern);
  let stats: fs.Stats;
  try {
    stats = await fs.promises.lstat(baseDir);
  } catch (error) {
    if (getErrorCode(error) === 'ENOENT') {
      return;
    }
    throw new Error(`Cannot read explicitly requested pattern root "${baseDir}" (${getErrorCode(error)}).`);
  }

  if (stats.isSymbolicLink()) {
    markPartial(state, 'Skipped a symlinked pattern root; results are partial.');
    return;
  }
  if (!stats.isDirectory()) {
    return;
  }

  const matcher = globToRegExp(normalizedPattern);
  await collectFilesRecursively(baseDir, state, matcher, true);
}

function markPartial(target: { partial: boolean; warnings: Set<string> }, warning: string): void {
  target.partial = true;
  target.warnings.add(warning);
}

function getErrorCode(error: unknown): string {
  if (typeof error === 'object' && error !== null && 'code' in error) {
    return String((error as { code: unknown }).code);
  }
  return 'unknown error';
}

function comparePaths(left: string, right: string): number {
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function resolvePatternBaseDir(pattern: string): string {
  const wildcardIndex = pattern.search(/[*?]/);
  const prefix = wildcardIndex === -1 ? pattern : pattern.slice(0, wildcardIndex);
  const lastSlash = prefix.lastIndexOf('/');
  const base = lastSlash >= 0 ? prefix.slice(0, lastSlash) : '.';
  return path.resolve(base || '.');
}

function globToRegExp(pattern: string): RegExp {
  const escaped = pattern
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*/g, '::DOUBLE_STAR::')
    .replace(/\*/g, '[^/]*')
    .replace(/\?/g, '.')
    .replace(/::DOUBLE_STAR::/g, '.*');

  return new RegExp(`^${escaped}$`);
}

function hasWildcard(value: string): boolean {
  return value.includes('*') || value.includes('?');
}

function toPosix(value: string): string {
  return value.replace(/\\/g, '/');
}
