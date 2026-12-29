import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  findModule,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/human-in-the-loop';
const modulePath = path.join(repository, 'augment-extensions', id);
const repositoryConfigPath = path.join(repository, '.augment', 'extensions.json');
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const codingSibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };
const workflowSibling = { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'preserved', custom: 8 };

function humanInLoopModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Human-in-the-Loop workflow module integration', () => {
  let project: string;
  let configPath: string;
  let repositoryConfigExisted: boolean;
  let repositoryConfigBefore: Buffer | null;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    repositoryConfigExisted = fs.existsSync(repositoryConfigPath);
    repositoryConfigBefore = repositoryConfigExisted ? fs.readFileSync(repositoryConfigPath) : null;
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx human in the loop '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [codingSibling, workflowSibling],
      settings: { preserve: true },
      custom: { source: 'fixture' },
    }));
    fs.mkdirSync(path.join(project, '.augment', 'rules'));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    try {
      expect(fs.existsSync(repositoryConfigPath)).toBe(repositoryConfigExisted);
      if (repositoryConfigBefore) expect(fs.readFileSync(repositoryConfigPath)).toEqual(repositoryConfigBefore);
    } finally {
      fs.rmSync(project, { recursive: true, force: true });
    }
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

  it('discovers one valid module with complete inventories, useful searches, and aligned guidance', () => {
    const module = humanInLoopModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'human-in-the-loop',
      displayName: 'Human-in-the-Loop Workflow',
      version: '1.0.0',
      type: 'workflows',
      augment: { category: 'workflows' },
    });
    for (const term of [id, manifest.displayName, 'human-in-the-loop', 'escalation', 'approval', 'human judgment']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
    expect(moduleMatchesSearch(module, 'volcano taxonomy')).toBe(false);
    expect(findModule('workflows/human-in-the-loop-does-not-exist')).toBeNull();

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const rules = manifest.files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const requirement of [
      'low impact, reversible', 'materially change', 'deleting', 'migration', 'spending money',
      'silence', 'not consent', 'private chain-of-thought', 'authorized reviewer',
      'higher-priority instructions', 'immediately before', 'retention period',
    ]) expect(rules).toContain(requirement.toLowerCase());

    const template = fs.readFileSync(path.join(modulePath, 'templates/decision-request.md'), 'utf8');
    for (const field of [
      'Proposed action', 'Reason for escalation', 'Confirmed facts', 'Unknowns',
      'Affected resources or parties', 'Options', 'do nothing', 'Material risks and reversibility',
      'Exact authorization requested', 'Deadline or blocking dependency',
    ]) expect(template.toLowerCase()).toContain(field.toLowerCase());

    const scenarios = fs.readFileSync(path.join(modulePath, 'examples/scenarios.md'), 'utf8');
    for (const scenario of [
      'fictional', 'Proceed:', 'Pause:', 'Clarify:', 'reviewer unavailable',
      'does not cover a changed action', 'not a real approval',
    ]) expect(scenarios.toLowerCase()).toContain(scenario.toLowerCase());
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain('\u2014');
    }

    const catalogEntry = '- **Module**: ' + String.fromCharCode(96) + id + String.fromCharCode(96);
    expect(generateModulesCatalog()).toContain(catalogEntry);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(String.fromCharCode(96) + id + String.fromCharCode(96));
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('rejects missing, undeclared, malformed, and path-escaping GUI assets', () => {
    const damagedRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx human in the loop damaged '));
    const damagedModule = path.join(damagedRoot, 'module');
    try {
      fs.cpSync(modulePath, damagedModule, { recursive: true });
      fs.unlinkSync(path.join(damagedModule, 'examples', 'scenarios.md'));
      const missing = validateModuleStructure(damagedModule);
      expect(missing.valid).toBe(false);
      expect(missing.errors).toContain('Declared file is missing or resolves outside the module: examples/scenarios.md');

      const unsafe = validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, '../outside.md'] });
      expect(unsafe.valid).toBe(false);
      expect(unsafe.errors).toContain('guiAssets[10] must stay within the module: ../outside.md');

      const undeclared = validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, 'not-listed.md'] });
      expect(undeclared.valid).toBe(false);
      expect(undeclared.errors).toContain('guiAssets[10] must be declared in files: not-listed.md');

      const module = humanInLoopModule();
      const unsafeGuiModule = {
        ...module,
        metadata: { ...module.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] },
      };
      expect(getGuiModuleAssets(unsafeGuiModule)).toEqual(manifest.guiAssets.slice().sort());
      const malformed = { ...module, metadata: { ...module.metadata, guiAssets: 'README.md' } };
      expect(filterModulesForGui([malformed as unknown as typeof module])).toEqual([]);
    } finally {
      fs.rmSync(damagedRoot, { recursive: true, force: true });
    }
  });

  it('lists, searches, shows, and validates the module through CLI operations', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, manifest.displayName, 'escalation', 'approval']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('volcano taxonomy', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();
    for (const asset of manifest.guiAssets) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(log.mock.calls.some(([line]) => line === assetText)).toBe(true);
      log.mockClear();
    }
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('searches, browses, links, and unlinks through the GUI while preserving fixture state', async () => {
    const module = humanInLoopModule();
    const assets = getGuiModuleAssets(module);
    const original = read();
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');

    await session([
      { action: 'search' }, { searchTerm: 'approval' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) expect(actionQuestion.choices.some((choice: any) => choice.value === 'link-workflows')).toBe(true);
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
    });
    expect(output()).toContain('Found');
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Purpose: ' + manifest.description);
    for (const asset of assets) {
      const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(log.mock.calls.some(([line]) => line === assetText)).toBe(true);
    }
    expect(read()).toEqual(original);

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [id, workflowSibling.name] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(read()).toEqual(original);

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [id, workflowSibling.name] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    expect(read().modules).toEqual([
      codingSibling,
      workflowSibling,
      expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows', description: manifest.description }),
    ]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [workflowSibling.name] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    expect(read()).toEqual(original);
    expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Keep this file\n');
  });
});
