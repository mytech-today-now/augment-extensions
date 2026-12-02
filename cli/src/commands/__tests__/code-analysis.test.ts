import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { codeAnalysisCommand } from '../code-analysis';

function writeFixture(root: string, relativePath: string, contents: string): string {
  const filePath = path.join(root, relativePath);
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, contents, 'utf-8');
  return filePath;
}

function getLoggedOutput(spy: jest.SpyInstance): string {
  return spy.mock.calls.map((call) => call.map(String).join(' ')).join('\n');
}

function getJsonOutput(spy: jest.SpyInstance): Record<string, unknown> {
  const jsonLine = spy.mock.calls
    .map((call) => String(call[0]))
    .find((line) => line.trimStart().startsWith('{'));

  if (!jsonLine) {
    throw new Error('Expected JSON output from code-analysis command');
  }

  return JSON.parse(jsonLine) as Record<string, unknown>;
}

function posixPath(value: string): string {
  return value.replace(/\\/g, '/');
}

describe('code-analysis command', () => {
  let fixtureRoot: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;
  let processExitSpy: jest.SpyInstance;

  beforeEach(() => {
    fixtureRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-code-analysis-'));
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
    processExitSpy = jest.spyOn(process, 'exit').mockImplementation(() => undefined as never);
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    processExitSpy.mockRestore();
    fs.rmSync(fixtureRoot, { recursive: true, force: true });
  });

  it('emits a real pattern issue for duplicated function bodies', async () => {
    const filePath = writeFixture(
      fixtureRoot,
      'patterns/repeated.ts',
      [
        'export function firstHelper(input: string) {',
        '  const trimmed = input.trim();',
        '  return trimmed.toUpperCase();',
        '}',
        '',
        'export function secondHelper(input: string) {',
        '  const trimmed = input.trim();',
        '  return trimmed.toUpperCase();',
        '}',
        ''
      ].join('\n')
    );

    await codeAnalysisCommand({
      file: filePath,
      type: 'patterns',
      severity: 'low',
      format: 'json'
    });

    expect(processExitSpy).not.toHaveBeenCalled();

    const output = getJsonOutput(consoleLogSpy);
    const result = output as {
      summary: { filesAnalyzed: number; issuesFound: number };
      issues: unknown[];
      patterns?: unknown[];
    };

    expect(result.summary.filesAnalyzed).toBe(1);
    expect(result.summary.issuesFound).toBeGreaterThan(0);
    expect(result.issues.length).toBeGreaterThan(0);
    expect(Array.isArray(result.patterns)).toBe(true);
    expect((result.patterns ?? []).length).toBeGreaterThan(0);
  });

  it('keeps a safe file clean in patterns mode', async () => {
    const filePath = writeFixture(
      fixtureRoot,
      'patterns/safe.ts',
      [
        'export function firstHelper(input: string) {',
        '  return input.trim().toUpperCase();',
        '}',
        '',
        'export function secondHelper(input: string) {',
        '  return input.trim().toLowerCase();',
        '}',
        ''
      ].join('\n')
    );

    await codeAnalysisCommand({
      file: filePath,
      type: 'patterns',
      severity: 'low',
      format: 'json'
    });

    expect(processExitSpy).not.toHaveBeenCalled();

    const output = getJsonOutput(consoleLogSpy);
    const result = output as {
      summary: { filesAnalyzed: number; issuesFound: number };
      issues: unknown[];
      patterns?: unknown[];
    };

    expect(result.summary.filesAnalyzed).toBe(1);
    expect(result.summary.issuesFound).toBe(0);
    expect(result.issues).toHaveLength(0);
    expect(result.patterns).toEqual([]);
  });

  it('keeps complexity analysis behavior intact', async () => {
    const filePath = writeFixture(
      fixtureRoot,
      'complexity/complex.ts',
      [
        'export function complex(value: number) {',
        '  if (value > 0) {}',
        '  if (value > 1) {}',
        '  if (value > 2) {}',
        '  if (value > 3) {}',
        '  if (value > 4) {}',
        '  if (value > 5) {}',
        '  if (value > 6) {}',
        '  if (value > 7) {}',
        '  if (value > 8) {}',
        '  if (value > 9) {}',
        '  if (value > 10) {}',
        '}',
        ''
      ].join('\n')
    );

    await codeAnalysisCommand({
      file: filePath,
      type: 'complexity',
      severity: 'low',
      format: 'text'
    });

    expect(processExitSpy).not.toHaveBeenCalled();

    const output = getLoggedOutput(consoleLogSpy);
    expect(output).toContain('Files Analyzed:    1');
    expect(output).toContain('Issues Found:      1');
    expect(output).toContain("Function 'complex' has high complexity");
  });

  it('keeps security analysis behavior intact', async () => {
    const filePath = writeFixture(
      fixtureRoot,
      'security/insecure-random.ts',
      [
        'export function sample() {',
        '  return Math.random();',
        '}',
        ''
      ].join('\n')
    );

    await codeAnalysisCommand({
      file: filePath,
      type: 'security',
      severity: 'low',
      format: 'text'
    });

    expect(processExitSpy).not.toHaveBeenCalled();

    const output = getLoggedOutput(consoleLogSpy);
    expect(output).toContain('Files Analyzed:    1');
    expect(output).toContain('Issues Found:      1');
    expect(output).toContain('Math.random() is not cryptographically secure');
    expect(output).toContain('Medium:          1');
  });

  it('keeps dependency analysis behavior intact', async () => {
    writeFixture(
      fixtureRoot,
      'dependencies/a.ts',
      [
        "import './b';",
        '',
        'export const a = 1;',
        ''
      ].join('\n')
    );

    writeFixture(
      fixtureRoot,
      'dependencies/b.ts',
      [
        "import './a';",
        '',
        'export const b = 2;',
        ''
      ].join('\n')
    );

    await codeAnalysisCommand({
      dir: path.join(fixtureRoot, 'dependencies'),
      type: 'dependencies',
      severity: 'low',
      format: 'text'
    });

    expect(processExitSpy).not.toHaveBeenCalled();

    const output = getLoggedOutput(consoleLogSpy);
    expect(output).toContain('Files Analyzed:    2');
    expect(output).toContain('Issues Found:      1');
    expect(output).toContain('Circular dependency detected');
    expect(output).toContain('Medium:          1');
  });

  it('prunes vendor, generated, and hidden metadata directories before reading them', async () => {
    const root = path.join(fixtureRoot, 'project');
    writeFixture(root, 'src/app.ts', 'export const sample = Math.random();\n');
    writeFixture(root, 'node_modules/pkg/vendor.ts', 'export const vendor = true;\n');
    writeFixture(root, 'dist/generated.ts', 'export const generated = true;\n');
    writeFixture(root, '.git/metadata.ts', 'export const metadata = true;\n');
    writeFixture(root, '.augment/cache.ts', 'export const cache = true;\n');

    const currentDirectory = process.cwd();
    const readdirSpy = jest.spyOn(fs.promises, 'readdir');
    try {
      await codeAnalysisCommand({
        dir: root,
        type: 'security',
        severity: 'high',
        format: 'json'
      });

      const result = getJsonOutput(consoleLogSpy) as {
        summary: { filesAnalyzed: number };
        issues: unknown[];
        partial?: boolean;
        security?: Array<{ description: string; severity: string }>;
      };
      const readDirectories = readdirSpy.mock.calls.map((call) => path.resolve(String(call[0])));

      expect(result.summary.filesAnalyzed).toBe(1);
      expect(result.issues).toEqual([]);
      expect(result.security?.some((finding) => finding.severity === 'medium')).toBe(true);
      expect(result.partial).toBeUndefined();
      expect(consoleLogSpy.mock.calls).toHaveLength(1);
      expect(readDirectories).not.toContain(path.join(root, 'node_modules'));
      expect(readDirectories).not.toContain(path.join(root, 'dist'));
      expect(readDirectories).not.toContain(path.join(root, '.git'));
      expect(readDirectories).not.toContain(path.join(root, '.augment'));
      expect(process.cwd()).toBe(currentDirectory);
      expect(consoleErrorSpy).toHaveBeenCalled();
    } finally {
      readdirSpy.mockRestore();
    }
  });

  it('applies wildcard matching during traversal and keeps explicit vendor files inspectable', async () => {
    const root = path.join(fixtureRoot, 'glob-project');
    const authored = writeFixture(root, 'src/app/main.ts', 'export const authored = true;\n');
    writeFixture(root, 'dist/app/generated.ts', 'export const generated = true;\n');
    const vendor = writeFixture(root, 'node_modules/pkg/vendor.ts', 'export const vendor = true;\n');
    const pattern = `${posixPath(path.relative(process.cwd(), root))}/**/*.ts`;

    await codeAnalysisCommand({ pattern, type: 'complexity', severity: 'low', format: 'json' });

    const globResult = getJsonOutput(consoleLogSpy) as {
      summary: { filesAnalyzed: number };
      complexity?: Array<{ file: string }>;
    };
    expect(globResult.summary.filesAnalyzed).toBe(1);
    expect(globResult.complexity?.map((entry) => entry.file)).toEqual([authored]);

    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();

    await codeAnalysisCommand({ file: vendor, type: 'complexity', severity: 'low', format: 'json' });

    const explicitResult = getJsonOutput(consoleLogSpy) as {
      summary: { filesAnalyzed: number };
      partial?: boolean;
    };
    expect(explicitResult.summary.filesAnalyzed).toBe(1);
    expect(explicitResult.partial).toBeUndefined();

    consoleLogSpy.mockClear();
    consoleErrorSpy.mockClear();

    await codeAnalysisCommand({
      dir: path.dirname(path.dirname(vendor)),
      type: 'complexity',
      severity: 'low',
      format: 'json'
    });

    const explicitDirectoryResult = getJsonOutput(consoleLogSpy) as {
      summary: { filesAnalyzed: number };
    };
    expect(explicitDirectoryResult.summary.filesAnalyzed).toBe(1);
  });

  it('marks a result partial and stops at the file-count limit', async () => {
    const sourceRoot = path.join(fixtureRoot, 'many-files');
    fs.mkdirSync(sourceRoot, { recursive: true });
    for (let index = 0; index <= 1000; index += 1) {
      fs.writeFileSync(path.join(sourceRoot, `file-${String(index).padStart(4, '0')}.ts`), 'export const value = 1;\n');
    }

    await codeAnalysisCommand({ dir: sourceRoot, type: 'security', severity: 'critical', format: 'text' });

    const output = getLoggedOutput(consoleLogSpy);
    expect(output).toContain('Files Analyzed:    1000');
    expect(output).toContain('Analysis stopped at the configured limit; results are partial.');
    expect(output).toContain('Use --file <path> for a narrower scan, or press Ctrl+C to cancel.');
  });

  it('reports the byte limit in valid JSON for a large single input', async () => {
    const largeFile = path.join(fixtureRoot, 'large.ts');
    fs.writeFileSync(largeFile, '');
    fs.truncateSync(largeFile, 10 * 1024 * 1024 + 1);

    await codeAnalysisCommand({ file: largeFile, type: 'security', severity: 'low', format: 'json' });

    const result = getJsonOutput(consoleLogSpy) as {
      summary: { filesAnalyzed: number };
      partial?: boolean;
      warnings?: string[];
    };
    expect(consoleLogSpy.mock.calls).toHaveLength(1);
    expect(result.summary.filesAnalyzed).toBe(0);
    expect(result.partial).toBe(true);
    expect(result.warnings).toContain('Analysis stopped at the configured limit; results are partial.');
    expect(result.warnings).toContain('Skipped inputs may contain findings; do not treat this as complete security coverage.');
  });

  it('includes partial-result diagnostics in Markdown output', async () => {
    const root = path.join(fixtureRoot, 'markdown-project');
    const linkedTarget = path.join(fixtureRoot, 'markdown-linked-target');
    writeFixture(root, 'src/main.ts', 'export const main = true;\n');
    writeFixture(linkedTarget, 'linked.ts', 'export const linked = true;\n');
    fs.symlinkSync(linkedTarget, path.join(root, 'linked'), process.platform === 'win32' ? 'junction' : 'dir');

    await codeAnalysisCommand({ dir: root, type: 'security', severity: 'low', format: 'markdown' });

    const output = getLoggedOutput(consoleLogSpy);
    expect(output).toContain('# Code Analysis Report');
    expect(output).toContain('## Partial Results');
    expect(output).toContain('Skipped a symlink without following it; results are partial.');
  });

  it('marks unreadable incidental subtrees partial while analyzing readable siblings', async () => {
    const root = path.join(fixtureRoot, 'unreadable-project');
    const unreadable = path.join(root, 'blocked');
    writeFixture(root, 'blocked/hidden.ts', 'export const hidden = true;\n');
    const readable = writeFixture(root, 'src/readable.ts', 'export const readable = true;\n');
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    const readdirSpy = jest.spyOn(fs.promises, 'readdir');
    readdirSpy.mockImplementation((async (directory: fs.PathLike) => {
      if (path.resolve(String(directory)) === unreadable) {
        throw Object.assign(new Error('denied'), { code: 'EACCES' });
      }
      return originalReaddir(directory, { withFileTypes: true });
    }) as unknown as typeof fs.promises.readdir);

    try {
      await codeAnalysisCommand({ dir: root, type: 'security', severity: 'low', format: 'json' });

      const result = getJsonOutput(consoleLogSpy) as {
        summary: { filesAnalyzed: number };
        partial?: boolean;
        warnings?: string[];
      };
      expect(result.summary.filesAnalyzed).toBe(1);
      expect(result.partial).toBe(true);
      expect(result.warnings).toContain('Skipped an unreadable subtree; results are partial.');
      expect(result.warnings?.some((warning) => warning.includes(readable))).toBe(false);
    } finally {
      readdirSpy.mockRestore();
    }
  });

  it('fails clearly when the explicitly requested root cannot be read', async () => {
    const root = path.join(fixtureRoot, 'denied-root');
    fs.mkdirSync(root, { recursive: true });
    const originalReaddir = fs.promises.readdir.bind(fs.promises);
    const readdirSpy = jest.spyOn(fs.promises, 'readdir');
    readdirSpy.mockImplementation((async (directory: fs.PathLike) => {
      if (path.resolve(String(directory)) === root) {
        throw Object.assign(new Error('denied'), { code: 'EACCES' });
      }
      return originalReaddir(directory, { withFileTypes: true });
    }) as unknown as typeof fs.promises.readdir);

    try {
      await codeAnalysisCommand({ dir: root, type: 'security', severity: 'low', format: 'text' });
      expect(processExitSpy).toHaveBeenCalledWith(1);
      expect(getLoggedOutput(consoleErrorSpy)).toContain(`Cannot read explicitly requested analysis root "${root}" (EACCES)`);
    } finally {
      readdirSpy.mockRestore();
    }
  });

  it('keeps selected paths in deterministic order and does not follow directory symlinks', async () => {
    const root = path.join(fixtureRoot, 'ordered-project');
    const linkedTarget = path.join(fixtureRoot, 'linked-target');
    const first = writeFixture(root, 'src/a.ts', 'export const a = 1;\n');
    const nonAscii = writeFixture(root, 'src/naïve.ts', 'export const naive = 1;\n');
    const last = writeFixture(root, 'src/z.ts', 'export const z = 1;\n');
    writeFixture(linkedTarget, 'linked.ts', 'export const linked = true;\n');
    const link = path.join(root, 'linked');
    fs.symlinkSync(linkedTarget, link, process.platform === 'win32' ? 'junction' : 'dir');

    await codeAnalysisCommand({ dir: root, type: 'complexity', severity: 'low', format: 'json' });

    const result = getJsonOutput(consoleLogSpy) as {
      summary: { filesAnalyzed: number };
      partial?: boolean;
      warnings?: string[];
      complexity?: Array<{ file: string }>;
    };
    expect(result.summary.filesAnalyzed).toBe(3);
    expect(result.complexity?.map((entry) => entry.file)).toEqual([first, nonAscii, last]);
    expect(result.complexity?.some((entry) => entry.file.includes('linked-target'))).toBe(false);
    expect(result.partial).toBe(true);
    expect(result.warnings).toContain('Skipped a symlink without following it; results are partial.');
  });
});
