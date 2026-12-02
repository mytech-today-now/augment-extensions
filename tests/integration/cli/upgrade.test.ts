import { spawnSync } from 'child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'fs';
import { tmpdir } from 'os';
import { join, resolve } from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';

interface CommandResult {
  stdout: string;
  stderr: string;
  exitCode: number;
}

const REPOSITORY_ROOT = resolve(__dirname, '../../..');
const SOURCE_CLI = join(REPOSITORY_ROOT, 'cli', 'src', 'cli.ts');
const TSX_CLI = require.resolve('tsx/cli');
const temporaryProjects: string[] = [];

function createProject(modules: Array<Record<string, unknown>>): string {
  const projectPath = mkdtempSync(join(tmpdir(), 'augx-upgrade-integration-'));
  temporaryProjects.push(projectPath);
  mkdirSync(join(projectPath, '.augment'));
  writeFileSync(join(projectPath, '.augment', 'extensions.json'), JSON.stringify({
    version: '1.0.0',
    modules,
    settings: { retained: true }
  }, null, 2));
  writeFileSync(join(projectPath, 'notes.txt'), 'unchanged');
  return projectPath;
}

function runSourceCli(args: string[], cwd: string, columns: 80 | 120): CommandResult {
  const result = spawnSync(process.execPath, [TSX_CLI, SOURCE_CLI, ...args], {
    cwd,
    encoding: 'utf8',
    stdio: ['ignore', 'pipe', 'pipe'],
    timeout: 30000,
    env: { ...process.env, COLUMNS: String(columns), FORCE_COLOR: '0' }
  });

  return {
    stdout: result.stdout ?? '',
    stderr: result.error ? `${result.stderr ?? ''}${result.error.message}` : result.stderr ?? '',
    exitCode: result.status ?? 1
  };
}

function snapshotProject(projectPath: string): Record<string, string> {
  const snapshot: Record<string, string> = {};
  const visit = (directory: string, prefix = '') => {
    for (const entry of readdirSync(directory, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      const relativePath = prefix ? `${prefix}/${entry.name}` : entry.name;
      const absolutePath = join(directory, entry.name);
      if (entry.isDirectory()) {
        visit(absolutePath, relativePath);
      } else if (entry.isFile()) {
        snapshot[relativePath] = readFileSync(absolutePath).toString('base64');
      }
    }
  };
  visit(projectPath);
  return snapshot;
}

afterEach(() => {
  for (const projectPath of temporaryProjects.splice(0)) {
    if (existsSync(projectPath)) rmSync(projectPath, { recursive: true, force: true });
  }
});

describe('augx upgrade consumer integration', () => {
  vi.setConfig({ testTimeout: 30000 });

  it('reports verified JSON persistence, preserves unrelated links, and keeps a repeat byte-stable', () => {
    const project = createProject([
      { name: 'visual-design', version: '0.9.0', pinnedAt: 'keep-pin', custom: 'target' },
      { name: 'workflows/openspec', version: '1.2.3', pinnedAt: 'other-pin', custom: 'untouched' }
    ]);
    const configPath = join(project, '.augment', 'extensions.json');
    const originalManifest = readFileSync(configPath, 'utf8');

    const blocked = runSourceCli(['upgrade', 'visual-design', '--json'], project, 80);
    expect(blocked.exitCode).toBe(1);
    expect(blocked.stderr).toBe('');
    expect(JSON.parse(blocked.stdout)).toMatchObject({
      error: 'Compatibility checks failed',
      currentVersion: '0.9.0',
      latestVersion: '1.0.0',
      compatibility: expect.objectContaining({
        errors: expect.arrayContaining([
          'Unable to determine current Augment version; compatibility cannot be verified'
        ])
      })
    });
    expect(readFileSync(configPath, 'utf8')).toBe(originalManifest);

    const result = runSourceCli(['upgrade', 'visual-design', '--json', '--force'], project, 80);
    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe('');
    const json = JSON.parse(result.stdout);
    expect(json).toMatchObject({
      success: true,
      persisted: true,
      module: 'visual-design',
      previousVersion: '0.9.0',
      newVersion: '1.0.0',
      configUpdated: true
    });
    expect(json.compatibility.errors).toContain(
      'Unable to determine current Augment version; compatibility cannot be verified'
    );

    const persisted = JSON.parse(readFileSync(configPath, 'utf8'));
    expect(persisted.modules[0]).toMatchObject({
      name: 'visual-design',
      version: '1.0.0',
      pinnedAt: 'keep-pin',
      custom: 'target'
    });
    expect(persisted.modules[0].upgradedAt).toEqual(expect.any(String));
    expect(persisted.modules[1]).toEqual({
      name: 'workflows/openspec',
      version: '1.2.3',
      pinnedAt: 'other-pin',
      custom: 'untouched'
    });
    expect(persisted.settings).toEqual({ retained: true });

    const appliedManifest = readFileSync(configPath, 'utf8');
    const repeated = runSourceCli(['upgrade', 'visual-design', '--json', '--force'], project, 120);
    expect(repeated.exitCode).toBe(0);
    expect(repeated.stderr).toBe('');
    expect(JSON.parse(repeated.stdout)).toMatchObject({
      success: true,
      noOp: true,
      currentVersion: '1.0.0',
      latestVersion: '1.0.0',
      configUpdated: false
    });
    expect(readFileSync(configPath, 'utf8')).toBe(appliedManifest);
  });

  it('keeps every project file unchanged during JSON dry-run', () => {
    const project = createProject([
      { name: 'visual-design', version: '0.9.0', pinnedAt: 'keep-pin' },
      { name: 'workflows/openspec', version: '1.2.3' }
    ]);
    const before = snapshotProject(project);

    const result = runSourceCli(['upgrade', 'visual-design', '--json', '--dry-run', '--force'], project, 80);
    expect(result.exitCode).toBe(0);
    expect(result.stderr).toBe('');
    expect(JSON.parse(result.stdout)).toMatchObject({
      dryRun: true,
      persisted: false,
      currentVersion: '0.9.0',
      latestVersion: '1.0.0'
    });
    expect(snapshotProject(project)).toEqual(before);
  });

  it('prints a verified text outcome in the consumer project at 120 columns', () => {
    const project = createProject([{ name: 'visual-design', version: '0.9.0' }]);
    const result = runSourceCli(['upgrade', 'visual-design', '--force'], project, 120);

    expect(result.exitCode).toBe(0);
    expect(result.stdout).toContain('Compatibility Errors:');
    expect(result.stdout).toContain('Successfully upgraded visual-design');
    expect(result.stdout).toContain('Config updated and verified');
    expect(result.stderr).toBe('');
    expect(JSON.parse(readFileSync(join(project, '.augment', 'extensions.json'), 'utf8')).modules[0].version)
      .toBe('1.0.0');
  });

  it.each([80, 120] as const)('shows link-first guidance for an unlinked module at %i columns', (columns) => {
    const project = createProject([]);
    const result = runSourceCli(['upgrade', 'visual-design'], project, columns);

    expect(result.exitCode).toBe(1);
    expect(result.stderr).toContain('Module is not linked in this project');
    expect(result.stderr).toContain('augx link visual-design');
    expect(result.stdout).toBe('');
    expect(JSON.parse(readFileSync(join(project, '.augment', 'extensions.json'), 'utf8')).modules).toEqual([]);
  });
});
