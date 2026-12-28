import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand } from '../link';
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
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/token-budget';
const modulePath = path.join(repository, 'augment-extensions', id);
const repositoryConfigPath = path.join(repository, '.augment', 'extensions.json');
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function tokenBudgetModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Token Budget workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx token budget '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
    }));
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

  it('discovers one canonical manifest and validates metadata, inventories, documentation, and count', () => {
    const module = tokenBudgetModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'token-budget', displayName: 'Token Budget Workflow', version: '1.0.0',
      type: 'workflows', augment: { category: 'workflows' },
    });
    for (const term of [id, 'Token Budget Workflow', 'cost estimation', 'context compaction', 'budget-aware review']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const guidance = manifest.files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    for (const requirement of [
      'Context-window capacity', 'Input-token limit', 'Output-token limit', 'Monetary cost', 'Elapsed time',
      'Tool-call limit', 'safety margin', 'unknown', 'hard limit', 'actual usage', 'private chain-of-thought',
      'plausible high', 'acceptance criteria', 'not run', 'unverified',
    ]) expect(guidance.toLowerCase()).toContain(requirement.toLowerCase());

    const examples = manifest.files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples).toContain('Illustrative fixture only');
    expect(examples).toContain('Actual usage: unknown');
    expect(examples).toContain('Required check: not run');
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain('\u2014');
    }

    expect(generateModulesCatalog()).toContain('- **Module**: `workflows/token-budget`');
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    const maintainedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    expect(maintainedCatalog).toContain('`' + id + '`');
    expect(maintainedCatalog).toContain(manifest.augment.characterCount.toLocaleString('en-US'));
  });

  it('lists, searches, shows, validates, and links through CLI commands in an isolated project', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'Token Budget Workflow', 'cost estimation', 'context compaction']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }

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

    const previousCwd = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
    } finally {
      process.chdir(previousCwd);
    }
    expect(read().modules).toEqual([
      sibling,
      expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' }),
    ]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(findModule('workflows/token-budget-does-not-exist')).toBeNull();
  });

  it('rejects malformed metadata, missing declared files, and unsafe GUI assets', () => {
    expect(validateModuleMetadata({ ...manifest, tags: 'token-budget' }).valid).toBe(false);

    const copiedModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx token budget invalid module '));
    try {
      fs.cpSync(modulePath, copiedModule, { recursive: true });
      const malformed = { ...manifest, files: [...manifest.files, 'rules/missing.md'],
        guiAssets: [...manifest.guiAssets, '../outside.md'] };
      fs.writeFileSync(path.join(copiedModule, 'module.json'), JSON.stringify(malformed));
      const validation = validateModuleStructure(copiedModule);
      expect(validation.valid).toBe(false);
      expect(validation.errors.some((error: string) => error.includes('rules/missing.md'))).toBe(true);
      expect(validation.errors.some((error: string) => error.includes('../outside.md'))).toBe(true);

      const unsafeModule = {
        ...tokenBudgetModule(),
        path: copiedModule,
        metadata: { ...manifest, guiAssets: [...manifest.guiAssets, '../outside.md'] },
      } as ReturnType<typeof tokenBudgetModule>;
      expect(getGuiModuleAssets(unsafeModule)).not.toContain('../outside.md');
      expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets.slice().sort());
    } finally {
      fs.rmSync(copiedModule, { recursive: true, force: true });
    }
  });

  it('searches, browses static assets, and links through the normal GUI workflow', async () => {
    const module = tokenBudgetModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    await session([
      { action: 'search' }, { searchTerm: 'cost estimation' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
    });

    expect(output()).toContain('Found');
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Token Budget Workflow');
    expect(output()).toContain('Linking module: ' + id);
    for (const asset of assets) {
      const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(log.mock.calls.some(([line]) => line === assetText)).toBe(true);
    }
    expect(read().modules).toEqual([
      sibling,
      expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' }),
    ]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });
  });

  it('keeps the link after canceling GUI unlink and removes only this module when confirmed', async () => {
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [sibling, { name: id, version: '1.0.0', type: 'workflows', pinnedAt: 'keep-until-unlink' }],
      settings: { preserve: true },
      custom: { source: 'fixture' },
    }));

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(read().modules.some((entry: any) => entry.name === id)).toBe(true);
    expect(read().modules.find((entry: any) => entry.name === sibling.name)).toEqual(sibling);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });

    log.mockClear();
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });
  });
});
