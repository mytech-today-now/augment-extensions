import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, moduleMatchesSearch,
  resolveModuleFilePath, validateModuleCategory, validateModuleMetadata,
  validateModuleStructure, validateProjectAgnostic,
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
const id = 'coding-standards/react-native-testing-library';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function rntlModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('React Native Testing Library coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx rntl '));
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

  it('discovers synchronized metadata, exact inventories, project scope, and recursive character counts', () => {
    const module = rntlModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'react-native-testing-library-standards',
      displayName: 'React Native Testing Library Standards',
      version: '1.0.0', type: 'coding-standards', dependencies: [],
    });
    expect(manifest.language).toBeUndefined();
    expect(manifest.framework).toBeUndefined();
    expect(metadata.language).toBeUndefined();
    expect(metadata.framework).toBeUndefined();
    expect(manifest.version).toBe(metadata.version);
    expect(manifest.tags).toEqual(metadata.tags);
    expect(metadata.compatibility.documentationChecked).toBe('2026-12-26');
    expect(metadata.compatibility.currentRntlSnapshot).toBe('14.1.1');
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateProjectAgnostic(modulePath).valid).toBe(true);

    expect(metadata.files.rules.slice().sort()).toEqual(manifest.files
      .filter((file: string) => file.startsWith('rules/')).map((file: string) => file.slice(6)).sort());
    expect(metadata.files.examples.slice().sort()).toEqual(manifest.files
      .filter((file: string) => file.startsWith('examples/')).map((file: string) => file.slice(9)).sort());
    expect([...metadata.files.documentation, ...metadata.files.metadata].sort())
      .toEqual(manifest.files.filter((file: string) => !/^(rules|examples)\//.test(file)).sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.guiAssets.slice().sort()).toEqual([
      'README.md', 'sources.md', ...manifest.files.filter((file: string) => /^(rules|examples)\//.test(file)),
    ].sort());

    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count} characters.`);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe('1.0.0');
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
      expect(content).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    }
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8'))
      .toContain('Sources were checked on **2026-12-26**');
  });

  it('searches RNTL aliases once and keeps React, Jest, and Appium as separate modules', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Project-agnostic, version-aware guidance');
    const module = rntlModule();
    for (const query of [
      'React Native Testing Library', 'react-native-testing-library', 'react-native-testing-library-standards',
      'RNTL', '@testing-library/react-native', id,
    ]) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
      log.mockClear();
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`).length - 1).toBe(1);
      expect(output()).not.toContain('Module: coding-standards/react\n');
      expect(output()).not.toContain('Module: coding-standards/jest\n');
      expect(output()).not.toContain('Module: coding-standards/appium\n');
    }
    for (const query of ['Jest', 'Appium']) {
      expect(moduleMatchesSearch(module, query)).toBe(false);
    }
    log.mockClear();
    await searchCommand('React', {});
    expect(output()).toContain('Module: coding-standards/react');
  });

  it('shows static module content and passes CLI metadata validation', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('04-queries-and-accessibility.md');
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# React Native Testing Library Standards');
    await showModuleCommand(id, 'rules/06-async-state-and-timers.md', { format: 'text' } as any);
    expect(output()).toContain('findBy');
    await showModuleCommand(id, 'examples/README.md', { format: 'text' } as any);
    expect(output()).toContain('userEvent');
    await showModuleCommand(id, 'sources.md', { format: 'text' } as any);
    expect(output()).toContain('migration-v14');
    await validateCommand(id);
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
    expect(output()).toContain('Character count matches declaration');
  });

  it('browses every declared asset as static text and preserves GUI cancellation and link lifecycle', async () => {
    const module = rntlModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());
    expect(assets).not.toContain('../react/module.json');
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'RNTL' }, { linkNow: true }, { selectedModules: [id] }, { confirm: false },
        { action: 'browse-modules' }, { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const selection = questions.find(question => question.name === 'moduleId');
        if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      });
      expect(output()).toContain('Manifest name: react-native-testing-library-standards');
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain('# React Native Testing Library Standards');
      expect(output()).toContain('RNTL 14.1.1');
      expect(output()).toContain('Sources were checked on **2026-12-26**');
      expect(output()).toContain('Linked version: (not linked)');
      expect(output()).toContain('Linked version: 1.0.0');
      expect(output()).toContain('Cancelled.');
      expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
      expect(read().version).toBe('legacy');
      expect(read().modules).toEqual([sibling]);
      expect(read().custom).toEqual({ preserve: true });
      expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });

  it('leaves blank GUI searches and unmatched CLI searches without changing project state', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([{ action: 'search' }, { searchTerm: '   ' }, { action: 'exit' }]);
    expect(output()).toContain('Cancelled.');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    log.mockClear();
    await searchCommand('rntl-query-with-no-matching-module', {});
    expect(output()).not.toContain(id);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('links and unlinks repeatedly through CLI services while preserving sibling pins and settings', async () => {
    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toEqual([expect.objectContaining({
      name: id, version: '1.0.0', type: 'coding-standards',
    })]);
    expect(read().modules.find((record: any) => record.name === sibling.name)).toEqual(sibling);
    expect(read().custom).toEqual({ preserve: true });
    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
  });

  it('rejects malformed metadata and unsafe or undeclared asset paths', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, tags: ['rntl', 'RNTL'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, manifest.files[0]] }).errors)
      .toContain(`files must not contain duplicates: ${manifest.files[0]}`);
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/not-declared.md'] }).valid).toBe(false);
    expect(resolveModuleFilePath(modulePath, '../react/module.json').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'examples/missing.md').path).toBeNull();

    const optionalMetadata = { ...manifest };
    delete optionalMetadata.tags;
    delete optionalMetadata.files;
    delete optionalMetadata.guiAssets;
    delete optionalMetadata.augment;
    expect(validateModuleMetadata(optionalMetadata)).toMatchObject({ valid: true, errors: [] });

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'README.md'));
    expect(validateModuleStructure(fixture).valid).toBe(false);
    expect(getGuiModuleAssets({ ...rntlModule(), path: fixture })).not.toContain('README.md');
    fs.rmSync(fixture, { recursive: true, force: true });
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.writeFileSync(path.join(fixture, 'examples', 'undeclared.md'), '# Extra file\n');
    expect(getGuiModuleAssets({ ...rntlModule(), path: fixture })).not.toContain('examples/undeclared.md');
    expect(getGuiModuleAssets({ ...rntlModule(), metadata: { ...manifest, guiAssets: ['../outside.md'] } }))
      .not.toContain('../outside.md');
  });

  it('keeps generated and maintained catalogs synchronized', () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'openspec/specs/coding-standards/README.md'), 'utf8'))
      .toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8'))
      .toContain('[**React Native Testing Library Standards**](augment-extensions/coding-standards/react-native-testing-library/README.md)');
  });
});
