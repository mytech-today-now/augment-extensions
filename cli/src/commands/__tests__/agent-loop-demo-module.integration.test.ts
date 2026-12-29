import * as childProcess from 'child_process';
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
const id = 'examples/agent-loop-demo';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
const harness = require(path.join(modulePath, 'examples', 'agent-loop-demo.cjs'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };
const tick = String.fromCharCode(96);

function agentLoopDemoModule() {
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

describe('agent-loop-demo examples module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const readConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx agent-loop-demo '));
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

  it('discovers, validates, searches, documents, and declares the module assets', () => {
    const module = agentLoopDemoModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const diskFiles = fileInventory(modulePath);
    const declaredFiles = listModuleFiles(modulePath)
      .map(file => file.relativePath.split(path.sep).join('/'))
      .sort();

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'agent-loop-demo',
      displayName: 'Agent Loop Demo',
      description: 'Small, deterministic bounded-loop agent that shows harness patterns, contract validation, and graceful failure.',
      version: '1.0.0',
      type: 'examples',
      tags: manifest.tags
    });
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
    expect(metadata.files).toEqual({ rules: [], examples: ['agent-loop-demo.cjs'] });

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

    for (const query of [id, 'agent-loop', 'bounded-loop', 'runtime-contracts', 'graceful-failure']) {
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
    expect(readme).toContain('Examples (7)');
    expect(readme).toContain('<code>' + id + '</code>');
  });

  it('lists, searches, shows, and validates the module through CLI commands', async () => {
    const module = agentLoopDemoModule();
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    await searchCommand('graceful-failure', {});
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

  it('completes at the scripted turn and returns the same result for repeated valid input', () => {
    const input = { goal: 'prepare a local outline', completeAt: 2, maxIterations: 3 };
    const first = harness.runAgent(input);
    const second = harness.runAgent(input);

    expect(harness.DEFAULT_MAX_ITERATIONS).toBe(3);
    expect(harness.MAX_ITERATIONS).toBe(5);
    expect(first).toEqual(second);
    expect(Object.keys(first).sort()).toEqual(['answer', 'error', 'ok', 'status', 'steps', 'stopReason']);
    expect(first).toMatchObject({
      ok: true,
      status: 'succeeded',
      stopReason: 'completed',
      answer: 'Completed: prepare a local outline',
      error: null
    });
    expect(first.steps.map((step: any) => step.decision)).toEqual(['continue', 'complete']);
    expect(first.steps.map((step: any) => step.iteration)).toEqual([1, 2]);
    expect(Object.keys(first.steps[0]).sort()).toEqual(['content', 'decision', 'iteration', 'outcome']);
  });

  it('stops at the configured minimum or maximum and reports exhaustion as failure', () => {
    const minimum = harness.runAgent({ goal: 'one turn', completeAt: 2, maxIterations: 1 });
    expect(minimum).toMatchObject({
      ok: false,
      status: 'failed',
      stopReason: 'max_iterations',
      answer: null,
      error: { type: 'loop_exhausted', code: 'max_iterations' }
    });
    expect(minimum.steps).toHaveLength(1);

    const maximum = harness.runAgent({ goal: 'five turns', completeAt: 6, maxIterations: 5 });
    expect(maximum.status).toBe('failed');
    expect(maximum.stopReason).toBe('max_iterations');
    expect(maximum.steps).toHaveLength(5);
    expect(maximum.steps.every((step: any) => step.decision === 'continue')).toBe(true);
  });

  it('rejects malformed input and configuration before invoking an agent', () => {
    const agent = jest.fn(() => ({ iteration: 1, decision: 'complete', content: 'done' }));
    const invalidInputs = [
      { goal: '', completeAt: 1 },
      { goal: 'goal', completeAt: 0 },
      { goal: 'goal', completeAt: 1, maxIterations: 6 },
      { goal: 'goal', completeAt: 1, unsupported: true },
      null
    ];

    for (const input of invalidInputs) {
      const result = harness.runAgent(input, agent);
      expect(result).toMatchObject({ ok: false, status: 'rejected', stopReason: 'invalid_input', steps: [], answer: null });
    }
    expect(agent).not.toHaveBeenCalled();
    expect(harness.runAgent({ goal: 'valid', completeAt: 1 }, null))
      .toMatchObject({ status: 'rejected', stopReason: 'invalid_agent', error: { code: 'invalid_agent' } });
  });

  it('rejects malformed agent responses immediately without reporting success', () => {
    const malformedResponses = [
      (request: any) => ({ iteration: request.iteration + 1, decision: 'complete', content: 'done' }),
      (request: any) => ({ iteration: request.iteration, decision: 'finish', content: 'done' }),
      (request: any) => ({ iteration: request.iteration, decision: 'complete', content: 'done', extra: true }),
      (request: any) => ({ iteration: request.iteration, decision: 'complete', content: '' })
    ];

    for (const agent of malformedResponses) {
      const call = jest.fn(agent);
      const result = harness.runAgent({ goal: 'validate a response', completeAt: 1, maxIterations: 5 }, call);
      expect(result).toMatchObject({
        ok: false,
        status: 'failed',
        stopReason: 'invalid_response',
        answer: null,
        error: { type: 'agent_contract', code: 'invalid_response' }
      });
      expect(result.steps).toHaveLength(1);
      expect(call).toHaveBeenCalledTimes(1);
    }
  });

  it('contains expected agent errors in a bounded structured result', () => {
    const result = harness.runAgent(
      { goal: 'handle a local error', completeAt: 1, maxIterations: 5 },
      () => { throw new Error('private fixture detail'); }
    );

    expect(result).toMatchObject({
      ok: false,
      status: 'failed',
      stopReason: 'agent_error',
      answer: null,
      error: { type: 'agent_execution', code: 'agent_error' }
    });
    expect(result.steps).toHaveLength(1);
    expect(JSON.stringify(result)).not.toContain('private fixture detail');
  });

  it('runs the deterministic offline demo and exposes every representative result', () => {
    const script = path.join(modulePath, 'examples', 'agent-loop-demo.cjs');
    const stdout = childProcess.execFileSync(process.execPath, [script], { encoding: 'utf8' });
    const result = JSON.parse(stdout);

    expect(result).toEqual(harness.createDemoOutput());
    expect(Object.keys(result)).toEqual(['completed', 'exhausted', 'invalidInput', 'invalidResponse', 'agentError']);
    expect(result.completed.status).toBe('succeeded');
    expect(result.exhausted).toMatchObject({ status: 'failed', stopReason: 'max_iterations' });
    expect(result.invalidInput).toMatchObject({ status: 'rejected', stopReason: 'invalid_input' });
    expect(result.invalidResponse).toMatchObject({ status: 'failed', stopReason: 'invalid_response' });
    expect(result.agentError).toMatchObject({ status: 'failed', stopReason: 'agent_error' });
  });

  it('browses, links, and unlinks through the GUI while preserving sibling configuration and files', async () => {
    const assets = getGuiModuleAssets(agentLoopDemoModule());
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
