import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand } from '../link';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkCommand } from '../unlink';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const childProcess = require('child_process') as typeof import('child_process');

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/data-protection';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function dataProtectionModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Data Protection Lifecycle Workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = () => ({
    version: 'fixture', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx data protection workflow '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.chdir(repository);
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

  it('discovers one canonical module and validates metadata, files, assets, links, and character count', () => {
    const module = dataProtectionModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'data-protection-workflow', displayName: 'Data Protection Lifecycle Workflow', version: '1.0.0',
      type: 'workflows', augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });
    for (const term of [
      id, manifest.displayName, 'data-protection-workflow', 'data classification', 'data flows',
      'control verification', 'suspected data leak', 'privacy workflow',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'unrelated keyword')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(files).size).toBe(files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => files.includes(asset))).toBe(true);
    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    for (const file of files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file.replace(/\\/g, '/')), destination);
        const contained = resolveContainedPath(modulePath, relative);
        expect(contained).toBeTruthy();
        expect(fs.statSync(contained as string).isFile()).toBe(true);
      }
      expect(content).not.toMatch(/[\u2013\u2014]/);
    }

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const requirement of [
      'approved scheme', 'accountable', 'record the gap', 'do not invent', 'data flows', 'minimiz',
      'derived data', 'backups', 'third parties', 'prompts', 'embeddings', 'tenant', 'least privilege',
      'encryption', 'redaction', 'safe logging', 'deletion', 'exception', 'residual risk',
      'not verified', 'negative tests', 'authorized', 'containment', 'evidence', 'privacy',
      'legal', 'notification', 'do not delay',
    ]) expect(rules).toContain(requirement);
    expect(rules).toContain('if no authorized owner can be identified');
    expect(rules).toContain('if the scheme or owner is unavailable');
    expect(rules).toContain('test permitted and denied access');
    expect(rules).not.toContain('this module determines legal obligations');

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples).toContain('FABRICATED');
    expect(examples).toContain('DEMO-704');
    expect(examples).toContain('not verified');
    expect(examples).toContain('negative access test confirms');
    expect(examples).toContain('backup deletion behavior has not been checked');
    expect(examples).toMatch(/do not paste secrets/i);
    expect(examples).not.toMatch(/https?:\/\/|api[_-]?key:|password:/i);

    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('lists, searches, displays, and validates through the existing CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'data classification', 'control verification', 'suspected data leak']) {
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`).length - 1).toBe(1);
      log.mockClear();
    }

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Data Protection Lifecycle Workflow');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed inventories and excludes missing or out-of-module GUI paths', () => {
    const module = dataProtectionModule();
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

    const malformed = {
      ...module,
      metadata: { ...module.metadata, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...module.metadata,
        files: [...manifest.files, '../README.md', 'examples/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'not-listed.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();
  });

  it('browses every declared asset as static text, cancels a link, then links and unlinks safely', async () => {
    const assets = getGuiModuleAssets(dataProtectionModule());
    let selectionCount = 0;
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'suspected data leak' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) {
          selectionCount += 1;
          const state = read();
          const expectedLinkedState = [false, false, true][selectionCount - 1];
          expect(state.modules.some((entry: { name: string }) => entry.name === id)).toBe(expectedLinkedState);
          expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        }
      });

      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      expect(output()).toContain(`Linking module: ${id}`);
      expect(output()).toContain(`Unlinking module: ${id}`);
      expect(selectionCount).toBe(3);
      for (const asset of assets) {
        const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        expect(output()).toContain(assetText.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
      }
      expect(read()).toEqual(originalState());
      expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });

  it('links and unlinks through CLI commands without changing unrelated configuration', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: manifest.version, type: 'workflows' }),
      ]);
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read()).toEqual(originalState());
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
