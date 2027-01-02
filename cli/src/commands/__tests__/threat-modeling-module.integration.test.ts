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
  moduleMatchesSearch,
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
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
const id = 'workflows/threat-modeling';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function threatModelingModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Threat Modeling workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = {
    version: 'legacy', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  };
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx threat modeling '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState));
    fs.mkdirSync(path.join(project, '.augment', 'rules'));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Preserve this file\n');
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

  it('discovers one workflow and validates its metadata, complete inventory, documentation, and count', () => {
    const module = threatModelingModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    for (const existingId of ['workflows/security-review', 'workflows/access-control-review']) {
      const existing = discoverModules().filter(candidate => candidate.fullName === existingId);
      expect(existing).toHaveLength(1);
      expect(filterModulesForGui(existing)).toEqual(existing);
      expect(getGuiModuleAssets(existing[0])).not.toHaveLength(0);
    }
    expect(module.metadata).toMatchObject({
      name: 'threat-modeling', displayName: 'Threat Modeling Workflow', version: '1.0.0', type: 'workflows',
    });
    expect(manifest.augment.category).toBe('workflows');
    expect(filterModulesForGui([module])).toEqual([module]);
    for (const query of [id, 'threat modeling', 'trust boundaries', 'pre-change security review']) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }
    expect(moduleMatchesSearch(module, 'no-such-threat-model-query-zz')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(getGuiModuleAssets(module)).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    for (const asset of manifest.guiAssets) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));

    const readAsset = (asset: string) => fs.readFileSync(path.join(modulePath, asset), 'utf8');
    expect(readAsset('README.md')).toContain('../security-review/README.md');
    expect(readAsset('README.md')).toContain('../access-control-review/README.md');
    expect(readAsset('rules/00-index.md')).toContain('Minimum useful record');
    expect(readAsset('rules/03-threats-and-risk.md')).toContain('confidence');
    expect(readAsset('rules/04-mitigations-and-evidence.md')).toContain('residual risk');
    expect(readAsset('rules/05-record-review-and-maintenance.md')).toContain('not proof of security');
    expect(readAsset('examples/synthetic-webhook-delivery.md')).toContain('not implemented or tested');
    expect(readAsset('examples/threat-model-record-template.md')).toContain('Unanswered questions');

    const generatedCatalog = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8');
    expect(generatedCatalog).toContain(`- **Module**: \`${id}\``);
    expect(cliCatalog).toContain(`- **Module**: \`${id}\``);
    expect(cliCatalog).toContain(`- **Character Count**: ~${manifest.augment.characterCount.toLocaleString()}`);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);

    for (const file of manifest.files) {
      const text = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(text).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('lists, searches, displays, and validates the workflow through CLI command paths', async () => {
    await listCommand({});
    expect(output().split(id).length - 1).toBe(1);
    log.mockClear();

    await searchCommand('trust boundaries', {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output().split(`Module: ${id}`).length - 1).toBe(1);
    log.mockClear();

    await searchCommand('no-such-threat-model-query-zz', {});
    expect(output()).not.toContain(`Module: ${id}`);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Threat Modeling Workflow');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed GUI metadata and excludes unsafe, missing, and undeclared assets', () => {
    const module = threatModelingModule();
    const malformed = {
      ...module,
      metadata: { ...module.metadata, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...module.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const omittedFromInventory = 'examples/threat-model-record-template.md';
    const undeclared = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.filter((file: string) => file !== omittedFromInventory),
        guiAssets: [...manifest.guiAssets, omittedFromInventory],
      },
    } as typeof module;
    expect(getGuiModuleAssets(undeclared)).not.toContain(omittedFromInventory);

    const windowsSeparators = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.map((file: string) => file.replace(/\//g, '\\')),
        guiAssets: manifest.guiAssets.map((file: string) => file.replace(/\//g, '\\')),
      },
    } as typeof module;
    expect(getGuiModuleAssets(windowsSeparators)).toEqual(manifest.guiAssets.slice().sort());
  });

  it('browses safe assets and keeps cancelled, linked, and unlinked GUI operations isolated', async () => {
    const module = threatModelingModule();
    const assets = getGuiModuleAssets(module);
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: id }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
      });
      expect(read()).toEqual(originalState);
      expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Preserve this file\n');

      log.mockClear();
      await session([
        { action: 'link-workflows' }, { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
      ], questions => {
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
      });
      expect(output()).toContain(`Linking module: ${id}`);
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' }),
      ]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Preserve this file\n');

      log.mockClear();
      await session([
        { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
        { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
      ]);
      expect(output()).toContain(`Unlinking module: ${id}`);
      expect(read()).toEqual(originalState);
      expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Preserve this file\n');

      const existingId = 'workflows/security-review';
      log.mockClear();
      await session([
        { action: 'link-workflows' }, { selectedModules: [existingId] }, { confirm: true }, { action: 'exit' },
      ], questions => {
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.filter((choice: any) => choice.value === existingId)).toHaveLength(1);
      });
      expect(read().modules.filter((item: any) => item.name === existingId)).toHaveLength(1);
      expect(output()).toContain(`Linking module: ${existingId}`);

      log.mockClear();
      await session([
        { action: 'browse-modules' }, { moduleId: existingId }, { asset: 'manage' },
        { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
      ]);
      expect(output()).toContain(`Unlinking module: ${existingId}`);
      expect(read()).toEqual(originalState);
      expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Preserve this file\n');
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
});
