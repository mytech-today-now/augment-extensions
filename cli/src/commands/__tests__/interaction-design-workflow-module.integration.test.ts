import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand, linkModule } from '../link';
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
const id = 'workflows/interaction-design';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function interactionDesignModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('Interaction Design workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx interaction design '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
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

  it('discovers one canonical module with complete metadata, inventory, documentation, and catalog entries', () => {
    const module = interactionDesignModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'interaction-design',
      displayName: 'Interaction Design Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [id, manifest.displayName, 'interaction states', 'micro-interactions', 'keyboard interaction']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
    expect(moduleMatchesSearch(module, 'unrelated strawberry query')).toBe(false);
    expect(moduleMatchesSearch(module, 'workflows/interaction-design/extra')).toBe(false);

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
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8').toLowerCase()).join('\n');
    for (const requirement of [
      'observable condition', 'transition', 'guard', 'recovery', 'disabled', 'pending',
      'confirmation', 'undo', 'reduced motion', 'keyboard', 'focus', 'screen reader',
      'stale', 'duplicate', 'concurrent', 'product requirements', 'not verified',
    ]) expect(rules).toContain(requirement);
    expect(rules).toContain('do not invent');
    expect(rules).not.toContain('claim conformance');

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8').toLowerCase()).join('\n');
    for (const requirement of [
      'fictional', 'successful', 'request fails', 'recoverable', 'dismiss', 'undo', 'cancel', 'slow',
      'acceptance checks', 'product inputs still required',
    ]) expect(examples).toContain(requirement);
    expect(examples).not.toMatch(/api[_-]?key:|password:/i);

    const generatedCatalog = generateModulesCatalog();
    expect(generatedCatalog).toContain('- **Module**: `' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generatedCatalog);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain('`' + id + '`');
    const rootReadme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    const moduleCatalog = rootReadme.slice(
      rootReadme.indexOf('## Module Catalog'), rootReadme.indexOf('## Per-Tool Consumer Notes'),
    );
    const catalogIds = [...moduleCatalog.matchAll(/\(<code>([^<]+)<\/code>\)/g)]
      .map(match => match[1]).sort();
    expect(catalogIds).toEqual(discoverModules().map(candidate => candidate.fullName).sort());
    expect(moduleCatalog).toContain('This inventory covers all ' + discoverModules().length + ' module manifests');
  });

  it('lists, searches, displays, and validates through the existing CLI behavior', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'interaction design', 'micro-interactions', 'keyboard interaction']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }

    await searchCommand('', {});
    expect(output()).toContain('Module: ' + id);
    expect(output().split('Module: ' + id).length - 1).toBe(1);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'examples/interaction-specification-template.md', { format: 'text' } as any);
    expect(output()).toContain('# Interaction Specification Template');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('Validation passed with warnings');
  });

  it('rejects incomplete metadata and missing files and excludes unsafe or undeclared assets', () => {
    const module = interactionDesignModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

    const optionalFields = { ...manifest };
    delete optionalFields.tags;
    delete optionalFields.dependencies;
    delete optionalFields.files;
    delete optionalFields.guiAssets;
    expect(validateModuleMetadata(optionalFields)).toMatchObject({ valid: true, errors: [] });

    const missingContent = fs.mkdtempSync(path.join(os.tmpdir(), 'augx interaction missing '));
    try {
      fs.writeFileSync(path.join(missingContent, 'module.json'), JSON.stringify(manifest));
      fs.writeFileSync(path.join(missingContent, 'README.md'), '# Incomplete fixture\n');
      fs.mkdirSync(path.join(missingContent, 'rules'));
      fs.writeFileSync(path.join(missingContent, 'rules', '00-index.md'), '# Fixture\n');
      const missingResult = validateModuleStructure(missingContent);
      expect(missingResult.valid).toBe(false);
      expect(missingResult.errors.some(error => error.includes('Declared file is missing'))).toBe(true);
    } finally {
      fs.rmSync(missingContent, { recursive: true, force: true });
    }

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

  it('browses static assets and safely cancels, links, and unlinks through the GUI', async () => {
    const assets = getGuiModuleAssets(interactionDesignModule());
    let selectionCount = 0;
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'interaction states' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) {
          selectionCount += 1;
          const isLinked = read().modules.some((entry: { name: string }) => entry.name === id);
          expect(isLinked).toBe([false, false, true][selectionCount - 1]);
          expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        }
      });

      expect(selectionCount).toBe(3);
      expect(output()).toContain('ID: ' + id);
      expect(output()).toContain('Purpose: ' + manifest.description);
      expect(output()).toContain('Linking module: ' + id);
      expect(output()).toContain('Unlinking module: ' + id);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        expect(output()).toContain(content.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
      }
      expect(read()).toEqual(originalState());
      expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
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

  it('links repeatedly and unlinks without losing unrelated project configuration', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      await linkCommand(id, {});
      expect(read().modules.filter((entry: { name: string }) => entry.name === id)).toHaveLength(1);
      expect(read().modules[0]).toEqual(sibling);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
  });

  it('reports malformed consumer configuration without changing its file or handwritten rules', async () => {
    const malformed = '{"version":"fixture","modules":[\n';
    fs.writeFileSync(configPath, malformed);
    await expect(linkModule(id, {}, project)).rejects.toThrow(/Invalid extensions config|Invalid JSON/);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(malformed);
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
  });
});
