import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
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

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/lua';
const pythonId = 'coding-standards/python';
const perlId = 'coding-standards/perl';
const securityId = 'domain-rules/security';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const pythonLink = { name: pythonId, version: '1.0.0', pinnedAt: 'keep-python', custom: 1 };
const perlLink = { name: perlId, version: '1.0.0', pinnedAt: 'keep-perl', custom: 2 };
const unrelatedLink = { name: securityId, version: '0.8.0', custom: 'preserve' };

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

describe('Lua coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx lua standards '));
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

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void, expectedError?: string) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (expectedError) expect(errors.mock.calls.flat().join('\n')).toContain(expectedError);
    else expect(errors).not.toHaveBeenCalled();
  }

  it('keeps canonical identity, grouped inventories, version, compatibility, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const count = calculateModuleCharacterCount(modulePath);
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'lua-standards',
      displayName: 'Lua Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      language: 'lua',
      dependencies: [],
      compatibility: {
        standardLua: expect.stringContaining('Lua 5.4 and 5.5'),
        luaJit: expect.stringContaining('Lua 5.1 API and ABI'),
        luau: expect.stringContaining('Out of scope'),
      },
      augment: { category: 'coding-standards', language: 'lua', priority: 'high' },
    });
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'language', 'tags', 'dependencies', 'compatibility']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility).toEqual(manifest.compatibility);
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
    expect(metadata.files.documentation).toEqual(['CHANGELOG.md', 'README.md', 'VERSION', 'sources.md']);
    expect(metadata.files.metadata).toEqual(['metadata.json', 'module.json']);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.characterCount).toBe(count);
    expect(manifest.augment.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);

    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
  });

  it('searches the canonical id, display name, description, and actual tags exactly once', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();
    const queries = [id, 'lua-standards', 'Lua Coding Standards', 'LuaJIT', 'lua-programming', 'lua-c-api'];

    for (const term of queries) {
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id)).toHaveLength(2);
      log.mockClear();
    }

    expect(moduleMatchesSearch(module, 'fortran')).toBe(false);
    await searchCommand('Fortran', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    const unusualTags = { ...module, metadata: { ...module.metadata, tags: ['lua+5.4'] } };
    expect(validateModuleMetadata({ ...manifest, tags: ['lua+5.4'] }).valid).toBe(true);
    expect(validateModuleMetadata({ ...manifest, tags: ['', 'lua+5.4'] }).valid).toBe(false);
    expect(moduleMatchesSearch(unusualTags, 'lua+5.4')).toBe(true);
    expect(moduleMatchesSearch({ ...module, metadata: { ...module.metadata, tags: [] } }, 'no-such-lua-term')).toBe(false);
  });

  it('shows canonical metadata and validates the module through CLI commands', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('07-security-and-untrusted-code.md');
    await showModuleCommand(id, 'examples/catalog.lua', { format: 'text', noCache: true });
    expect(output()).toContain('function Catalog.new(records)');
    await showModuleCommand(id, 'rules/07-security-and-untrusted-code.md', { format: 'text', noCache: true });
    expect(output()).toContain('Removing a few global names does not by itself create a secure sandbox');
    await validateCommand(id, {});
    expect(output()).not.toContain('Validation failed');
    expect(output()).toContain('Character count matches declaration');
  });

  it('rejects malformed inventories, unsafe paths, missing files, and failed lookups without changing links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'lua' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'tags must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.lua'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.lua');
    expect(validateModuleMetadata({ ...manifest, files: ['C:\\outside.lua'] }).errors)
      .toContain('files[0] must stay within the module: C:\\outside.lua');
    expect(validateModuleMetadata({ ...manifest, files: ['examples\\catalog.lua'] }).valid).toBe(true);

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx lua invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx lua missing asset '));
    try {
      const copy = path.join(damaged, 'module');
      fs.cpSync(modulePath, copy, { recursive: true });
      fs.rmSync(path.join(copy, 'examples/catalog.lua'));
      expect(validateModuleStructure(copy).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/catalog.lua');

      const moduleJson = path.join(copy, 'module.json');
      const brokenManifest = JSON.parse(fs.readFileSync(moduleJson, 'utf8'));
      brokenManifest.files = ['rules'];
      fs.writeFileSync(moduleJson, JSON.stringify(brokenManifest));
      expect(validateModuleStructure(copy).errors).toContain('Declared path is not a file: rules');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../../README.md' }, { action: 'exit' },
    ], undefined, 'Asset is unavailable in this module');
    expect(read()).toEqual(initial);
  });

  it('searches, selects, inspects, and browses every declared GUI asset as static content', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    const childProcess = require('child_process') as typeof import('child_process');
    const declaredAssets = manifest.files.filter((file: string) => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    const before = fs.readFileSync(configPath, 'utf8');
    let categoryChoices: string[] = [];
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected Lua content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected Lua content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected Lua content execution'); });

    try {
      expect(assets).toEqual(declaredAssets);
      expect(assets).not.toContain('module.json');
      expect(assets).not.toContain('../README.md');
      await showModuleCommand(id, 'README.md', { format: 'text', secure: false, noCache: true });
      expect(output()).toContain('# Lua Coding Standards');
      log.mockClear();

      const answers: Record<string, unknown>[] = [
        { action: 'search' }, { searchTerm: 'lua-standards' }, { linkNow: false },
        { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
        ...assets.filter((asset: string) => asset !== 'README.md').map((asset: string) => ({ asset })),
        { asset: 'back' }, { action: 'browse-coding-standards' }, { moduleId: id },
        { asset: 'back' }, { action: 'exit' },
      ];
      await session(answers, questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        const choice = moduleQuestion?.choices.find((item: any) => item.value === id);
        if (choice) expect(choice.name).toContain('Lua Coding Standards');
        if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((item: any) => item.value);
      });

      for (const text of [
        'ID: ' + id, 'Manifest name: lua-standards', 'Available version: 1.0.0',
        'Category: coding-standards', 'LuaJIT', 'Luau', 'Lua 5.5',
        '# Project Baselines and Organization', '# Security and Untrusted Code',
        'function Catalog.new(records)', 'local input <close> = handle',
      ]) expect(output()).toContain(text);
      expect(categoryChoices).toContain(id);
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
      expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });

  it('links and unlinks repeatedly while preserving unrelated pinned records and settings', async () => {
    const initial = read();

    await session([
      { action: 'search' }, { searchTerm: 'lua-standards' }, { linkNow: true },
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
      { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([pythonId, perlId, unrelatedLink.name]);
    expect(read().modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(read().modules.find((record: any) => record.name === perlId)).toEqual(perlLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual(initial.modules);
    expect(read().settings).toEqual(initial.settings);
    expect(output()).toContain('Cancelled.');
  });
});
