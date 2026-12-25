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
  listModuleFiles,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  const bold = Object.assign(identity, { cyan: identity });
  const chalk = Object.assign(identity, {
    blue: identity,
    cyan: identity,
    gray: identity,
    green: identity,
    red: identity,
    yellow: identity,
    bold
  });
  return { __esModule: true, default: chalk };
});

const MODULE_ID = 'coding-standards/flask';
const MODULE_PATH = path.join(process.cwd(), 'augment-extensions', 'coding-standards', 'flask');

describe('Flask coding standards module integration', () => {
  let projectPath: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    projectPath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-flask-gui-'));
    fs.mkdirSync(path.join(projectPath, '.augment'), { recursive: true });
    fs.writeFileSync(path.join(projectPath, '.augment', 'extensions.json'), JSON.stringify({
      version: '1.0.0',
      modules: [{ name: 'custom/sibling', version: '0.4.0', keep: true }],
      unrelated: { preserve: 'this value' }
    }, null, 2));
    consoleLogSpy = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    consoleErrorSpy = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    consoleLogSpy.mockRestore();
    consoleErrorSpy.mockRestore();
    fs.rmSync(projectPath, { recursive: true, force: true });
  });

  function findFlaskModule(): Module {
    const module = discoverModules().find(candidate => candidate.fullName === MODULE_ID);
    if (!module) throw new Error(`Module was not discovered: ${MODULE_ID}`);
    return module;
  }

  function makePrompt(answers: unknown[], calls: unknown[][]): InteractivePrompt {
    return {
      prompt: jest.fn(async (questions: readonly unknown[]) => {
        calls.push(questions as unknown[]);
        const answer = answers.shift();
        if (answer === undefined) throw new Error('No scripted GUI answer remains');
        return answer as any;
      })
    };
  }

  async function searchOutput(query: string): Promise<string> {
    const start = consoleLogSpy.mock.calls.length;
    await searchCommand(query, {});
    return consoleLogSpy.mock.calls.slice(start).flat().join('\n');
  }

  it('discovers the canonical ID and validates metadata, files, documentation, and character counts', () => {
    const module = findFlaskModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'metadata.json'), 'utf8'));
    const actualCount = calculateModuleCharacterCount(MODULE_PATH);
    const declaredFiles = listModuleFiles(MODULE_PATH)
      .map(file => file.relativePath.replace(/\\/g, '/')).sort();

    expect(module.fullName).toBe(MODULE_ID);
    expect(module.metadata).toMatchObject({
      name: 'flask-standards',
      displayName: 'Flask Coding Standards',
      type: 'coding-standards',
      language: 'python',
      tags: expect.arrayContaining(['flask', 'flask-framework', 'flask-blueprints', 'python-flask']),
      augment: { category: 'coding-standards', priority: 'high', language: 'python' }
    });
    expect(manifest.compatibility.documentationChecked).toBe('2026-12-24');
    expect(manifest.language).toBe('python');
    expect(manifest.framework).toBe('flask');
    expect(manifest.augment.framework).toBe('flask');
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateModuleStructure(MODULE_PATH)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    const documentation = validateModuleDocumentation(module);
    expect(documentation.valid).toBe(true);
    expect(documentation.errors).toEqual([]);
    const projectAgnostic = validateProjectAgnostic(MODULE_PATH);
    expect(projectAgnostic.valid).toBe(true);
    expect(projectAgnostic.errors).toEqual([]);
    expect(projectAgnostic.warnings).toContainEqual(expect.stringContaining('sources.md'));
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(extractCharacterCountFromReadme(MODULE_PATH)).toBe(actualCount);
    expect(metadata).toMatchObject({
      version: manifest.version,
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      type: manifest.type,
      language: manifest.language,
      framework: manifest.framework,
      tags: manifest.tags,
      compatibility: { ...manifest.compatibility, augmentMinVersion: '1.0.0' }
    });
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(
      manifest.files.filter((file: string) => file.startsWith('examples/'))
        .map((file: string) => file.slice('examples/'.length)).sort()
    );
    expect(manifest.files.slice().sort()).toEqual(declaredFiles);
    expect(manifest.files).toContain('examples/templates/item_preview.html');
    expect(manifest.guiAssets).toEqual(['sources.md']);
    for (const file of manifest.files) {
      expect(fs.statSync(path.join(MODULE_PATH, file)).isFile()).toBe(true);
    }

    const discovered = discoverModules();
    expect(discovered.find(candidate => candidate.fullName === 'coding-standards/python')?.path)
      .not.toBe(module.path);
    expect(discovered.find(candidate => candidate.fullName === 'coding-standards/django')?.path)
      .not.toBe(module.path);
  });

  it('exposes the module through CLI list, search, show, validation, and maintained catalogs', async () => {
    await listCommand({ json: true });
    const listOutput = consoleLogSpy.mock.calls[consoleLogSpy.mock.calls.length - 1]?.[0];
    const listed = JSON.parse(String(listOutput)) as Array<{ name: string; type: string }>;
    expect(listed).toContainEqual(expect.objectContaining({ name: MODULE_ID, type: 'coding-standards' }));

    for (const query of ['Flask', 'flask-standards', 'flask-framework', 'flask-blueprints', MODULE_ID]) {
      const output = await searchOutput(query);
      expect(output).toContain(`Module: ${MODULE_ID}`);
      expect(output.split(`Module: ${MODULE_ID}`).length - 1).toBe(1);
    }

    const pythonSearch = await searchOutput('Python');
    expect(pythonSearch).toContain('Module: coding-standards/python');
    const djangoSearch = await searchOutput('Django');
    expect(djangoSearch).toContain('Module: coding-standards/django');
    expect(djangoSearch).not.toContain(`Module: ${MODULE_ID}`);

    await showCommand(MODULE_ID, { json: true });
    const showOutput = consoleLogSpy.mock.calls[consoleLogSpy.mock.calls.length - 1]?.[0];
    const shown = JSON.parse(String(showOutput)) as { name: string; type: string; rules: string[]; examples: string[] };
    expect(shown).toMatchObject({ name: MODULE_ID, type: 'coding-standards' });
    expect(shown.rules).toContain('05-security-boundaries.md');
    expect(shown.examples).toContain('application_factory.py');

    await showModuleCommand(MODULE_ID, 'README.md', { format: 'text', noCache: true });
    await showModuleCommand(MODULE_ID, 'rules/05-security-boundaries.md', { format: 'text', noCache: true });
    await showModuleCommand(MODULE_ID, 'examples/test_application_factory.py', { format: 'text', noCache: true });
    const shownText = consoleLogSpy.mock.calls.flat().join('\n');
    expect(shownText).toContain('# Flask Coding Standards');
    expect(shownText).toContain('# Security Boundaries');
    expect(shownText).toContain('test_preview_escapes_untrusted_html');

    await validateCommand(MODULE_ID);
    expect(consoleLogSpy.mock.calls.flat().join('\n')).toContain('Character count matches declaration');

    const generatedCatalog = generateModulesCatalog();
    const curatedCatalog = fs.readFileSync(path.join(process.cwd(), 'modules.md'), 'utf8');
    const cliCatalog = fs.readFileSync(path.join(process.cwd(), 'cli', 'MODULES.md'), 'utf8');
    for (const catalog of [generatedCatalog, curatedCatalog, cliCatalog]) {
      expect(catalog).toContain(`\`${MODULE_ID}\``);
      expect(catalog).toContain('Flask Coding Standards');
    }
  });

  it('finds, inspects, and browses README, rules, sources, and examples through the GUI', async () => {
    const module = findFlaskModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/05-security-boundaries.md',
      'sources.md',
      'examples/application_factory.py'
    ]));

    const calls: unknown[][] = [];
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'search' },
      { searchTerm: 'flask-framework' },
      { linkNow: false },
      { viewDetails: true },
      { moduleId: MODULE_ID },
      { asset: 'README.md' },
      { asset: 'rules/05-security-boundaries.md' },
      { asset: 'sources.md' },
      { asset: 'examples/application_factory.py' },
      { asset: 'back' },
      { action: 'exit' }
    ], calls));

    const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(output).toContain(`ID: ${MODULE_ID}`);
    expect(output).toContain('Manifest name: flask-standards');
    expect(output).toContain('Type: coding-standards');
    expect(output).toContain('Purpose: Project-agnostic Flask guidance');
    expect(output).toContain(`Usage: augx show ${MODULE_ID} README.md`);
    expect(output).toContain('# Flask Coding Standards');
    expect(output).toContain('# Security Boundaries');
    expect(output).toContain('# Flask Documentation Sources');
    expect(output).toContain('def create_app(test_config=None):');

    const assetQuestion = calls
      .flat()
      .map(question => question as { name?: string; choices?: Array<{ value: string }> })
      .find(question => question.name === 'asset');
    expect(assetQuestion?.choices?.map(choice => choice.value)).toEqual(expect.arrayContaining([
      'README.md',
      'rules/05-security-boundaries.md',
      'sources.md',
      'examples/application_factory.py'
    ]));
  });

  it('links and unlinks through GUI selections while preserving sibling links and unrelated settings', async () => {
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'search' },
      { searchTerm: 'Flask' },
      { linkNow: true },
      { selectedModules: [MODULE_ID] },
      { confirm: true },
      { action: 'exit' }
    ], []));

    const configPath = path.join(projectPath, '.augment', 'extensions.json');
    const afterLink = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    expect(afterLink.modules).toContainEqual(expect.objectContaining({
      name: MODULE_ID,
      version: '1.0.0',
      type: 'coding-standards'
    }));
    expect(afterLink.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(afterLink.unrelated).toEqual({ preserve: 'this value' });

    const unlinkCalls: unknown[][] = [];
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'link-modules' },
      { selectedModules: [] },
      { confirm: true },
      { action: 'exit' }
    ], unlinkCalls));

    const selection = unlinkCalls
      .flat()
      .map(question => question as { name?: string; choices?: Array<{ name: string; value: string }> })
      .find(question => question.name === 'selectedModules');
    expect(selection?.choices).toEqual(expect.arrayContaining([
      expect.objectContaining({ name: expect.stringContaining(`[linked] Flask Coding Standards (${MODULE_ID})`), value: MODULE_ID })
    ]));

    const afterUnlink = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    expect(afterUnlink.modules).not.toContainEqual(expect.objectContaining({ name: MODULE_ID }));
    expect(afterUnlink.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(afterUnlink.version).toBe('1.0.0');
    expect(afterUnlink.unrelated).toEqual({ preserve: 'this value' });
  });

  it('accepts the canonical ID through shared link and unlink services', async () => {
    await linkModule(MODULE_ID, {}, projectPath);
    const configPath = path.join(projectPath, '.augment', 'extensions.json');
    const linked = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    expect(linked.modules).toContainEqual(expect.objectContaining({ name: MODULE_ID, version: '1.0.0' }));

    await unlinkModule(MODULE_ID, {}, projectPath);
    const unlinked = JSON.parse(fs.readFileSync(configPath, 'utf8'));
    expect(unlinked.modules).toEqual([{ name: 'custom/sibling', version: '0.4.0', keep: true }]);
    expect(unlinked.unrelated).toEqual({ preserve: 'this value' });
  });

  it('rejects malformed metadata, unsafe asset paths, missing assets, and traversal attempts', async () => {
    await searchCommand('flask-module-that-does-not-exist', {});
    expect(consoleLogSpy.mock.calls.flat().join('\n')).toContain('No modules found matching your search.');

    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, type: 'flask-framework' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.txt'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.txt'] }).valid).toBe(false);

    const outsideFile = path.join(projectPath, '.augment', 'outside-sentinel.txt');
    fs.writeFileSync(outsideFile, 'outside module sentinel');
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'browse-modules' },
      { moduleId: MODULE_ID },
      { asset: '../../.augment/outside-sentinel.txt' },
      { action: 'exit' }
    ], []));
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'browse-modules' },
      { moduleId: MODULE_ID },
      { asset: 'examples/missing-example.py' },
      { action: 'exit' }
    ], []));

    expect(consoleErrorSpy.mock.calls.flat().join('\n')).toContain('Asset is unavailable in this module');
    expect(consoleLogSpy.mock.calls.flat().join('\n')).not.toContain('outside module sentinel');
  });
});
