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
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveModuleFilePath,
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
const id = 'coding-standards/appium';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/playwright', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function appiumModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Appium coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx appium '));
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

  it('discovers synchronized cross-language metadata and the exact module inventory', () => {
    const module = appiumModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'appium-standards', displayName: 'Appium Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(manifest.language).toBeUndefined();
    expect(manifest.framework).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
    expect(metadata.language).toBeUndefined();
    expect(metadata.framework).toBeUndefined();
    expect(metadata.augment).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.version).toBe(metadata.version);
    expect(manifest.tags).toEqual(metadata.tags);
    expect(metadata.compatibility.documentationChecked).toBe('2026-12-26');
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateProjectAgnostic(modulePath).valid).toBe(true);

    const declaredRuleFiles = manifest.files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => file.slice('rules/'.length)).sort();
    const declaredExampleFiles = manifest.files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => file.slice('examples/'.length)).sort();
    expect(metadata.files.rules.slice().sort()).toEqual(declaredRuleFiles);
    expect(metadata.files.examples.slice().sort()).toEqual(declaredExampleFiles);
    expect([...metadata.files.documentation, ...metadata.files.metadata].sort())
      .toEqual(manifest.files.filter((file: string) => !file.startsWith('rules/') && !file.startsWith('examples/')).sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.guiAssets.slice().sort()).toEqual([
      'README.md', 'sources.md', ...manifest.files.filter((file: string) => /^(rules|examples)\//.test(file)),
    ].sort());

    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe('1.0.0');
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
      expect(content).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    }
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8')).toContain('Sources were checked on **2026-12-26**');
  });

  it('lists and searches Appium aliases without merging Playwright or Selenium', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Project-agnostic Appium guidance');

    const appium = appiumModule();
    for (const query of [
      'Appium', 'Appium Coding Standards', 'appium-standards', 'appium automation',
      'appium server', 'appium driver', 'appium client', 'appium capabilities',
      'Appium accessibility id', 'UiAutomator2 Appium', 'XCUITest Appium', id,
    ]) {
      expect(moduleMatchesSearch(appium, query)).toBe(true);
      log.mockClear();
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('Appium Coding Standards');
    }
    expect(moduleMatchesSearch(appium, 'Playwright')).toBe(false);
    expect(moduleMatchesSearch(appium, 'Selenium')).toBe(false);
    log.mockClear();
    await searchCommand('Playwright', {});
    expect(output()).toContain('Module: coding-standards/playwright');
    expect(output()).not.toContain(id);
  });

  it('shows the declared documentation and validates the module through CLI commands', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('01-baseline-and-compatibility.md');
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Appium Coding Standards');
    await showModuleCommand(id, 'rules/02-sessions-capabilities-and-lifecycle.md', { format: 'text' } as any);
    expect(output()).toContain('appium:automationName');
    await showModuleCommand(id, 'sources.md', { format: 'text' } as any);
    expect(output()).toContain('W3C WebDriver');
    await showModuleCommand(id, 'examples/python/session-smoke.py', { format: 'text' } as any);
    expect(output()).toContain('APPIUM_SERVER_URL');
    await validateCommand(id);
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
    expect(output()).toContain('Character count matches declaration');
  });

  it('browses every declared asset as static text and preserves links on GUI cancellation and lifecycle changes', async () => {
    const module = appiumModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());
    expect(assets).not.toContain('../cordova/module.json');
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'aPpIuM' }, { linkNow: true }, { selectedModules: [id] }, { confirm: false },
        { action: 'search' }, { searchTerm: 'appium automation' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
        ...assets.map((asset: string) => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const selection = questions.find(question => question.name === 'moduleId');
        if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      });
      expect(output()).toContain('Manifest name: appium-standards');
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain('Tags: appium, appium automation');
      expect(output()).toContain('# Appium Coding Standards');
      expect(output()).toContain('Appium-Python-Client==6.7.11');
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

  it('links and unlinks repeatedly through CLI services without changing sibling pins or settings', async () => {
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

  it('rejects malformed metadata and unsafe assets while filtering missing or undeclared files', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, tags: ['appium', 'Appium'] }).errors)
      .toContain('tags must not contain duplicates: Appium');
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.md'] }).errors)
      .toContain('files[16] must stay within the module: ../outside.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] }).errors)
      .toContain('guiAssets[0] must stay within the module: ../outside.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/not-declared.md'] }).errors)
      .toContain('guiAssets[0] must be declared in files: examples/not-declared.md');
    expect(resolveModuleFilePath(modulePath, '../cordova/module.json').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'examples/missing.md').path).toBeNull();
    expect(new Set([...manifest.files, manifest.files[0]]).size).toBe(manifest.files.length);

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
    fs.cpSync(modulePath, fixture, { recursive: true, force: true });
    fs.writeFileSync(path.join(fixture, 'examples', 'undeclared.md'), '# Not in the inventory\n');
    const fixtureModule = { ...appiumModule(), path: fixture };
    expect(getGuiModuleAssets(fixtureModule)).not.toContain('examples/undeclared.md');
    const invalidGuiModule = { ...fixtureModule, metadata: { ...fixtureModule.metadata, guiAssets: ['../outside.md'] } };
    expect(getGuiModuleAssets(invalidGuiModule)).not.toContain('../outside.md');
  });

  it('keeps generated and maintained module catalogs synchronized', () => {
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'openspec/specs/coding-standards/README.md'), 'utf8'))
      .toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8'))
      .toContain('[**Appium Coding Standards**](augment-extensions/coding-standards/appium/README.md)');
  });
});
