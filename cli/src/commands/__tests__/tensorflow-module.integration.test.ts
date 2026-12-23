import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, loadModule, moduleMatchesSearch,
  validateModuleCategory, validateModuleMetadata, validateModuleStructure, validateProjectAgnostic,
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
const id = 'coding-standards/tensorflow';
const pythonMlAiId = 'coding-standards/python-ml-ai';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: pythonMlAiId, version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function tensorflowModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('TensorFlow coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx tensorflow '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({ version: 'legacy', modules: [sibling], custom: { preserve: true } }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], expectedError?: string) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => {
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (expectedError) expect(errors.mock.calls.flat().join('\n')).toContain(expectedError);
    else expect(errors).not.toHaveBeenCalled();
  }

  it('discovers synchronized metadata, complete inventories, documentation, and canonical character counts', () => {
    const module = tensorflowModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(loadModule(modulePath)?.fullName).toBe(id);
    expect(module.metadata).toMatchObject({
      name: 'tensorflow-standards', displayName: 'TensorFlow Coding Standards', version: '1.0.0',
      type: 'coding-standards', language: 'python', framework: 'tensorflow', dependencies: [],
      augment: { priority: 'high', category: 'coding-standards', language: 'python', framework: 'tensorflow' },
    });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'language', 'framework', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility).toEqual({ ...manifest.compatibility, augmentMinVersion: '1.0.0' });
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([...metadata.files.documentation, ...metadata.files.metadata].sort())
      .toEqual(manifest.files.filter((file: string) => !file.startsWith('rules/') && !file.startsWith('examples/')).sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);
  });

  it.each(['TensorFlow', 'tensorflow-standards', 'Keras', 'tf.data', 'deep-learning', 'deep learning', id])(
    'lists and finds the canonical module through CLI discovery for %s', async query => {
      await listCommand({ json: true });
      expect(output()).toContain(id);
      log.mockClear();
      expect(moduleMatchesSearch(tensorflowModule(), query)).toBe(true);
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('TensorFlow Coding Standards');
      expect(output().split(`Module: ${id}`).length - 1).toBe(1);
      expect(moduleMatchesSearch(tensorflowModule(), pythonMlAiId)).toBe(false);
    }
  );

  it('keeps framework and general Python ML search results distinct', async () => {
    await searchCommand('deep learning', {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).toContain(`Module: ${pythonMlAiId}`);
    expect(output().split(`Module: ${id}`).length - 1).toBe(1);
    expect(output().split(`Module: ${pythonMlAiId}`).length - 1).toBe(1);
    log.mockClear();

    await searchCommand('Python ML', {});
    expect(output()).toContain(`Module: ${pythonMlAiId}`);
    expect(output()).not.toContain(`Module: ${id}`);
  });

  it('shows framework rules and local examples, then passes canonical module validation', async () => {
    await showCommand(id, { json: true });
    expect(output()).toContain(id);
    log.mockClear();
    await showModuleCommand(id, 'rules/04-tf-data-pipelines.md', { format: 'text', noCache: true });
    expect(output()).toContain('prefetch');
    log.mockClear();
    await showModuleCommand(id, 'examples/synthetic_regression.py', { format: 'text', noCache: true });
    expect(output()).toContain('train_and_round_trip');
    log.mockClear();
    await validateCommand(id, {});
    expect(output()).not.toContain('Validation failed');
    expect(output()).toContain('Character count matches declaration');
    expect(output()).not.toContain('README.md missing Usage section');
    expect(output()).not.toContain('README.md missing Installation or Setup section');
    expect(fs.readFileSync(path.join(modulePath, 'examples/requirements.txt'), 'utf8').trim()).toBe('tensorflow==2.16.1');
  });

  it('shows maintained catalogs and browses declared assets as static content', async () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain('[**TensorFlow Coding Standards**]');
    expect(fs.readFileSync(path.join(repository, 'openspec/specs/coding-standards/README.md'), 'utf8')).toContain(`\`${id}\``);
    const before = fs.readFileSync(configPath, 'utf8');
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      const module = tensorflowModule();
      const assets = getGuiModuleAssets(module);
      expect(assets).toEqual(manifest.files.filter((file: string) => file === 'README.md' ||
        file === 'sources.md' || /^(rules|examples)\//.test(file)).sort());
      await session([
        { action: 'browse-coding-standards' }, { moduleId: id },
        ...assets.map((asset: string) => ({ asset })), { asset: 'back' }, { action: 'exit' },
      ]);
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain('Manifest name: tensorflow-standards');
      expect(output()).toContain('# TensorFlow Coding Standards');
      expect(output()).toContain('tf.data');
      expect(output()).toContain('tensorflow.org');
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

  it('rejects unsafe or undeclared GUI assets and preserves configuration', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] }).errors)
      .toContain('guiAssets[0] must stay within the module: ../outside.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['missing.md'] }).errors)
      .toContain('guiAssets[0] must be declared in files: missing.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['C:\\outside.md'] }).errors)
      .toContain('guiAssets[0] must stay within the module: C:\\outside.md');
    await session([
      { action: 'browse-coding-standards' }, { moduleId: id }, { asset: 'examples/missing.py' }, { action: 'exit' },
    ], 'Asset is unavailable in this module');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('links and unlinks through GUI and CLI while preserving unrelated project configuration', async () => {
    await session([
      { action: 'search' }, { searchTerm: 'TensorFlow' }, { linkNow: true }, { selectedModules: [id] }, { confirm: true },
      { action: 'browse-coding-standards' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    expect(fs.existsSync(path.join(project, '.augx-decision'))).toBe(false);
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((module: any) => module.name === id)).toEqual([expect.objectContaining({
      name: id, version: '1.0.0', type: 'coding-standards',
    })]);
    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
  });

  it('rejects malformed module metadata and detects project-specific paths', () => {
    const fixture = path.join(project, 'fixture');
    fs.mkdirSync(fixture);
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'tensorflow' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'tags must be an array',
    ]));
    expect(validateModuleCategory({ ...tensorflowModule(), metadata: { ...tensorflowModule().metadata, type: 'workflows' } }).valid).toBe(false);
    const source = path.join(project, 'source');
    fs.mkdirSync(source);
    fs.writeFileSync(path.join(source, 'sample.py'), 'ROOT = "C:\\\\Users\\\\example\\\\project"\n');
    expect(validateProjectAgnostic(source).warnings).toContain('Potential hardcoded path in sample.py: C:\\');
  });
});
