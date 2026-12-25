import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets, manageModulesInteractive } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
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

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/cordova';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function cordovaModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Apache Cordova coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx cordova '));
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

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void, allowErrors = false) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers synchronized metadata, complete assets, current sources, and the exact recursive count', () => {
    const module = cordovaModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'cordova-standards', displayName: 'Apache Cordova Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(module.metadata.augment?.language).toBeUndefined();
    expect(manifest.language).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual([
      'README.md', 'decision/platform-validation-matrix.md', 'www/js/lifecycle-state.js',
    ].sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md', 'sources.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
      expect(content).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    }
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8')).toContain('Sources were checked on **2026-12-04**');
  });

  it('lists and searches canonical identity, display name, manifest name, and platform tags case-insensitively', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Project-agnostic Apache Cordova guidance');

    for (const query of [
      'cordova', 'Apache Cordova', 'cordova-android', 'cordova-ios', 'cordova-browser',
      'cordova config.xml', 'cordova-standards', id, 'aPaChE CoRdOvA',
    ]) {
      const candidate = cordovaModule();
      expect(moduleMatchesSearch(candidate, query)).toBe(true);
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('Apache Cordova Coding Standards');
    }
  });

  it('shows details and reads the actual README, rules, examples, and successful validation', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('03-bridge-events-and-lifecycle.md');
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Apache Cordova Coding Standards');
    await showModuleCommand(id, 'rules/05-webview-content-security.md', { format: 'text' } as any);
    expect(output()).toContain('plugin-enabled WebView');
    await showModuleCommand(id, 'examples/www/js/lifecycle-state.js', { format: 'text' } as any);
    expect(output()).toContain('deviceready');
    await showModuleCommand(id, 'examples/decision/platform-validation-matrix.md', { format: 'text' } as any);
    expect(output()).toContain('Cordova CLI and Node');
    await validateCommand(id);
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('browses actual GUI assets and links or unlinks the module without changing unrelated configuration', async () => {
    const assets = getGuiModuleAssets(cordovaModule());
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/01-project-structure-and-cli.md', 'rules/05-webview-content-security.md',
      'rules/07-release-and-signing.md', 'examples/README.md',
      'examples/www/js/lifecycle-state.js', 'examples/decision/platform-validation-matrix.md',
    ]));
    expect(assets).not.toContain('../aws/module.json');

    await session([
      { action: 'search' }, { searchTerm: 'aPaChE cOrDoVa' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false },
      { action: 'search' }, { searchTerm: 'Apache Cordova' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/01-project-structure-and-cli.md' },
      { asset: 'rules/05-webview-content-security.md' }, { asset: 'examples/README.md' },
      { asset: 'examples/www/js/lifecycle-state.js' }, { asset: 'examples/decision/platform-validation-matrix.md' },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const selection = questions.find(question => question.name === 'moduleId');
      if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
    });

    expect(output()).toContain('Manifest name: cordova-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain(`ID: ${id}`);
    expect(output()).toContain('Type: coding-standards');
    expect(output()).toContain('Category: coding-standards');
    expect(output()).toContain('Tags: cordova, apache cordova');
    expect(output()).toContain('# Apache Cordova Coding Standards');
    expect(output()).toContain('The verified recursive character count is');
    expect(output()).toContain('plugin-enabled WebView');
    expect(output()).toContain('storageKey');
    expect(output()).toContain('Cordova CLI and Node');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(read().version).toBe('legacy');
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('keeps duplicate display names bound to distinct canonical IDs', async () => {
    const module = cordovaModule();
    const duplicate = { ...module, fullName: 'coding-standards/java', metadata: { ...module.metadata, name: 'java-standards' } };
    const answers: Record<string, unknown>[] = [{ selectedModules: [id, 'coding-standards/java'] }, { confirm: true }];
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => answers.shift() as any) };
    await manageModulesInteractive([module, duplicate], project, prompt);
    expect(answers).toEqual([]);
    const questions = (prompt.prompt as jest.Mock).mock.calls[0][0] as any[];
    const checkbox = questions.find(question => question.name === 'selectedModules');
    expect(checkbox.choices.filter((choice: any) => choice.name.includes('Apache Cordova Coding Standards'))
      .map((choice: any) => choice.value)).toEqual([id, 'coding-standards/java']);
    expect(read().modules.map((record: any) => record.name)).toEqual([sibling.name, id]);
    expect(errors).not.toHaveBeenCalled();
  });

  it('cancels empty search and rejects invalid selections, missing assets, and traversal without mutation', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: '   ' }, { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);

    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'cordova' }, { linkNow: true }, { selectedModules: ['coding-standards/typescript'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../aws/README.md' },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/missing.js' },
      { action: 'browse-modules' }, { moduleId: 'unknown/canonical-id' }, { action: 'exit' },
    ];
    await guiCommand({ project }, { prompt: jest.fn(async () => answers.shift() as any) });
    expect(answers).toEqual([]);
    const failureText = errors.mock.calls.flat().join('\n');
    expect(failureText).toContain('Invalid module selection');
    expect(failureText).toContain('Asset is unavailable');
    expect(failureText).toContain('Module not found');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('rejects malformed module metadata and missing required files', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'README.md'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('README.md');
    expect(resolveModuleFilePath(modulePath, '../aws/module.json').path).toBeNull();
  });

  it('fails closed on malformed project configuration without overwriting it', async () => {
    const malformed = '{invalid-json';
    fs.writeFileSync(configPath, malformed);
    const previousExitCode = process.exitCode;
    try {
      await guiCommand({ project }, { prompt: jest.fn() });
      expect(process.exitCode).toBe(1);
      expect(errors.mock.calls.flat().join('\n')).toContain('Invalid extensions configuration');
      expect(fs.readFileSync(configPath, 'utf8')).toBe(malformed);
    } finally {
      process.exitCode = previousExitCode;
    }
  });
});
