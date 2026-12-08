import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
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
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/angular';
const typescriptId = 'coding-standards/typescript';
const reactId = 'coding-standards/react';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const typescriptLink = { name: typescriptId, version: '2.1.0', pinnedAt: 'keep-typescript', custom: 1 };
const reactLink = { name: reactId, version: '1.0.0', pinnedAt: 'keep-react', custom: 2 };
const unrelatedLink = { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' };

function selectedModule(canonicalId: string) {
  const module = discoverModules().find(candidate => candidate.fullName === canonicalId);
  if (!module) throw new Error(`Missing module: ${canonicalId}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Angular coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx angular standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [typescriptLink, reactLink, unrelatedLink], settings: { keep: true },
    }));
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

  it('keeps the Angular manifest, metadata, explicit inventory, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(module.metadata).toMatchObject({
      name: 'angular-standards',
      displayName: 'Angular Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      framework: 'angular',
      augment: { category: 'coding-standards', framework: 'angular' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      framework: 'angular',
      compatibility: { angularVersions: ['21.x', '22.x'], exampleBaseline: 'Angular 21' },
    });
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
  });

  it('discovers and searches Angular by canonical ID and framework metadata without merging React or TypeScript', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();
    expect(discovered.some(candidate => candidate.fullName === typescriptId)).toBe(true);
    expect(discovered.some(candidate => candidate.fullName === reactId)).toBe(true);
    expect(moduleMatchesSearch(module, 'ANGULAR')).toBe(true);

    for (const term of ['angular-standards', 'angular-framework', 'angular-21', 'angular-22', 'rxjs']) {
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).not.toContain(`Module: ${typescriptId}`);
      expect(output()).not.toContain(`Module: ${reactId}`);
      log.mockClear();
    }

    await listCommand({ json: true });
    expect(output()).toContain(id);
  });

  it('reports malformed metadata, invalid structure, and missing declared files without mutating links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'files must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx angular invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx angular missing asset '));
    try {
      fs.cpSync(modulePath, path.join(damaged, 'module'), { recursive: true });
      fs.rmSync(path.join(damaged, 'module', 'examples/search/catalog-api.service.ts'));
      const validation = validateModuleStructure(path.join(damaged, 'module'));
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Declared file is missing or resolves outside the module: examples/search/catalog-api.service.ts');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    expect(read()).toEqual(initial);
  });

  it('shows details and static README, rule, and example content in the real GUI flow', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    let categoryChoices: string[] = [];
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/04-state-signals-and-rxjs.md',
      'examples/README.md',
      'examples/search/catalog-search.component.html',
      'examples/search/catalog-api.service.ts',
    ]));

    await session([
      { action: 'browse-coding-standards' }, { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/04-state-signals-and-rxjs.md' },
      { asset: 'examples/search/catalog-search.component.html' },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toEqual(expect.arrayContaining([id, typescriptId, reactId]));
    expect(output()).toContain('ID: coding-standards/angular');
    expect(output()).toContain('Manifest name: angular-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain(`Purpose: ${manifest.description}`);
    expect(output()).toContain('Search also matches');
    expect(output()).toContain('Give each value one owner');
    expect(output()).toContain('role="status"');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(fs.existsSync(path.join(project, '.augx-decision'))).toBe(false);
  });

  it('links and unlinks through GUI, preserves sibling records, and handles repeated operations', async () => {
    const initial = read();

    await session([
      { action: 'search' }, { searchTerm: 'angular-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'search' }, { searchTerm: 'Angular' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([typescriptId, reactId, unrelatedLink.name, id]);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === reactId)).toEqual(reactLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([typescriptId, reactId, unrelatedLink.name]);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === reactId)).toEqual(reactLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([typescriptLink, reactLink, unrelatedLink]);
  });

  it('keeps generated and curated catalogs synchronized with the framework index', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const guiSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'), 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(index).toContain('[Angular Coding Standards](./angular/spec.md)');
    expect(guiSpec).toContain(`\`${id}\``);
  });
});
