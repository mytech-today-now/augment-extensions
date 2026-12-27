import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'examples/agent-harness';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
const harness = require(path.join(modulePath, 'examples', 'agent-harness.cjs'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };
const tick = String.fromCharCode(96);

function agentHarnessModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function fileInventory(root: string, current: string = root): string[] {
  return fs.readdirSync(current, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(current, entry.name);
    if (entry.isDirectory()) return fileInventory(root, entryPath);
    return [path.relative(root, entryPath).split(path.sep).join('/')];
  }).sort();
}

describe('agent-harness examples module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const readConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx agent-harness '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [sibling],
      settings: { preserve: true },
      custom: { source: 'fixture' }
    }));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical ID and validates aligned metadata, assets, documentation, and count', () => {
    const module = agentHarnessModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const diskFiles = fileInventory(modulePath);
    const declaredFiles = listModuleFiles(modulePath)
      .map(file => file.relativePath.split(path.sep).join('/'))
      .sort();

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'agent-harness',
      displayName: 'Agent Harness Example',
      description: manifest.description,
      version: '1.0.0',
      type: 'examples',
      tags: manifest.tags
    });
    expect(manifest.description).toBe(
      'Minimal, deterministic agent harness with bounded loops, validated contracts, and dependency graph (pairs with workflows/agent-engineering).'
    );
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      category: manifest.augment.category,
      compatibility: manifest.compatibility,
      tags: manifest.tags,
      characterCount: manifest.augment.characterCount,
      guiAssets: manifest.guiAssets
    });
    expect(metadata.files).toEqual({ rules: [], examples: ['agent-harness.cjs'] });

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(diskFiles);
    expect(manifest.files.slice().sort()).toEqual(declaredFiles);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);

    for (const query of [id, 'agent-harness', 'contracts', 'bounded-loops', 'dependency-graphs']) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }
    for (const asset of manifest.guiAssets) {
      const resolution = resolveModuleFilePath(modulePath, asset);
      expect(resolution.path).not.toBeNull();
      expect(fs.readFileSync(resolution.path as string, 'utf8').length).toBeGreaterThan(0);
    }
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain('\u2014');
    }

    const maintainedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const readme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    expect(generateModulesCatalog()).toContain(tick + id + tick);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(maintainedCatalog).toContain('<code>' + id + '</code>');
    expect(maintainedCatalog).toContain(manifest.augment.characterCount.toLocaleString('en-US'));
    expect(readme).toContain('Examples (5)');
    expect(readme).toContain('<code>' + id + '</code>');
  });

  it('rejects malformed inventories, missing assets, unknown assets, and path traversal', () => {
    const malformed = validateModuleMetadata({ ...manifest, tags: 'agents' });
    expect(malformed.valid).toBe(false);
    expect(malformed.errors).toContain('tags must be an array');

    const unsafe = validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] });
    expect(unsafe.valid).toBe(false);
    expect(unsafe.errors).toContain('guiAssets[0] must stay within the module: ../outside.md');
    const traversal = resolveModuleFilePath(modulePath, '../README.md');
    expect(traversal.path).toBeNull();
    expect('error' in traversal ? traversal.error : '')
      .toBe('File not found: path is outside the selected module');
    expect(resolveModuleFilePath(modulePath, 'examples/not-declared.cjs').path).toBeNull();

    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx agent-harness invalid '));
    try {
      fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify({
        ...manifest,
        files: manifest.files.concat('examples/missing.cjs')
      }));
      const structure = validateModuleStructure(fixture);
      expect(structure.valid).toBe(false);
      expect(structure.errors.join('\n')).toContain('examples/missing.cjs');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('lists, searches, shows, and validates the module through CLI commands', async () => {
    const module = agentHarnessModule();
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    await searchCommand('dependency-graphs', {});
    expect(output()).toContain('Module: ' + id);
    expect(output().split('Module: ' + id)).toHaveLength(2);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'examples' });
    log.mockClear();

    for (const asset of manifest.guiAssets) {
      const expected = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      await showModuleCommand(id, asset, { format: 'text' } as any);
      expect(output()).toContain(expected);
      log.mockClear();
    }

    await validateCommand(id, {});
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('All validations passed');
    expect(module.fullName).toBe(id);
  });

  it('validates contracts and bounds retries at the smallest, default, and maximum limits', () => {
    expect(harness.DEFAULT_MAX_ATTEMPTS).toBe(3);
    expect(harness.MAX_ATTEMPTS).toBe(5);

    const retry = harness.runTask({ id: 'repair', input: 'sample', strategy: 'repair-once' });
    expect(retry).toMatchObject({ ok: true, status: 'succeeded', attempts: 2 });
    expect(retry.history.map((entry: any) => entry.code)).toEqual(['candidate_not_accepted', 'accepted']);
    expect(retry.output.result).toBe('accepted: sample');

    const smallest = harness.runTask({ id: 'first', input: 'sample', strategy: 'accept-first', maxAttempts: 1 });
    expect(smallest).toMatchObject({ ok: true, attempts: 1 });
    const largest = harness.runTask({ id: 'largest', input: 'sample', strategy: 'always-reject', maxAttempts: 5 });
    expect(largest).toMatchObject({ ok: false, status: 'failed', attempts: 5 });
    expect(largest.history).toHaveLength(5);

    for (const maxAttempts of [0, -1, 1.5, 6, '2', null]) {
      const invalid = harness.runTask({
        id: 'invalid-limit',
        input: 'sample',
        strategy: 'accept-first',
        maxAttempts
      });
      expect(invalid).toMatchObject({ ok: false, status: 'rejected', attempts: 0, history: [] });
      expect(invalid.error).toMatchObject({ type: 'task_contract', code: 'invalid_attempt_limit' });
    }
    expect(() => harness.validateTask({ id: 'bad', input: 7, strategy: 'accept-first' }))
      .toThrow(harness.HarnessContractError);
    expect(harness.runTask({ id: 'bad', input: '', strategy: 'accept-first' }))
      .toMatchObject({ status: 'rejected', attempts: 0, error: { code: 'invalid_input' } });
    expect(harness.runTask({ id: 'bad id', input: 'sample', strategy: 'accept-first' }))
      .toMatchObject({ status: 'rejected', attempts: 0, error: { code: 'invalid_identifier' } });
    expect(harness.validateOutput({ taskId: 'other', attempt: 1, result: 'accepted: x' }, 'expected', 1))
      .toBe('invalid_output');
    expect(harness.validateOutput({ taskId: 'expected', attempt: 1, result: '' }, 'expected', 1))
      .toBe('invalid_output');
  });

  it('returns bounded structured handler failures without exposing exception text', () => {
    const result = harness.runTask({ id: 'throws', input: 'sample', strategy: 'throw', maxAttempts: 2 });
    expect(result).toMatchObject({
      ok: false,
      status: 'failed',
      attempts: 2,
      error: { type: 'attempt_limit', code: 'handler_error' }
    });
    expect(result.history).toHaveLength(2);
    expect(JSON.stringify(result)).not.toContain('controlled handler failure');
  });

  it('uses a stable topological order and blocks dependents while continuing independent work', () => {
    const graph = {
      tasks: [
        { id: 'review', input: 'review', strategy: 'accept-first', dependsOn: ['draft'] },
        { id: 'archive', input: 'archive', strategy: 'accept-first', dependsOn: ['review'] },
        { id: 'notes', input: 'notes', strategy: 'accept-first' },
        { id: 'draft', input: 'draft', strategy: 'accept-first' }
      ]
    };
    const first = harness.runGraph(graph);
    const second = harness.runGraph(graph);
    expect(first).toEqual(second);
    expect(first).toMatchObject({
      ok: true,
      status: 'succeeded',
      plan: ['draft', 'notes', 'review', 'archive'],
      executionOrder: ['draft', 'notes', 'review', 'archive']
    });
    expect(first.results.every((result: any) => result.ok)).toBe(true);

    const failed = harness.runGraph({
      tasks: [
        { id: 'child', input: 'child', strategy: 'accept-first', dependsOn: ['fails'] },
        { id: 'independent', input: 'other', strategy: 'accept-first' },
        { id: 'fails', input: 'reject', strategy: 'always-reject', maxAttempts: 2 }
      ]
    });
    expect(failed).toMatchObject({
      ok: false,
      status: 'failed',
      plan: ['fails', 'child', 'independent'],
      executionOrder: ['fails', 'independent']
    });
    expect(failed.results.map((result: any) => result.status)).toEqual(['failed', 'blocked', 'succeeded']);
    expect(failed.results[1]).toMatchObject({
      taskId: 'child',
      attempts: 0,
      error: { type: 'dependency_failure', code: 'dependency_failed', dependencyId: 'fails' }
    });
  });

  it('rejects invalid graph identifiers, edges, cycles, and limits before running tasks', () => {
    const invalidGraphs = [
      {
        code: 'duplicate_task_id',
        tasks: [
          { id: 'same', input: 'one', strategy: 'accept-first' },
          { id: 'same', input: 'two', strategy: 'accept-first' }
        ]
      },
      {
        code: 'unknown_dependency',
        tasks: [{ id: 'node', input: 'one', strategy: 'accept-first', dependsOn: ['missing'] }]
      },
      {
        code: 'self_dependency',
        tasks: [{ id: 'node', input: 'one', strategy: 'accept-first', dependsOn: ['node'] }]
      },
      {
        code: 'dependency_cycle',
        tasks: [
          { id: 'alpha', input: 'one', strategy: 'accept-first', dependsOn: ['beta'] },
          { id: 'beta', input: 'two', strategy: 'accept-first', dependsOn: ['alpha'] }
        ]
      },
      {
        code: 'invalid_attempt_limit',
        tasks: [{ id: 'bad-limit', input: 'one', strategy: 'accept-first', maxAttempts: 8 }]
      }
    ];

    for (const invalid of invalidGraphs) {
      const result = harness.runGraph({ tasks: invalid.tasks });
      expect(result).toMatchObject({
        ok: false,
        status: 'rejected',
        error: { code: invalid.code },
        plan: [],
        executionOrder: [],
        results: []
      });
    }
  });

  it('browses, links, and unlinks through the GUI while preserving user files and config', async () => {
    const assets = getGuiModuleAssets(agentHarnessModule());
    let selectionPromptCount = 0;
    await session([
      { action: 'search' },
      { searchTerm: id },
      { linkNow: false },
      { viewDetails: true },
      { moduleId: id },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' },
      { selectedModules: [id] },
      { confirm: true },
      { asset: 'manage' },
      { selectedModules: [] },
      { confirm: true },
      { asset: 'back' },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        selectionPromptCount += 1;
        expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        if (selectionPromptCount === 1) {
          expect(readConfig().modules.some((item: any) => item.name === id)).toBe(false);
        }
        if (selectionPromptCount === 2) {
          expect(readConfig().modules.some((item: any) => item.name === id)).toBe(true);
        }
      }
    });

    expect(selectionPromptCount).toBe(2);
    expect(readConfig().modules).toEqual([sibling]);
    expect(readConfig().settings).toEqual({ preserve: true });
    expect(readConfig().custom).toEqual({ source: 'fixture' });
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8'))
      .toBe('# Keep this file\n');
    expect(output()).toContain('ID: ' + id);
    for (const asset of assets) {
      expect(output()).toContain(fs.readFileSync(path.join(modulePath, asset), 'utf8'));
    }
  });
});
