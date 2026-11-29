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
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  discoverModules,
  type Module
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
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

const MODULE_ID = 'coding-standards/django';
const MODULE_PATH = path.join(process.cwd(), 'augment-extensions', 'coding-standards', 'django');

describe('Django coding standards module integration', () => {
  let projectPath: string;
  let consoleLogSpy: jest.SpyInstance;
  let consoleErrorSpy: jest.SpyInstance;

  beforeEach(() => {
    projectPath = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-django-gui-'));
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

  function findDjangoModule(): Module {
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

  it('discovers the canonical ID and validates metadata, files, documentation, and character counts', () => {
    const module = findDjangoModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'metadata.json'), 'utf8'));
    const actualCount = calculateModuleCharacterCount(MODULE_PATH);

    expect(module.fullName).toBe(MODULE_ID);
    expect(module.metadata).toMatchObject({
      name: 'django-standards',
      displayName: 'Django Coding Standards',
      type: 'coding-standards',
      language: 'python',
      tags: expect.arrayContaining(['django', 'python-web', 'django-orm', 'csrf']),
      augment: { category: 'coding-standards', priority: 'high', language: 'python' }
    });
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateModuleStructure(MODULE_PATH)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateProjectAgnostic(MODULE_PATH)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(metadata).toMatchObject({
      version: manifest.version,
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      type: manifest.type,
      language: manifest.language,
      tags: manifest.tags
    });
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(module.examples.slice().sort());
    expect(manifest.files.slice().sort()).toEqual([
      ...module.rules.map(file => `rules/${file}`),
      ...module.examples.map(file => `examples/${file}`)
    ].sort());

    const discovered = discoverModules();
    expect(discovered.find(candidate => candidate.fullName === 'coding-standards/python')?.path)
      .not.toBe(module.path);
    expect(discovered.some(candidate => candidate.fullName === 'coding-standards/fortran')).toBe(true);
  });

  it('exposes the module through CLI list, search, show, and both maintained catalogs', async () => {
    await listCommand({ json: true });
    const listOutput = consoleLogSpy.mock.calls[consoleLogSpy.mock.calls.length - 1]?.[0];
    const listed = JSON.parse(String(listOutput)) as Array<{ name: string; type: string }>;
    expect(listed).toContainEqual(expect.objectContaining({ name: MODULE_ID, type: 'coding-standards' }));

    for (const query of ['Django', 'django-standards', 'python-web', 'csrf', 'django-orm']) {
      await searchCommand(query, {});
    }
    const searchOutput = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(searchOutput).toContain(`Module: ${MODULE_ID}`);
    expect(searchOutput).toContain('Django Coding Standards');

    await showCommand(MODULE_ID, { json: true });
    const showOutput = consoleLogSpy.mock.calls[consoleLogSpy.mock.calls.length - 1]?.[0];
    const shown = JSON.parse(String(showOutput)) as { name: string; type: string; rules: string[]; examples: string[] };
    expect(shown).toMatchObject({ name: MODULE_ID, type: 'coding-standards' });
    expect(shown.rules).toContain('models-migrations-and-orm.md');
    expect(shown.examples).toContain('library_tests.py');

    await showModuleCommand(MODULE_ID, 'README.md', { format: 'text', noCache: true });
    expect(consoleLogSpy.mock.calls.flat().join('\n')).toContain('# Django Coding Standards');
    await showModuleCommand(MODULE_ID, 'rules/models-migrations-and-orm.md', { format: 'text', noCache: true });
    expect(consoleLogSpy.mock.calls.flat().join('\n')).toContain('# Models, Migrations, and ORM');

    const generatedCatalog = generateModulesCatalog();
    const curatedCatalog = fs.readFileSync(path.join(process.cwd(), 'modules.md'), 'utf8');
    const cliCatalog = fs.readFileSync(path.join(process.cwd(), 'cli', 'MODULES.md'), 'utf8');
    for (const catalog of [generatedCatalog, curatedCatalog, cliCatalog]) {
      expect(catalog).toContain(`\`${MODULE_ID}\``);
      expect(catalog).toContain('Django Coding Standards');
    }
  });

  it('finds, inspects, and browses README, rules, and examples through the real GUI path', async () => {
    const module = findDjangoModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/models-migrations-and-orm.md',
      'examples/library_tests.py'
    ]));

    const calls: unknown[][] = [];
    const prompt = makePrompt([
      { action: 'search' },
      { searchTerm: 'django-standards' },
      { linkNow: false },
      { viewDetails: true },
      { moduleId: MODULE_ID },
      { asset: 'README.md' },
      { asset: 'rules/models-migrations-and-orm.md' },
      { asset: 'examples/library_tests.py' },
      { asset: 'back' },
      { action: 'exit' }
    ], calls);

    await guiCommand({ project: projectPath }, prompt);

    const output = consoleLogSpy.mock.calls.flat().filter(value => typeof value === 'string').join('\n');
    expect(output).toContain(`ID: ${MODULE_ID}`);
    expect(output).toContain('Manifest name: django-standards');
    expect(output).toContain('Type: coding-standards');
    expect(output).toContain('Purpose: Django framework guidance for use across projects');
    expect(output).toContain(`Usage: augx show ${MODULE_ID} README.md`);
    expect(output).toContain('# Django Coding Standards');
    expect(output).toContain('# Models, Migrations, and ORM');
    expect(output).toContain('class BookViewsTests');

    const assetQuestion = calls
      .flat()
      .map(question => question as { name?: string; choices?: Array<{ value: string }> })
      .find(question => question.name === 'asset');
    expect(assetQuestion?.choices?.map(choice => choice.value)).toEqual(expect.arrayContaining([
      'README.md',
      'rules/models-migrations-and-orm.md',
      'examples/library_tests.py'
    ]));
  });

  it('links and unlinks through GUI selections while preserving sibling links and unrelated settings', async () => {
    const linkCalls: unknown[][] = [];
    await guiCommand({ project: projectPath }, makePrompt([
      { action: 'search' },
      { searchTerm: 'Django' },
      { linkNow: true },
      { selectedModules: [MODULE_ID] },
      { confirm: true },
      { action: 'exit' }
    ], linkCalls));

    const afterLink = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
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
      expect.objectContaining({ name: expect.stringContaining(`[linked] Django Coding Standards (${MODULE_ID})`), value: MODULE_ID })
    ]));

    const afterUnlink = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(afterUnlink.modules).not.toContainEqual(expect.objectContaining({ name: MODULE_ID }));
    expect(afterUnlink.modules).toContainEqual({ name: 'custom/sibling', version: '0.4.0', keep: true });
    expect(afterUnlink.version).toBe('1.0.0');
    expect(afterUnlink.unrelated).toEqual({ preserve: 'this value' });
  });

  it('accepts the canonical ID through the shared standard link and unlink services', async () => {
    await linkModule(MODULE_ID, {}, projectPath);
    const linked = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(linked.modules).toContainEqual(expect.objectContaining({ name: MODULE_ID, version: '1.0.0' }));

    await unlinkModule(MODULE_ID, {}, projectPath);
    const unlinked = JSON.parse(fs.readFileSync(path.join(projectPath, '.augment', 'extensions.json'), 'utf8'));
    expect(unlinked.modules).toEqual([{ name: 'custom/sibling', version: '0.4.0', keep: true }]);
    expect(unlinked.unrelated).toEqual({ preserve: 'this value' });
  });

  it('handles unknown search results, invalid metadata, and unavailable GUI assets safely', async () => {
    await searchCommand('django-module-that-does-not-exist', {});
    expect(consoleLogSpy.mock.calls.flat().join('\n')).toContain('No modules found matching your search.');

    const manifest = JSON.parse(fs.readFileSync(path.join(MODULE_PATH, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, type: 'django-framework' }).valid).toBe(false);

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
