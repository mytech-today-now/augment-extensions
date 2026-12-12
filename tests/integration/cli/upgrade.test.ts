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
const LATEST_VISUAL_DESIGN_VERSION = (JSON.parse(readFileSync(
  join(REPOSITORY_ROOT, 'augment-extensions', 'visual-design', 'module.json'),
  'utf8'
)) as { version: string }).version;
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
      latestVersion: LATEST_VISUAL_DESIGN_VERSION,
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
      newVersion: LATEST_VISUAL_DESIGN_VERSION,
      configUpdated: true
    });
    expect(json.compatibility.errors).toContain(
      'Unable to determine current Augment version; compatibility cannot be verified'
    );

    const persisted = JSON.parse(readFileSync(configPath, 'utf8'));
    expect(persisted.modules[0]).toMatchObject({
      name: 'visual-design',
      version: LATEST_VISUAL_DESIGN_VERSION,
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
      currentVersion: LATEST_VISUAL_DESIGN_VERSION,
      latestVersion: LATEST_VISUAL_DESIGN_VERSION,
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
      latestVersion: LATEST_VISUAL_DESIGN_VERSION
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
      .toBe(LATEST_VISUAL_DESIGN_VERSION);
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

describe('augx update consumer integration', () => {
  vi.setConfig({ testTimeout: 30000 });

  it.each([80, 120] as const)(
    'preserves explicit pins, updates eligible links, and reports outcomes at %i columns',
    (columns) => {
      const pythonSource = JSON.parse(readFileSync(
        join(REPOSITORY_ROOT, 'augment-extensions', 'coding-standards', 'python', 'module.json'),
        'utf8'
      )) as { version: string };
      const javaSource = JSON.parse(readFileSync(
        join(REPOSITORY_ROOT, 'augment-extensions', 'coding-standards', 'java', 'module.json'),
        'utf8'
      )) as { version: string };
      const pinnedRecord = {
        name: 'coding-standards/python',
        version: '0.0.0',
        type: 'coding-standards',
        description: 'Explicitly selected older version',
        pinnedAt: 'keep-this-pin',
        custom: { source: 'project', retained: true }
      };
      const unpinnedRecord = {
        name: 'coding-standards/java',
        version: '0.0.0',
        type: 'coding-standards',
        description: 'Old Java description',
        custom: 'preserve-this'
      };
      const project = createProject([pinnedRecord, unpinnedRecord]);
      const configPath = join(project, '.augment', 'extensions.json');

      const bulk = runSourceCli(['update'], project, columns);
      expect(bulk.exitCode).toBe(0);
      expect(bulk.stderr).toBe('');
      expect(bulk.stdout).toContain(
        'Skipped pinned module; use an explicit version-selection command to change it.'
      );
      expect(bulk.stdout).toContain('Updated: 1');
      expect(bulk.stdout).toContain('Skipped pinned: 1');

      const persisted = JSON.parse(readFileSync(configPath, 'utf8'));
      expect(persisted.modules[0]).toEqual(pinnedRecord);
      expect(persisted.modules[1]).toMatchObject({
        name: 'coding-standards/java',
        version: javaSource.version,
        description: expect.any(String),
        custom: 'preserve-this'
      });
      expect(persisted.settings).toEqual({ retained: true });

      const list = runSourceCli(['list', '--linked', '--json'], project, columns);
      expect(list.exitCode).toBe(0);
      const listedModules = JSON.parse(list.stdout) as Array<Record<string, unknown>>;
      expect(listedModules).toEqual(expect.arrayContaining([
        expect.objectContaining({
          name: 'coding-standards/python',
          version: '0.0.0',
          pinnedAt: 'keep-this-pin',
          custom: { source: 'project', retained: true }
        }),
        expect.objectContaining({
          name: 'coding-standards/java',
          version: javaSource.version,
          custom: 'preserve-this'
        })
      ]));

      const shown = runSourceCli(['show', 'linked', '--json'], project, columns);
      expect(shown.exitCode).toBe(0);
      const shownModules = JSON.parse(shown.stdout) as Array<Record<string, unknown>>;
      expect(shownModules).toEqual(expect.arrayContaining([
        expect.objectContaining({ name: 'coding-standards/python', version: '0.0.0' }),
        expect.objectContaining({ name: 'coding-standards/java', version: javaSource.version })
      ]));

      const beforeTargeted = readFileSync(configPath, 'utf8');
      const targeted = runSourceCli(['update', '--module', 'python-standards'], project, columns);
      expect(targeted.exitCode).toBe(0);
      expect(targeted.stdout).toContain('Skipped pinned: 1');
      expect(targeted.stdout).toContain(
        'Skipped pinned module; use an explicit version-selection command to change it.'
      );
      expect(readFileSync(configPath, 'utf8')).toBe(beforeTargeted);

      const noOp = runSourceCli(['update'], project, columns);
      expect(noOp.exitCode).toBe(0);
      expect(noOp.stdout).toContain('Updated: 0');
      expect(noOp.stdout).toContain('Up to date: 1');
      expect(noOp.stdout).toContain('Skipped pinned: 1');
      expect(readFileSync(configPath, 'utf8')).toBe(beforeTargeted);

      const explicitSelection = runSourceCli([
        'pin', 'python-standards', pythonSource.version
      ], project, columns);
      expect(explicitSelection.exitCode).toBe(0);
      const explicitlyPinned = JSON.parse(readFileSync(configPath, 'utf8')).modules[0];
      expect(explicitlyPinned.version).toBe(pythonSource.version);
      expect(explicitlyPinned.pinnedAt).not.toBe('keep-this-pin');
      expect(typeof explicitlyPinned.pinnedAt).toBe('string');

      const beforeUnknownTarget = readFileSync(configPath, 'utf8');
      const unknownTarget = runSourceCli(['update', '--module', 'missing-module'], project, columns);
      expect(unknownTarget.exitCode).toBe(1);
      expect(unknownTarget.stderr).toContain('Module not found: missing-module');
      expect(readFileSync(configPath, 'utf8')).toBe(beforeUnknownTarget);
    }
  );
});
