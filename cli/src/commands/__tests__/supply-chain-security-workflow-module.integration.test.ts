import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  loadModule,
  moduleMatchesSearch,
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/supply-chain-security';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function supplyChainModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

describe('Software Supply-Chain Security workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpiedFunction<typeof console.log>;
  let errors: jest.SpiedFunction<typeof console.error>;

  const originalState = () => ({
    version: 'fixture',
    modules: [sibling],
    settings: { preserve: true },
    custom: { source: 'supply-chain fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx supply-chain security '));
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

  it('discovers one canonical module with complete metadata, content, and contained GUI assets', () => {
    const module = supplyChainModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const declaredFiles = manifest.files as string[];
    const actualFiles = listModuleFiles(modulePath).map(file => file.relativePath.replace(/\\/g, '/')).sort();

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'supply-chain-security',
      displayName: 'Software Supply-Chain Security Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [
      id, manifest.displayName, 'software supply chain', 'SBOM', 'SPDX', 'CycloneDX',
      'build provenance', 'artifact signing', 'dependency scanning', 'vendor risk',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'supply-chain sécurité')).toBe(false);
    const unicodeMetadata = { ...manifest, tags: [...manifest.tags, 'supply-chain sécurité'] };
    expect(moduleMatchesSearch({ ...module, metadata: unicodeMetadata }, 'supply-chain sécurité')).toBe(true);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(declaredFiles.slice().sort()).toEqual(actualFiles);
    expect(new Set(declaredFiles).size).toBe(declaredFiles.length);
    expect(new Set(manifest.guiAssets).size).toBe(manifest.guiAssets.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => declaredFiles.includes(asset))).toBe(true);
    expect(actualFiles.filter(file => file.endsWith('.md')).sort()).toEqual(manifest.guiAssets.slice().sort());

    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }

    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);
    const contents = declaredFiles.filter((file: string) => file.endsWith('.md'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8'));
    const combined = contents.join('\n').toLowerCase();
    expect(combined).not.toMatch(/[\u2013\u2014]/);
    for (const requirement of [
      'sbom', 'resolved inputs', 'signer identity', 'direct and transitive',
      'vendor', 'accountable owner', 'expiry', 'unavailable', 'escalation',
    ]) expect(combined).toContain(requirement);
    expect(contents.join('\n')).not.toMatch(/AKIA[0-9A-Z]{16}|BEGIN (RSA|OPENSSH|EC) PRIVATE KEY|gh[pousr]_[A-Za-z0-9]{20,}|sk-[A-Za-z0-9]{20,}/);

    const optionalMetadata = { ...manifest };
    delete optionalMetadata.tags;
    delete optionalMetadata.dependencies;
    delete optionalMetadata.files;
    delete optionalMetadata.guiAssets;
    delete optionalMetadata.augment;
    expect(validateModuleMetadata(optionalMetadata)).toMatchObject({ valid: true, errors: [] });
    expect(filterModulesForGui([{ ...module, metadata: optionalMetadata } as typeof module])).toHaveLength(1);
  });

  it('lists, searches, displays, and validates through canonical CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    await searchCommand('software supply chain', {});
    expect(output()).toContain('Module: ' + id);
    expect(output().split('Module: ' + id).length - 1).toBe(1);
    log.mockClear();

    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8').trim().slice(0, 40));
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata and missing assets without exposing them as usable GUI content', () => {
    const module = supplyChainModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, type: 'unsupported-type' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, manifest.files[0]] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['not-listed.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

    const invalidGuiModule = { ...module, metadata: { ...manifest, guiAssets: 'README.md' } } as unknown as typeof module;
    expect(filterModulesForGui([invalidGuiModule])).toEqual([]);

    const missingAssetModule = {
      ...module,
      metadata: {
        ...manifest,
        files: [...manifest.files, '../README.md', 'examples/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'not-listed.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(missingAssetModule)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const incompleteModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx supply-chain missing asset '));
    try {
      fs.mkdirSync(path.join(incompleteModule, 'rules'));
      fs.writeFileSync(path.join(incompleteModule, 'README.md'), '# Fixture\n');
      fs.writeFileSync(path.join(incompleteModule, 'module.json'), JSON.stringify({
        ...manifest,
        files: ['README.md', 'module.json', 'rules/missing.md'],
        guiAssets: ['README.md', 'rules/missing.md'],
      }));
      expect(validateModuleStructure(incompleteModule).errors)
        .toContain('Declared file is missing or resolves outside the module: rules/missing.md');
    } finally {
      fs.rmSync(incompleteModule, { recursive: true, force: true });
    }

    const malformedModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx supply-chain malformed manifest '));
    try {
      fs.writeFileSync(path.join(malformedModule, 'module.json'), '{ invalid json');
      expect(validateModuleStructure(malformedModule).valid).toBe(false);
      expect(loadModule(malformedModule)).toBeNull();
    } finally {
      fs.rmSync(malformedModule, { recursive: true, force: true });
    }
  });

  it('browses every declared asset and repeats link and unlink without changing consumer files', async () => {
    const assets = getGuiModuleAssets(supplyChainModule());
    let selectionCount = 0;
    await session([
      { action: 'search' }, { searchTerm: 'software supply chain' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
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
        expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        expect(read().modules.some((entry: { name: string }) => entry.name === id)).toBe(selectionCount % 2 === 0);
      }
    });

    expect(selectionCount).toBe(4);
    expect(output()).toContain('Found ');
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Purpose: ' + manifest.description);
    expect(output().split('Linking module: ' + id).length - 1).toBe(2);
    expect(output().split('Unlinking module: ' + id).length - 1).toBe(2);
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(output()).toContain(content.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
    }
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('cancels blank GUI search without changing the existing link set', async () => {
    await session([{ action: 'search' }, { searchTerm: '   ' }, { action: 'exit' }]);
    expect(output()).toContain('Cancelled.');
    expect(read()).toEqual(originalState());
  });
});
