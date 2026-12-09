import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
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

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/r';
const pythonId = 'coding-standards/python';
const perlId = 'coding-standards/perl';
const rustId = 'coding-standards/rust';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const pythonLink = { name: pythonId, version: '1.0.0', pinnedAt: 'keep-python', custom: 1 };
const perlLink = { name: perlId, version: '1.0.0', pinnedAt: 'keep-perl', custom: 2 };
const unrelatedLink = { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' };

function selectedModule(canonicalId: string) {
  const module = discoverModules().find(candidate => candidate.fullName === canonicalId);
  if (!module) throw new Error('Missing module: ' + canonicalId);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('R coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx r standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [pythonLink, perlLink, unrelatedLink], settings: { keep: true },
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

  it('keeps identity, grouped inventories, version, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'r-standards',
      displayName: 'R Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      language: 'r',
      augment: { category: 'coding-standards', language: 'r', priority: 'high' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      language: 'r',
      tags: manifest.tags,
      compatibility: manifest.compatibility,
    });
    expect(metadata.compatibility).toEqual(manifest.compatibility);
    expect(metadata.compatibility).not.toHaveProperty('minimumR');
    expect(metadata.files.rules.map((file: string) => 'rules/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => 'examples/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([
      ...metadata.files.rules.map((file: string) => 'rules/' + file),
      ...metadata.files.examples.map((file: string) => 'examples/' + file),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
  });

  it('discovers R once and searches its canonical identity and useful terms', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();

    for (const term of [id, 'R', 'r-standards', 'r-language', 'base-r', 'cran', 'data-import']) {
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id)).toHaveLength(2);
      log.mockClear();
    }
    for (const other of ['coding-standards/react', 'coding-standards/ruby', 'coding-standards/rust']) {
      const candidate = discovered.find(moduleCandidate => moduleCandidate.fullName === other)!;
      expect(moduleMatchesSearch(candidate, id)).toBe(false);
    }
    expect(moduleMatchesSearch(module, 'fortran')).toBe(false);
    await searchCommand('Fortran', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await listCommand({ json: true });
    const listed = JSON.parse(output());
    expect(listed.filter((candidate: any) => candidate.name === id)).toHaveLength(1);
    expect(listed.some((candidate: any) => candidate.name === pythonId)).toBe(true);
    expect(listed.some((candidate: any) => candidate.name === perlId)).toBe(true);
  });

  it('rejects malformed metadata, unsafe paths, missing assets, and failed lookup without changing links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'files must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx r invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx r missing asset '));
    try {
      const copy = path.join(damaged, 'module');
      fs.cpSync(modulePath, copy, { recursive: true });
      fs.rmSync(path.join(copy, 'examples/validated_transform.R'));
      expect(validateModuleStructure(copy).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/validated_transform.R');

      const moduleJson = path.join(copy, 'module.json');
      const brokenManifest = JSON.parse(fs.readFileSync(moduleJson, 'utf8'));
      brokenManifest.files = ['rules'];
      fs.writeFileSync(moduleJson, JSON.stringify(brokenManifest));
      expect(validateModuleStructure(copy).errors).toContain('Declared path is not a file: rules');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    expect(read()).toEqual(initial);
  });

  it('browses every declared README, rule, and example as static GUI content', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    const declaredAssets = manifest.files.filter((file: string) => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    let categoryChoices: string[] = [];
    expect(assets).toEqual(declaredAssets);
    expect(assets).not.toContain('module.json');
    expect(assets).not.toContain('../README.md');

    await showModuleCommand(id, 'README.md', { format: 'text', secure: false, noCache: true });
    expect(output()).toContain('# R Coding Standards');
    log.mockClear();
    await showModuleCommand(id, 'examples/validated_import.R', { format: 'text', secure: false, noCache: true });
    expect(output()).toContain('Language: R');
    log.mockClear();

    const answers: Record<string, unknown>[] = [
      { action: 'browse-coding-standards' }, { moduleId: id },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toEqual(expect.arrayContaining([id, pythonId, perlId, rustId]));
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Manifest name: r-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain('Purpose: ' + manifest.description);
    expect(output()).toContain('is.na(x)');
    expect(output()).toContain('read.delim(');
    expect(output()).toContain('set.seed(2026)');
  });

  it('rejects a forged GUI asset path without exposing outside content or mutating links', async () => {
    const initial = read();
    const answers: Record<string, unknown>[] = [
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../../README.md' }, { action: 'exit' },
    ];
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => answers.shift() as any) };

    await guiCommand({ project }, prompt);

    expect(answers).toEqual([]);
    expect(errors.mock.calls.flat().join('\n')).toContain('Asset is unavailable in this module');
    expect(output()).not.toContain('# Augment Extensions');
    expect(read()).toEqual(initial);
  });

  it('links and unlinks repeatedly while preserving unrelated records and settings', async () => {
    const initial = read();

    await session([
      { action: 'search' }, { searchTerm: 'r-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([pythonId, perlId, unrelatedLink.name, id]);
    expect(read().modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(read().modules.find((record: any) => record.name === perlId)).toEqual(perlLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([pythonId, perlId, unrelatedLink.name]);
    expect(read().modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(read().modules.find((record: any) => record.name === perlId)).toEqual(perlLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([pythonLink, perlLink, unrelatedLink]);
    expect(initial.modules).toEqual([pythonLink, perlLink, unrelatedLink]);
  });

  it('keeps generated and maintained catalogs and specifications synchronized', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const terminalSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'), 'utf8');
    const terminalDeltaPath = path.join(repository, 'openspec', 'changes', 'add-r-coding-standards', 'specs', 'terminal-manager', 'spec.md');
    const terminalDelta = fs.existsSync(terminalDeltaPath) ? fs.readFileSync(terminalDeltaPath, 'utf8') : '';
    const contextSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'automatic-module-context', 'spec.md'), 'utf8');
    const contextDeltaPath = path.join(repository, 'openspec', 'changes', 'add-r-coding-standards', 'specs', 'automatic-module-context', 'spec.md');
    const contextDelta = fs.existsSync(contextDeltaPath) ? fs.readFileSync(contextDeltaPath, 'utf8') : '';
    const canonicalRSpec = path.join(repository, 'openspec', 'specs', 'coding-standards', 'r', 'spec.md');
    const changeRSpec = path.join(repository, 'openspec', 'changes', 'add-r-coding-standards', 'specs', 'coding-standards', 'r', 'spec.md');
    const rSpec = fs.existsSync(canonicalRSpec) ? canonicalRSpec : changeRSpec;
    const tick = String.fromCharCode(96);

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(tick + id + tick);
    expect(curatedCatalog).toContain(tick + id + tick);
    expect(index).toContain('[R Coding Standards](./r/spec.md)');
    expect(fs.readFileSync(rSpec, 'utf8')).toContain('R guidance is accurate');
    expect(terminalSpec + terminalDelta).toContain(tick + id + tick);
    expect(contextSpec + contextDelta).toContain('`.R` or `.r`');
  });
});
