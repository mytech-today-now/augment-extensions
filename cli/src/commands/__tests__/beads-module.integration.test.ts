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
  moduleMatchesSearch,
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
const id = 'workflows/beads';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function beadsModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Beads workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx beads '));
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

  it('discovers one canonical manifest and validates its metadata, inventory, documentation, and count', () => {
    const module = beadsModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/task-graph')).toBe(false);
    expect(module.metadata).toMatchObject({
      name: 'beads', displayName: 'Beads Workflow', version: '1.0.0', type: 'workflows',
      augment: { category: 'workflows' },
    });
    expect(moduleMatchesSearch(module, id)).toBe(true);
    for (const term of ['BeAdS', 'task tracking', 'issues', 'dependencies', 'task graph']) {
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
    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'augment-extensions', 'workflows', 'mcp', 'templates', 'beads.md'), 'utf8'))
      .toContain('augment-extensions/workflows/beads/');

    for (const file of manifest.files) {
      const text = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(text).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('lists, searches, shows, and validates the module through CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of ['BEADS', 'task tracking', 'issues', 'dependencies', 'task graph']) {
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
    expect(output()).toContain('# Beads Workflow');
    log.mockClear();
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, missing declared files, and unsafe GUI assets', () => {
    expect(validateModuleMetadata({ ...manifest, tags: 'beads' }).valid).toBe(false);

    const copiedModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx beads invalid module '));
    try {
      fs.cpSync(modulePath, copiedModule, { recursive: true });
      fs.writeFileSync(path.join(copiedModule, 'module.json'), JSON.stringify({
        ...manifest,
        files: [...manifest.files, 'rules/missing.md'],
        guiAssets: [...manifest.guiAssets, '../outside.md'],
      }));
      const validation = validateModuleStructure(copiedModule);
      expect(validation.valid).toBe(false);
      expect(validation.errors.some((error: string) => error.includes('rules/missing.md'))).toBe(true);
      expect(validation.errors.some((error: string) => error.includes('../outside.md'))).toBe(true);

      const unsafeModule = {
        ...beadsModule(),
        path: copiedModule,
        metadata: { ...manifest, guiAssets: [...manifest.guiAssets, '../outside.md'] },
      } as ReturnType<typeof beadsModule>;
      expect(getGuiModuleAssets(unsafeModule)).not.toContain('../outside.md');
      expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets.slice().sort());
    } finally {
      fs.rmSync(copiedModule, { recursive: true, force: true });
    }
  });

  it('searches and browses the real GUI assets, then links while preserving sibling configuration', async () => {
    const module = beadsModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: id }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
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
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain('Beads Workflow');
      expect(output()).toContain('Linking module: workflows/beads');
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

  it('preserves a link on cancellation and unlinks only Beads after confirmation', async () => {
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
