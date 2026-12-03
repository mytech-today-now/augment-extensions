import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, loadModule, moduleMatchesSearch,
  validateModuleCategory, validateModuleMetadata, validateModuleStructure, validateProjectAgnostic
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity })
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/swift';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'keep', custom: 7 };

function swiftModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Swift coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx swift '));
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

  it('discovers a valid canonical module with synchronized inventories and exact recursive counts', () => {
    const module = swiftModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'swift-standards', displayName: 'Swift Coding Standards', version: '1.0.0',
      type: 'coding-standards', language: 'swift', dependencies: [],
      augment: { priority: 'high', category: 'coding-standards', language: 'swift' }
    });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'language', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(module.examples.slice().sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md']);
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8')).toContain(`count is ${count.toLocaleString('en-US')}.`);
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect([...content].every(character => {
        const code = character.charCodeAt(0);
        return [9, 10, 13].includes(code) || (code >= 32 && code <= 126);
      })).toBe(true);
    }
  });

  it.each(['Swift', 'sWiFt-StAnDaRdS', id, 'swiftpm', 'apple-platforms', 'structured-concurrency', 'sendable'])(
    'finds the canonical identity through CLI search for %s', async query => {
    await searchCommand(query, {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).toContain('Swift Coding Standards');
  });

  it('keeps CLI empty search compatible and GUI blank search nonmutating', async () => {
    expect(moduleMatchesSearch(swiftModule(), '')).toBe(true);
    await searchCommand('', {});
    expect(output()).toContain(`Module: ${id}`);
    const before = fs.readFileSync(configPath, 'utf8');
    await session([{ action: 'search' }, { searchTerm: '   ' }, { action: 'exit' }]);
    expect(output()).toContain('Cancelled.');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('shows canonical metadata and static source content and passes the real module validator', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('04-concurrency-and-isolation.md');
    await showModuleCommand(id, 'examples/Inventory.swift', { format: 'text', noCache: true });
    expect(output()).toContain('actor Inventory');
    await validateCommand(id, {});
    expect(output()).not.toContain('Validation failed');
    expect(output()).toContain('Character count matches declaration');
  });

  it('keeps the generated catalog current and exposes Swift in maintained catalogs and inventories', () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    for (const catalog of [generated, fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')]) {
      expect(catalog).toContain('### Swift Coding Standards');
      expect(catalog).toContain(`\`${id}\``);
    }
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain('`swift`');
  });

  it('searches and browses real README, rules and both examples without invoking any subprocess', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const cp = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(cp, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSyncSpy = jest.spyOn(cp, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const exec = jest.spyOn(cp, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      const assets = getGuiModuleAssets(swiftModule());
      expect(assets).toEqual(expect.arrayContaining(['README.md', 'rules/04-concurrency-and-isolation.md',
        'examples/ValidatedQuantity.swift', 'examples/Inventory.swift']));
      await session([{ action: 'search' }, { searchTerm: ' sWiFt-StAnDaRdS ' }, { linkNow: false },
        { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
        { asset: 'rules/04-concurrency-and-isolation.md' }, { asset: 'examples/ValidatedQuantity.swift' },
        { asset: 'examples/Inventory.swift' }, { asset: 'back' },
        { action: 'browse-modules' }, { moduleId: 'back' }, { action: 'exit' }], questions => {
        const choice = questions.find(q => q.name === 'moduleId')?.choices.find((c: any) => c.value === id);
        if (choice) expect(choice.name).toContain('Swift Coding Standards');
      });
      for (const text of [`ID: ${id}`, 'Manifest name: swift-standards', 'Available version: 1.0.0',
        'Category: coding-standards', 'Tags: swift, swift-standards, swiftpm',
        '# Swift Coding Standards', '# Concurrency and Isolation', 'struct Quantity', 'actor Inventory']) {
        expect(output()).toContain(text);
      }
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSyncSpy).not.toHaveBeenCalled();
      expect(exec).not.toHaveBeenCalled();
      expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    } finally { spawn.mockRestore(); spawnSyncSpy.mockRestore(); exec.mockRestore(); }
  });

  it('links, refreshes, repeats and unlinks through GUI details while preserving pinned siblings and fields', async () => {
    let visits = 0;
    await session([{ action: 'search' }, { searchTerm: 'swift-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true },
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] },
      { asset: 'back' }, { action: 'exit' }], questions => {
      const checkbox = questions.find(q => q.name === 'selectedModules');
      if (!checkbox) return;
      const swift = checkbox.choices.find((choice: any) => choice.value === id);
      visits++;
      expect(swift.checked).toBe(visits > 1 && visits < 5);
      const current = read();
      expect(current.modules).toContainEqual(sibling);
      expect(current.custom).toEqual({ preserve: true });
      if (visits > 1 && visits < 5) {
        expect(current.modules.filter((m: any) => m.name === id)).toEqual([expect.objectContaining({
          name: id, version: '1.0.0', type: 'coding-standards'
        })]);
      }
    });
    expect(visits).toBe(5);
    expect(read().modules).toEqual([sibling]);
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(fs.existsSync(path.join(project, '.augx-decision'))).toBe(false);
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it.each([null, 'decline'])('does not write configuration when management is cancelled: %s', async choice => {
    const before = fs.readFileSync(configPath, 'utf8');
    const answers: Record<string, unknown>[] = [{ action: 'search' }, { searchTerm: 'swift-standards' }, { linkNow: true },
      { selectedModules: choice === null ? null : [id] }];
    if (choice !== null) answers.push({ confirm: false });
    answers.push({ action: 'exit' });
    await session(answers);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('rejects missing manifest metadata and mismatched categories using isolated fixtures', () => {
    const fixture = path.join(project, 'fixture');
    fs.mkdirSync(fixture);
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify({ ...manifest, name: '', tags: 'swift' }));
    expect(validateModuleStructure(fixture).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'tags must be an array'
    ]));
    expect(validateModuleCategory({ ...swiftModule(), metadata: { ...swiftModule().metadata, type: 'workflows' } }).valid).toBe(false);
  });

  it('checks project-specific paths in Swift source rather than silently skipping the language', () => {
    const fixture = path.join(project, 'source');
    fs.mkdirSync(fixture);
    fs.writeFileSync(path.join(fixture, 'Example.swift'), 'let privatePath = "/home/example/private"\n');
    expect(validateProjectAgnostic(fixture).warnings).toContain('Potential hardcoded path in Example.swift: /home/example/');
  });

  it('packs every declared Swift asset into a real npm artifact using the existing allowlist', () => {
    const nodeDirectory = path.dirname(process.execPath);
    const npm = [process.env.npm_execpath,
      path.join(nodeDirectory, 'node_modules/npm/bin/npm-cli.js'),
      path.resolve(nodeDirectory, '../lib/node_modules/npm/bin/npm-cli.js')]
      .find((candidate): candidate is string => typeof candidate === 'string' && fs.existsSync(candidate));
    if (!npm) throw new Error('npm CLI is unavailable alongside the selected Node runtime');
    const packed = spawnSync(process.execPath, [npm, 'pack', '--json', '--ignore-scripts', '--pack-destination', project], {
      cwd: repository, encoding: 'utf8', shell: false, windowsHide: true, timeout: 90000, maxBuffer: 16 * 1024 * 1024
    });
    expect(packed.status).toBe(0);
    const [artifact] = JSON.parse(packed.stdout);
    expect(fs.statSync(path.join(project, artifact.filename)).size).toBeGreaterThan(0);
    for (const file of manifest.files) {
      const asset = artifact.files.find((entry: { path: string }) => entry.path === `augment-extensions/${id}/${file}`);
      expect(asset).toBeDefined();
      expect(asset.size).toBe(fs.statSync(path.join(modulePath, file)).size);
    }
  });
});

// Toolchain availability is evidence, not a module installation requirement.
const swift = spawnSync('swiftc', ['--version'], { encoding: 'utf8', shell: false, windowsHide: true, timeout: 10000 });
const version = /Swift version (\d+)\.(\d+)/.exec(swift.stdout || '');
const hasSwift6 = swift.status === 0 && version !== null && Number(version[1]) >= 6;
const toolchainTest = hasSwift6 ? it : it.skip;
toolchainTest('compiles and runs both Swift examples with an available Swift 6 toolchain', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-swift-compiler-'));
  try {
    for (const [file, message] of [['ValidatedQuantity.swift', 'quantity checks passed'], ['Inventory.swift', 'inventory checks passed']]) {
      const executable = path.join(directory, `${file}${process.platform === 'win32' ? '.exe' : ''}`);
      const built = spawnSync('swiftc', ['-swift-version', '6', '-parse-as-library', path.join(modulePath, 'examples', file), '-o', executable],
        { encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000 });
      expect({ status: built.status, stderr: built.stderr }).toEqual({ status: 0, stderr: '' });
      const run = spawnSync(executable, [], { encoding: 'utf8', shell: false, windowsHide: true, timeout: 10000 });
      expect(run.status).toBe(0);
      expect(run.stdout.trim()).toBe(message);
    }
  } finally { fs.rmSync(directory, { recursive: true, force: true }); }
});
