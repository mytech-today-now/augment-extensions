import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { guiCommand } from '../gui';
import { getGuiModuleAssets, manageModulesInteractive } from '../gui-module-manager';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, loadModule, moduleMatchesSearch,
  validateModuleCategory, validateModuleMetadata, validateModuleStructure, resolveModuleFilePath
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
const id = 'coding-standards/jest';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'keep', custom: 7 };

function jestModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Jest guidance integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx jest '));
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

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void, expectErrors = false) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!expectErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers a valid canonical module with synchronized inventories and exact recursive counts', () => {
    const module = jestModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'jest-standards', displayName: 'Jest Testing Standards', version: '1.0.0',
      type: 'coding-standards', dependencies: [],
      augment: { priority: 'high', category: 'coding-standards' }
    });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(filesUnder(path.join(modulePath, 'examples')).sort());
    expect(discoverModules().filter(candidate => candidate.metadata.name === 'jest-standards')
      .map(candidate => candidate.fullName)).toEqual([id]);
    expect(manifest.language).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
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

  it.each(['Jest', 'jEsT-StAnDaRdS', id, 'Jest Testing Standards', 'ts-jest', 'fake-timers', 'Version-aware Jest'])(
    'finds the canonical identity through CLI search for %s', async query => {
    await searchCommand(query, {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).toContain('Jest Testing Standards');
  });

  it('keeps CLI empty search compatible and GUI blank search nonmutating', async () => {
    expect(moduleMatchesSearch(jestModule(), '')).toBe(true);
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
    expect(shown.rules).toContain('03-mocks-and-time.md');
    await showModuleCommand(id, 'examples/javascript/reminder.spec.cjs', { format: 'text', noCache: true });
    expect(output()).toContain('scheduleReminder');
    await validateCommand(id, {});
    expect(output()).not.toContain('Validation failed');
    expect(output()).toContain('Character count matches declaration');
  });

  it('keeps the generated catalog current and exposes Jest in maintained catalogs and inventories', () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    for (const catalog of [generated, fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')]) {
      expect(catalog).toContain('### Jest Testing Standards');
      expect(catalog).toContain(`\`${id}\``);
    }
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain('`jest`');
  });

  it('searches and browses real README, rules and example source without invoking any subprocess', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const cp = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(cp, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSyncSpy = jest.spyOn(cp, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const exec = jest.spyOn(cp, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      const assets = getGuiModuleAssets(jestModule());
      expect(assets).toEqual(expect.arrayContaining(['README.md', 'rules/03-mocks-and-time.md',
        'examples/typescript/quantity.ts', 'examples/javascript/reminder.spec.cjs']));
      await session([{ action: 'search' }, { searchTerm: ' jEsT-StAnDaRdS ' }, { linkNow: false },
        { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
        { asset: 'rules/03-mocks-and-time.md' }, { asset: 'examples/typescript/quantity.ts' },
        { asset: 'examples/javascript/reminder.spec.cjs' }, { asset: 'back' },
        { action: 'browse-modules' }, { moduleId: 'back' }, { action: 'exit' }], questions => {
        const choice = questions.find(q => q.name === 'moduleId')?.choices.find((c: any) => c.value === id);
        if (choice) expect(choice.name).toContain('Jest Testing Standards');
      });
      for (const text of [`ID: ${id}`, 'Manifest name: jest-standards', 'Available version: 1.0.0',
        'Category: coding-standards', 'Tags: jest, jest-standards, testing',
        '# Jest Testing Standards', '# Mocks and time', 'export function quantity', 'scheduleReminder']) {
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
    await session([{ action: 'search' }, { searchTerm: 'jest-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true },
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] },
      { asset: 'back' }, { action: 'exit' }], questions => {
      const checkbox = questions.find(q => q.name === 'selectedModules');
      if (!checkbox) return;
      const jest = checkbox.choices.find((choice: any) => choice.value === id);
      visits++;
      expect(jest.checked).toBe(visits > 1 && visits < 5);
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
    const answers: Record<string, unknown>[] = [{ action: 'search' }, { searchTerm: 'jest-standards' }, { linkNow: true },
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
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify({ ...manifest, name: '', tags: 'jest' }));
    expect(validateModuleStructure(fixture).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'tags must be an array'
    ]));
    expect(validateModuleCategory({ ...jestModule(), metadata: { ...jestModule().metadata, type: 'workflows' } }).valid).toBe(false);
  });

  it('keeps unknown selections, missing assets and traversal failures recoverable without mutation', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const answers = [
      { action: 'search' }, { searchTerm: 'jest-standards' }, { linkNow: true },
      { selectedModules: ['coding-standards/typescript'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../java/README.md' },
      { action: 'browse-modules' }, { moduleId: 'unknown/selection' },
      { action: 'search' }, { searchTerm: 'no-such-jest-module-unique' }, { action: 'exit' },
    ];
    await guiCommand({ project }, { prompt: jest.fn(async () => answers.shift() as any) });
    expect(answers).toEqual([]);
    expect(errors.mock.calls.flat().join('\n')).toContain('Invalid module selection');
    expect(errors.mock.calls.flat().join('\n')).toContain('Asset is unavailable');
    expect(errors.mock.calls.flat().join('\n')).toContain('Module not found');
    expect(output()).toContain('No modules found');
    expect(output()).toContain('Goodbye');
    expect(resolveModuleFilePath(modulePath, '../java/README.md').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'examples/missing.cjs').path).toBeNull();
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('uses canonical selections even when an existing module has the same display label', async () => {
    const duplicate = { ...jestModule(), fullName: 'coding-standards/typescript' };
    const answers = [{ selectedModules: [id] }, { confirm: true }];
    await manageModulesInteractive([jestModule(), duplicate], project, {
      prompt: jest.fn(async () => answers.shift() as any),
    });
    expect(answers).toEqual([]);
    expect(read().modules.map((record: any) => record.name)).toEqual([sibling.name, id]);
    expect(errors).not.toHaveBeenCalled();
  });

  it('links through the main manager, resolves a nested scope and reloads persisted state on reopening', async () => {
    const nested = path.join(project, 'nested child');
    fs.mkdirSync(nested);
    const previous = process.cwd();
    process.chdir(nested);
    try {
      const answers = [{ action: 'link-modules' }, { selectedModules: [sibling.name, id] },
        { confirm: true }, { action: 'exit' }];
      await guiCommand({}, { prompt: jest.fn(async () => answers.shift() as any) });
      expect(answers).toEqual([]);
      expect(fs.existsSync(path.join(nested, '.augment'))).toBe(false);
      expect(read().modules).toContainEqual(sibling);
      expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
      await session([{ action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
        { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }]);
      expect(output()).toContain('Linked version: 1.0.0');
      expect(read().modules).toEqual([sibling]);
    } finally { process.chdir(previous); }
  });

  it('preserves unavailable records and recovers from dependency-protected unlink failure', async () => {
    const unavailable = { name: 'custom/unavailable', version: '0.1.0', pinnedAt: 'keep' };
    const dependent = { ...sibling, dependencies: [id] };
    fs.writeFileSync(configPath, JSON.stringify({ modules: [dependent, unavailable,
      { name: id, version: '1.0.0' }], custom: { preserve: true } }));
    const before = fs.readFileSync(configPath, 'utf8');
    await session([{ action: 'search' }, { searchTerm: 'jest-standards' }, { linkNow: true },
      { selectedModules: [] }, { confirm: true }, { action: 'exit' }], undefined, true);
    expect(output()).toContain('0 succeeded, 1 failed');
    expect(errors.mock.calls.flat().join('\n')).toContain('dependent modules are still linked');
    expect(output()).toContain('Goodbye');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('fails closed on malformed configuration without overwriting its contents', async () => {
    fs.writeFileSync(configPath, '{invalid-json');
    try {
      await guiCommand({ project }, { prompt: jest.fn() });
      expect(process.exitCode).toBe(1);
      expect(errors.mock.calls.flat().join('\n')).toContain('Invalid extensions configuration');
      expect(fs.readFileSync(configPath, 'utf8')).toBe('{invalid-json');
    } finally { process.exitCode = 0; }
  });

  it('runs both copied fixtures and rejects a deliberate TypeScript error with existing local tooling', () => {
    for (const fixture of ['javascript', 'typescript']) {
      const target = path.join(project, fixture);
      fs.mkdirSync(target);
      const source = path.join(modulePath, 'examples', fixture);
      for (const file of fs.readdirSync(source)) fs.copyFileSync(path.join(source, file), path.join(target, file));
      const dependencies = JSON.parse(fs.readFileSync(path.join(target, 'package.json'), 'utf8')).devDependencies;
      for (const [name, version] of Object.entries(dependencies)) {
        expect(require(`${name}/package.json`).version).toBe(version);
      }
      fs.symlinkSync(path.join(repository, 'node_modules'), path.join(target, 'node_modules'),
        process.platform === 'win32' ? 'junction' : 'dir');
      const run = (binary: string, args: string[]) => spawnSync(process.execPath, [binary, ...args], {
        cwd: target, encoding: 'utf8', shell: false, windowsHide: true, timeout: 45000,
      });
      const tested = run(require.resolve('jest/bin/jest'), ['--config', path.join(target, 'jest.config.cjs'), '--ci', '--runInBand']);
      if (tested.status !== 0) throw new Error(`Example ${fixture} failed: ${tested.stdout}\n${tested.stderr}`);
      expect(tested.stderr).toContain('Test Suites:');
      expect(tested.stderr).toMatch(fixture === 'javascript' ? /16 passed/ : /6 passed/);
      if (fixture === 'typescript') {
        const compiler = require.resolve('typescript/bin/tsc');
        const checked = run(compiler, ['--noEmit', '--project', path.join(target, 'tsconfig.json')]);
        expect({ status: checked.status, output: checked.stdout + checked.stderr }).toEqual({ status: 0, output: '' });
        fs.writeFileSync(path.join(target, 'invalid.ts'), 'const count: number = "wrong";\nexport { count };\n');
        const rejected = run(compiler, ['--noEmit', '--project', path.join(target, 'tsconfig.json')]);
        expect(rejected.status).not.toBe(0);
        expect(rejected.stdout).toContain('TS2322');
      }
    }
  });

  it('packs every declared Jest asset into a real npm artifact using the existing allowlist', () => {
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
