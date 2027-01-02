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
const id = 'workflows/secure-sdlc';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function secureSdlcModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

function copyDirectory(source: string, destination: string): void {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const sourcePath = path.join(source, entry.name);
    const destinationPath = path.join(destination, entry.name);
    if (entry.isDirectory()) copyDirectory(sourcePath, destinationPath);
    else fs.copyFileSync(sourcePath, destinationPath);
  }
}

describe('Secure SDLC workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx secure sdlc '));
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

  it('discovers one workflow and validates its metadata, inventory, documentation, policy limits, and count', () => {
    const module = secureSdlcModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'secure-sdlc', displayName: 'Secure SDLC Workflow', version: '1.0.0', type: 'workflows',
    });
    expect(manifest.augment.category).toBe('workflows');
    expect(filterModulesForGui([module])).toEqual([module]);
    for (const query of [
      id, 'secure SDLC', 'software development lifecycle security',
      'operational feedback',
    ]) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }
    expect(moduleMatchesSearch(module, 'no-such-secure-sdlc-query-zz')).toBe(false);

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
    expect(readAsset('README.md')).toContain('workflows/threat-modeling');
    expect(readAsset('README.md')).toContain('workflows/vulnerability-management');
    expect(readAsset('rules/01-requirements-and-planning.md')).toContain('observable');
    expect(readAsset('rules/02-design-and-risk-analysis.md')).toContain('unverified');
    expect(readAsset('rules/04-testing-and-verification.md')).toContain('retest');
    expect(readAsset('rules/05-release-and-deployment.md')).toContain('candidate artifact');
    expect(readAsset('rules/06-operations-and-feedback.md')).toContain('future');
    expect(readAsset('examples/synthetic-callback-lifecycle.md')).toContain('fictional teaching example');
    expect(readAsset('examples/security-lifecycle-record-template.md')).toContain('Unanswered questions');
    expect(readAsset('rules/00-index.md')).toContain('not proof');

    const generatedCatalog = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8');
    expect(generatedCatalog).toContain(id);
    expect(cliCatalog).toContain(id);
    expect(cliCatalog).toContain('- **Character Count**: ~' + manifest.augment.characterCount.toLocaleString());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);

    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('uses CLI list, search, detail, static asset, and validation paths', async () => {
    await listCommand({});
    expect(output().split(id).length - 1).toBe(1);
    log.mockClear();

    await searchCommand('security requirements', {});
    expect(output()).toContain('Module: ' + id);
    expect(output().split('Module: ' + id).length - 1).toBe(1);
    log.mockClear();

    await searchCommand('no-such-secure-sdlc-query-zz', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Secure SDLC Workflow');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed GUI metadata and excludes unsafe, missing, and undeclared assets', () => {
    const module = secureSdlcModule();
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

    const omittedFromInventory = 'examples/security-lifecycle-record-template.md';
    const undeclared = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.filter((file: string) => file !== omittedFromInventory),
        guiAssets: [...manifest.guiAssets, omittedFromInventory],
      },
    } as typeof module;
    expect(getGuiModuleAssets(undeclared)).not.toContain(omittedFromInventory);

    const malformedAssets = { ...manifest, guiAssets: 'README.md' };
    expect(validateModuleMetadata(malformedAssets).valid).toBe(false);
    const undeclaredAsset = { ...manifest, files: manifest.files.filter((file: string) => file !== 'rules/03-implementation.md') };
    expect(validateModuleMetadata(undeclaredAsset).valid).toBe(false);

    const missingModulePath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx secure sdlc missing '));
    try {
      copyDirectory(modulePath, missingModulePath);
      fs.rmSync(path.join(missingModulePath, 'rules', '03-implementation.md'));
      const missingFileResult = validateModuleStructure(missingModulePath);
      expect(missingFileResult.valid).toBe(false);
      expect(missingFileResult.errors.join('\n')).toContain('Declared file is missing or resolves outside the module');
    } finally {
      fs.rmSync(missingModulePath, { recursive: true, force: true });
    }
  });

  it('browses safe assets and preserves cancelled, linked, and unlinked GUI state', async () => {
    const module = secureSdlcModule();
    const assets = getGuiModuleAssets(module);
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'secure SDLC' }, { linkNow: false }, { viewDetails: true },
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
      expect(output()).toContain('Linking module: ' + id);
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
      expect(output()).toContain('Unlinking module: ' + id);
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
      expect(output()).toContain('Linking module: ' + existingId);

      log.mockClear();
      await session([
        { action: 'browse-modules' }, { moduleId: existingId }, { asset: 'manage' },
        { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
      ]);
      expect(output()).toContain('Unlinking module: ' + existingId);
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
