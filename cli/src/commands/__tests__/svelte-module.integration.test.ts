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
import { validateCommand } from '../validate';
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
const id = 'coding-standards/svelte';
const javascriptId = 'coding-standards/js';
const typescriptId = 'coding-standards/typescript';
const reactId = 'coding-standards/react';
const vueId = 'coding-standards/vue';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const javascriptLink = { name: javascriptId, version: '1.0.0', pinnedAt: 'keep-javascript', custom: 1 };
const typescriptLink = { name: typescriptId, version: '2.1.0', pinnedAt: 'keep-typescript', custom: 2 };
const reactLink = { name: reactId, version: '1.0.0', pinnedAt: 'keep-react', custom: 3 };
const unrelatedLink = { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' };

function selectedModule(canonicalId: string) {
  const module = discoverModules().find(candidate => candidate.fullName === canonicalId);
  if (!module) throw new Error('Missing module: ' + canonicalId);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Svelte coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  let priorExitCode: number | string | undefined;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    priorExitCode = process.exitCode;
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx svelte standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [javascriptLink, typescriptLink, reactLink, unrelatedLink],
      settings: { keep: true },
    }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
    process.exitCode = priorExitCode;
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

  it('keeps identity, compatibility, exact inventories, documentation, version, and count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();
    const categorizedFiles = [
      ...metadata.files.rules.map((file: string) => 'rules/' + file),
      ...metadata.files.examples.map((file: string) => 'examples/' + file),
      ...metadata.files.documentation.filter((file: string) => file !== 'README.md'),
      'README.md',
      ...metadata.files.metadata,
    ].sort();

    expect(module.metadata).toMatchObject({
      name: 'svelte-standards',
      displayName: 'Svelte Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      framework: 'svelte',
      augment: { category: 'coding-standards', framework: 'svelte' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      framework: 'svelte',
      compatibility: manifest.compatibility,
    });
    expect(metadata.tags).toEqual(manifest.tags);
    expect(metadata.guiAssets).toEqual(manifest.guiAssets);
    expect(metadata.dependencies).toEqual(manifest.dependencies);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(categorizedFiles).toEqual(expectedFiles);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [], warnings: [] });
  });

  it('discovers unique Svelte aliases without capturing JavaScript, TypeScript, React, Vue, or SvelteKit searches', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();
    const aliases = [
      'Svelte',
      'svelte-standards',
      'svelte-framework',
      'svelte-components',
      'svelte-5',
      'svelte-runes',
      id,
    ];

    for (const candidate of [javascriptId, typescriptId, reactId, vueId]) {
      expect(discovered.some(entry => entry.fullName === candidate)).toBe(true);
    }

    for (const term of aliases) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain('Module: ' + id);
      expect(output()).toContain('Svelte Coding Standards');
      expect(output()).not.toContain('Module: ' + typescriptId);
      expect(output()).not.toContain('Module: ' + reactId);
      log.mockClear();
    }

    for (const term of ['javascript', 'typescript', 'react', 'vue', 'sveltekit']) {
      expect(moduleMatchesSearch(module, term)).toBe(false);
      await searchCommand(term, {});
      expect(output()).not.toContain('Module: ' + id);
      log.mockClear();
    }

    await listCommand({ json: true });
    expect(output().split(id).length - 1).toBe(1);
  });

  it('rejects malformed metadata, duplicate aliases, missing assets, and unknown selections without changing links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'svelte' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'tags must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] }).errors)
      .toContain('guiAssets[0] must stay within the module: ../outside.md');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['missing.md'] }).errors)
      .toContain('guiAssets[0] must be declared in files: missing.md');
    expect(validateModuleMetadata({ ...manifest, tags: [...manifest.tags, 'SVELTE-STANDARDS'] }).errors)
      .toContain('tags must not contain duplicates: SVELTE-STANDARDS');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx svelte invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx svelte missing asset '));
    try {
      const damagedModule = path.join(damaged, 'module');
      fs.cpSync(modulePath, damagedModule, { recursive: true });
      fs.rmSync(path.join(damagedModule, 'examples', 'SearchPanel.svelte'));
      const validation = validateModuleStructure(damagedModule);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Declared file is missing or resolves outside the module: examples/SearchPanel.svelte');
      expect(getGuiModuleAssets({ ...selectedModule(id), path: damagedModule })).not.toContain('examples/SearchPanel.svelte');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    await expect(session([
      { action: 'browse-coding-standards' },
      { moduleId: 'coding-standards/not-a-real-module' },
    ])).rejects.toThrow('Module not found in available results');
    await expect(session([
      { action: 'browse-modules' },
      { moduleId: id },
      { asset: '../outside.md' },
    ])).rejects.toThrow('Asset is unavailable in this module');
    expect(read()).toEqual(initial);
  });

  it('recognizes the exact Svelte documentation host and warns for lookalike hosts', () => {
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx svelte url hosts '));
    try {
      fs.writeFileSync(path.join(fixture, 'sources.md'), [
        'https://svelte.dev/docs/svelte/overview',
        'https://svelte.dev.attacker.example/docs/svelte/overview',
      ].join('\n'));
      const validation = validateProjectAgnostic(fixture);
      expect(validation.valid).toBe(true);
      expect(validation.errors).toEqual([]);
      expect(validation.warnings).toEqual([
        'Potential project-specific URL in sources.md: https://svelte.dev.attacker.example',
      ]);
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('browses README, rules, sources, and examples as static GUI text', async () => {
    const module = selectedModule(id);
    const assets = getGuiModuleAssets(module);
    const expectedAssets = manifest.files.filter((file: string) =>
      file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)
    ).sort();
    let categoryChoices: string[] = [];

    expect(assets).toEqual(expectedAssets);
    await session([
      { action: 'browse-coding-standards' },
      { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'back' },
      { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toEqual(expect.arrayContaining([id, javascriptId, typescriptId, reactId, vueId]));
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Manifest name: svelte-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain('Purpose: ' + manifest.description);
    expect(output()).toContain('Characters: ' + manifest.augment.characterCount);
    expect(output()).toContain('# Svelte Coding Standards');
    expect(output()).toContain('# Sources');
    expect(output()).toContain('# Reactivity, runes, and stores');
    expect(output()).toContain('Search cancelled');
    expect(output()).toContain('Cancel search');
    expect(output()).toContain('role=\"status\"');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);

    await showModuleCommand(id, 'sources.md', { format: 'text', noCache: true });
    expect(output()).toContain('Svelte 5 migration guide');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
  });

  it('cancels and repeats GUI link operations while preserving pins, sibling links, and settings', async () => {
    const initial = read();

    await session([
      { action: 'search' },
      { searchTerm: 'svelte-standards' },
      { linkNow: true },
      { selectedModules: [id] },
      { confirm: false },
      { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'search' },
      { searchTerm: 'svelte-framework' },
      { linkNow: true },
      { selectedModules: [id] },
      { confirm: true },
      { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([
      javascriptId, typescriptId, reactId, unrelatedLink.name, id,
    ]);
    expect(read().modules.find((record: any) => record.name === javascriptId)).toEqual(javascriptLink);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === reactId)).toEqual(reactLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    expect(output()).toContain('Svelte Coding Standards');

    await session([
      { action: 'browse-modules' },
      { moduleId: id },
      { asset: 'manage' },
      { selectedModules: [] },
      { confirm: true },
      { asset: 'back' },
      { action: 'exit' },
    ]);
    expect(read().modules).toEqual([javascriptLink, typescriptLink, reactLink, unrelatedLink]);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([javascriptLink, typescriptLink, reactLink, unrelatedLink]);
  });

  it('keeps generated catalogs and canonical specifications synchronized with Svelte discovery', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const guiSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'), 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(id);
    expect(curatedCatalog).toContain(id);
    expect(index).toContain('[Svelte Coding Standards](./svelte/spec.md)');
    expect(guiSpec).toContain(id);
  });
});
