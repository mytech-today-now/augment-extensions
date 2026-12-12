import { spawn } from 'child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'fs';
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
const RACE_PRELOAD = join(REPOSITORY_ROOT, 'tests', 'helpers', 'extensions-config-race-preload.cjs');
const temporaryProjects: string[] = [];

function createProject(modules: Array<Record<string, unknown>>): { project: string; barrier: string } {
  const project = mkdtempSync(join(tmpdir(), 'augx-config-race-'));
  temporaryProjects.push(project);
  const augmentDirectory = join(project, '.augment');
  const barrier = join(project, 'race-barrier');
  mkdirSync(augmentDirectory);
  mkdirSync(barrier);
  writeFileSync(join(augmentDirectory, 'extensions.json'), JSON.stringify({
    version: '1.0.0',
    modules,
    settings: { retained: true },
    projectData: { source: 'race-fixture' }
  }, null, 2));
  return { project, barrier };
}

function startCli(args: string[], project: string, barrier: string): Promise<CommandResult> {
  return new Promise((resolveResult) => {
    const configPath = join(project, '.augment', 'extensions.json');
    const child = spawn(process.execPath, ['--require', RACE_PRELOAD, TSX_CLI, SOURCE_CLI, ...args], {
      cwd: project,
      env: {
        ...process.env,
        AUGX_RACE_CONFIG_PATH: configPath,
        AUGX_RACE_BARRIER_PATH: barrier,
        AUGX_RACE_BARRIER_THRESHOLD: '2',
        FORCE_COLOR: '0'
      },
      stdio: ['ignore', 'pipe', 'pipe']
    });

    let stdout = '';
    let stderr = '';
    const timeout = setTimeout(() => child.kill(), 30000);
    child.stdout.setEncoding('utf8').on('data', (chunk: string) => { stdout += chunk; });
    child.stderr.setEncoding('utf8').on('data', (chunk: string) => { stderr += chunk; });
    child.on('error', (error) => {
      clearTimeout(timeout);
      resolveResult({ stdout, stderr: `${stderr}${error.message}`, exitCode: 1 });
    });
    child.on('close', (exitCode) => {
      clearTimeout(timeout);
      resolveResult({ stdout, stderr, exitCode: exitCode ?? 1 });
    });
  });
}

function runConcurrent(args: [string[], string[]], project: string, barrier: string): Promise<CommandResult[]> {
  return Promise.all(args.map((commandArgs) => startCli(commandArgs, project, barrier)));
}

function readConfig(project: string): { modules: Array<Record<string, unknown>>; settings: unknown; projectData: unknown } {
  return JSON.parse(readFileSync(join(project, '.augment', 'extensions.json'), 'utf8'));
}

afterEach(() => {
  for (const projectPath of temporaryProjects.splice(0)) {
    if (existsSync(projectPath)) rmSync(projectPath, { recursive: true, force: true });
  }
});

describe('extensions config transaction concurrency', () => {
  vi.setConfig({ testTimeout: 60000 });

  it('retains two distinct links from the same initially empty fixture', async () => {
    const { project, barrier } = createProject([]);
    const results = await runConcurrent([
      ['link', 'coding-standards/typescript'],
      ['link', 'coding-standards/python']
    ], project, barrier);

    expect(results.map((result) => result.exitCode)).toEqual([0, 0]);
    const config = readConfig(project);
    expect(config.modules.map((module) => module.name).sort()).toEqual([
      'coding-standards/python',
      'coding-standards/typescript'
    ]);
    expect(config.settings).toEqual({ retained: true });
    expect(config.projectData).toEqual({ source: 'race-fixture' });
  });

  it('serializes a link with unlink and preserves a valid serial state', async () => {
    const visualDesign = JSON.parse(readFileSync(
      join(REPOSITORY_ROOT, 'augment-extensions', 'visual-design', 'module.json'),
      'utf8'
    )) as { version: string };
    const { project, barrier } = createProject([
      { name: 'visual-design', version: visualDesign.version, type: 'themes' }
    ]);
    const results = await runConcurrent([
      ['link', 'coding-standards/typescript'],
      ['unlink', 'visual-design']
    ], project, barrier);

    expect(results.map((result) => result.exitCode)).toEqual([0, 0]);
    const config = readConfig(project);
    expect(config.modules).toEqual([
      expect.objectContaining({ name: 'coding-standards/typescript' })
    ]);
    expect(JSON.parse(readFileSync(join(project, '.augment', 'extensions.json'), 'utf8'))).toMatchObject({
      modules: expect.any(Array)
    });
  });

  it('serializes a link with module update and preserves both mutations', async () => {
    const pythonSource = JSON.parse(readFileSync(
      join(REPOSITORY_ROOT, 'augment-extensions', 'coding-standards', 'python', 'module.json'),
      'utf8'
    )) as { version: string };
    const { project, barrier } = createProject([
      { name: 'coding-standards/python', version: '0.0.0', type: 'coding-standards' }
    ]);
    const results = await runConcurrent([
      ['link', 'coding-standards/typescript'],
      ['update', '--module', 'coding-standards/python']
    ], project, barrier);

    expect(results.map((result) => result.exitCode)).toEqual([0, 0]);
    const config = readConfig(project);
    expect(config.modules).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: 'coding-standards/python', version: pythonSource.version }),
      expect.objectContaining({ name: 'coding-standards/typescript' })
    ]));
  });
});
