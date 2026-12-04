import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, loadModule, moduleMatchesSearch,
  validateModuleCategory, validateModuleMetadata,
  validateModuleStructure, validateProjectAgnostic
} from '../../utils/module-system';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity })
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/rust';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function rustModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Rust coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx rust '));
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

  it('discovers a valid canonical module with synchronized metadata, inventories, and recursive counts', () => {
    const module = rustModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'rust-standards', displayName: 'Rust Coding Standards', version: '1.0.0',
      type: 'coding-standards', language: 'rust', dependencies: [],
      augment: { priority: 'high', category: 'coding-standards', language: 'rust' }
    });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'language', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(module.examples.slice().sort()).toEqual(['Cargo.toml', 'README.md', 'src'].sort());
    expect(metadata.files.examples.slice().sort()).toEqual(['Cargo.toml', 'README.md', 'src/lib.rs'].sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified character count is ${count.toLocaleString('en-US')}.`);
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect([...content].every(character => {
        const code = character.charCodeAt(0);
        return [9, 10, 13].includes(code) || (code >= 32 && code <= 126);
      })).toBe(true);
    }
  });

  it.each(['Rust', 'rUsT-StAnDaRdS', id, 'cargo', 'ownership', 'unsafe-rust', 'msrv'])(
    'finds the canonical identity through CLI search for %s', async query => {
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('Rust Coding Standards');
    }
  );

  it('reports unknown search terms without matching unrelated guidance', async () => {
    expect(moduleMatchesSearch(rustModule(), 'no-such-rust-tag')).toBe(false);
    await searchCommand('no-such-rust-tag', {});
    expect(output()).toContain('No modules found matching your search.');
  });

  it('shows canonical metadata, identifies Rust source, and passes module validation', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('04-concurrency-and-async.md');
    await showModuleCommand(id, 'examples/src/lib.rs', { format: 'text', noCache: true });
    expect(output()).toContain('Language: Rust');
    expect(output()).toContain('pub fn receive');
    await showModuleCommand(id, 'rules/03-errors-and-safety.md', { format: 'text', noCache: true });
    expect(output()).toContain('# Minimize unsafe Rust');
    await validateCommand(id, {});
    expect(output()).not.toContain('Validation failed');
    expect(output()).toContain('Character count matches declaration');
  });

  it('keeps the generated catalog current and exposes Rust in maintained catalogs and inventories', () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    for (const catalog of [generated, fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')]) {
      expect(catalog).toContain('### Rust Coding Standards');
      expect(catalog).toContain(`\`${id}\``);
    }
    const readme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    expect(readme).toContain('[Rust Coding Standards]');
    expect(readme).toContain('`rust`');
  });

  it('searches and browses README, rules, and the Rust example as static content', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const cp = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(cp, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSyncSpy = jest.spyOn(cp, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const exec = jest.spyOn(cp, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      expect(getGuiModuleAssets(rustModule())).toEqual(expect.arrayContaining([
        'README.md', 'rules/03-errors-and-safety.md', 'examples/README.md', 'examples/src/lib.rs'
      ]));
      await session([
        { action: 'search' }, { searchTerm: ' rUsT-StAnDaRdS ' }, { linkNow: false },
        { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
        { asset: 'rules/03-errors-and-safety.md' }, { asset: 'examples/src/lib.rs' }, { asset: 'back' },
        { action: 'browse-modules' }, { moduleId: 'back' }, { action: 'exit' }
      ], questions => {
        const choice = questions.find(question => question.name === 'moduleId')?.choices.find((item: any) => item.value === id);
        if (choice) expect(choice.name).toContain('Rust Coding Standards');
      });
      for (const text of [
        `ID: ${id}`, 'Manifest name: rust-standards', 'Available version: 1.0.0',
        'Category: coding-standards', 'Tags: rust, rust-standards, rust-lang',
        '# Rust Coding Standards', '# Minimize unsafe Rust', 'pub fn receive'
      ]) expect(output()).toContain(text);
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSyncSpy).not.toHaveBeenCalled();
      expect(exec).not.toHaveBeenCalled();
      expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    } finally {
      spawn.mockRestore();
      spawnSyncSpy.mockRestore();
      exec.mockRestore();
    }
  });

  it('rejects unavailable GUI assets and invalid link selections without changing project state', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/missing.rs' }, { action: 'exit' }
    ], undefined, 'Asset is unavailable in this module');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);

    await session([
      { action: 'link-modules' }, { selectedModules: ['coding-standards/missing'] }, { action: 'exit' }
    ], undefined, 'Invalid module selection; no changes made');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('links, refreshes, repeats, cancels unlink, and unlinks without disturbing pinned siblings', async () => {
    let visits = 0;
    await session([
      { action: 'search' }, { searchTerm: 'Rust' }, { linkNow: true }, { selectedModules: [id] }, { confirm: true },
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] },
      { asset: 'back' }, { action: 'exit' }
    ], questions => {
      const checkbox = questions.find(question => question.name === 'selectedModules');
      if (!checkbox) return;
      const rust = checkbox.choices.find((choice: any) => choice.value === id);
      visits++;
      expect(rust.checked).toBe(visits > 1 && visits < 5);
      expect(read().modules).toContainEqual(sibling);
      expect(read().custom).toEqual({ preserve: true });
      if (visits > 1 && visits < 5) {
        expect(read().modules.filter((module: any) => module.name === id)).toEqual([expect.objectContaining({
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

  it('keeps blank GUI search and declined linking byte-identical', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: '   ' },
      { action: 'search' }, { searchTerm: 'rust-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' }
    ]);
    expect(output()).toContain('Cancelled.');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('rejects malformed metadata and scans project-agnostic Rust source files', () => {
    const fixture = path.join(project, 'fixture');
    fs.mkdirSync(fixture);
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify({ ...manifest, name: '', tags: 'rust' }));
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'rust' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'tags must be an array'
    ]));
    expect(validateModuleCategory({ ...rustModule(), metadata: { ...rustModule().metadata, type: 'workflows' } }).valid).toBe(false);

    const source = path.join(project, 'source');
    fs.mkdirSync(source);
    fs.writeFileSync(path.join(source, 'sample.rs'), 'const ROOT: &str = "/home/example/private";\n');
    expect(validateProjectAgnostic(source).warnings).toContain('Potential hardcoded path in sample.rs: /home/example/');
  });
});

const cargoAvailable = spawnSync('cargo', ['--version'], { encoding: 'utf8', shell: false, windowsHide: true }).status === 0;
const rustcHost = spawnSync('rustc', ['-vV'], { encoding: 'utf8', shell: false, windowsHide: true }).stdout || '';
const needsMsvcLinker = /host: .*windows-msvc/.test(rustcHost);
const msvcLinkerAvailable = Boolean(process.env.CARGO_TARGET_X86_64_PC_WINDOWS_MSVC_LINKER) ||
  spawnSync('where.exe', ['link.exe'], { encoding: 'utf8', shell: false, windowsHide: true }).status === 0;
const cargoCheck = cargoAvailable ? it : it.skip;
const cargoTest = cargoAvailable && (!needsMsvcLinker || msvcLinkerAvailable) ? it : it.skip;

function withTemporaryExample(run: (example: string, target: string) => void): void {
  const temporary = fs.mkdtempSync(path.join(os.tmpdir(), 'augx rust cargo example '));
  try {
    const example = path.join(temporary, 'example');
    fs.cpSync(path.join(modulePath, 'examples'), example, { recursive: true });
    run(example, path.join(temporary, 'target'));
  } finally {
    fs.rmSync(temporary, { recursive: true, force: true });
  }
}

cargoCheck('checks the dependency-free example and test code offline with Cargo', () => {
  withTemporaryExample((example, target) => {
    const result = spawnSync('cargo', ['check', '--tests', '--offline', '--manifest-path', path.join(example, 'Cargo.toml')], {
      cwd: example, env: { ...process.env, CARGO_TARGET_DIR: target }, encoding: 'utf8',
      shell: false, windowsHide: true, timeout: 90000
    });
    expect(result.status).toBe(0);
    expect(result.stdout + result.stderr).toContain('Finished');
  });
});

cargoTest('runs the dependency-free example unit tests offline with Cargo', () => {
  withTemporaryExample((example, target) => {
    const result = spawnSync('cargo', ['test', '--offline', '--manifest-path', path.join(example, 'Cargo.toml')], {
      cwd: example, env: { ...process.env, CARGO_TARGET_DIR: target }, encoding: 'utf8',
      shell: false, windowsHide: true, timeout: 90000
    });
    expect({ status: result.status, stderr: result.stderr }).toEqual({ status: 0, stderr: '' });
    expect(result.stdout).toContain('4 passed');
  });
});
