import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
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
const id = 'coding-standards/kotlin';
const javaId = 'coding-standards/java';
const springId = 'coding-standards/spring';
const unrelatedId = 'domain-rules/security';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const javaLink = { name: javaId, version: '1.0.0', pinnedAt: 'keep-java', custom: 1 };
const springLink = { name: springId, version: '1.0.0', pinnedAt: 'keep-spring', custom: 2 };
const unrelatedLink = { name: unrelatedId, version: '0.8.0', custom: 'preserve' };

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

describe('Kotlin coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx kotlin standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [javaLink, springLink, unrelatedLink], settings: { keep: true },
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

  it('keeps manifests, complete inventories, version, and exact character count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'kotlin-standards',
      displayName: 'Kotlin Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      language: 'kotlin',
      augment: { category: 'coding-standards', language: 'kotlin', priority: 'high' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      language: 'kotlin',
      tags: manifest.tags,
      compatibility: manifest.compatibility,
    });
    expect(metadata.compatibility).toEqual(manifest.compatibility);
    expect(metadata.files.rules.map((file: string) => 'rules/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => 'examples/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([
      ...metadata.files.rules.map((file: string) => 'rules/' + file),
      ...metadata.files.examples.map((file: string) => 'examples/' + file),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const result of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(result).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
  });

  it('discovers Kotlin once and searches canonical identity, display name, manifest name, and specific aliases', async () => {
    const module = selectedModule(id);
    const queries = [
      id,
      'Kotlin',
      'KOTLIN',
      'Kotlin Coding Standards',
      'kotlin-standards',
      'kotlin-lang',
      'kotlin-language',
      'kotlin-coroutines',
      'kotlin-jvm',
      'kotlin-android',
      'kotlin-multiplatform',
    ];

    for (const query of queries) {
      expect(discoverModules().filter(candidate => moduleMatchesSearch(candidate, query)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(query, {});
      const result = output();
      expect(result.match(new RegExp(`Module: ${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`, 'g'))).toHaveLength(1);
      expect(result).not.toContain('Module: ' + javaId);
      expect(result).not.toContain('Module: ' + springId);
      log.mockClear();
    }

    expect(moduleMatchesSearch(module, 'java')).toBe(false);
    expect(moduleMatchesSearch(module, 'spring')).toBe(false);
    await searchCommand('Java', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();
    await searchCommand('Spring', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await listCommand({ json: true });
    const listed = JSON.parse(output());
    expect(listed.filter((candidate: any) => candidate.name === id)).toHaveLength(1);
    expect(listed.some((candidate: any) => candidate.name === javaId)).toBe(true);
    expect(listed.some((candidate: any) => candidate.name === springId)).toBe(true);
  });

  it('scans Kotlin source and script files for project-specific content', () => {
    const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx kotlin scanner '));
    try {
      fs.writeFileSync(path.join(root, 'Unsafe.kt'), String.raw`val path = "C:\Users\tester\private"`);
      fs.writeFileSync(path.join(root, 'Unsafe.kts'), String.raw`val path = "C:\Users\tester\private"`);
      fs.writeFileSync(path.join(root, 'Unscanned.txt'), String.raw`val path = "C:\Users\tester\private"`);
      const result = validateProjectAgnostic(root);
      expect(result.valid).toBe(true);
      expect(result.warnings.some(warning => warning.includes('Unsafe.kt'))).toBe(true);
      expect(result.warnings.some(warning => warning.includes('Unsafe.kts'))).toBe(true);
      expect(result.warnings.some(warning => warning.includes('Unscanned.txt'))).toBe(true);
    } finally {
      fs.rmSync(root, { recursive: true, force: true });
    }
  });

  it('rejects malformed metadata and missing or unsafe assets without changing project links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'files must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx kotlin invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx kotlin missing asset '));
    try {
      const copy = path.join(damaged, 'module');
      fs.cpSync(modulePath, copy, { recursive: true });
      fs.rmSync(path.join(copy, 'examples/ValidatedQuantity.kt'));
      expect(validateModuleStructure(copy).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/ValidatedQuantity.kt');

      const moduleJson = path.join(copy, 'module.json');
      const brokenManifest = JSON.parse(fs.readFileSync(moduleJson, 'utf8'));
      brokenManifest.files = ['rules'];
      fs.writeFileSync(moduleJson, JSON.stringify(brokenManifest));
      expect(validateModuleStructure(copy).errors).toContain('Declared path is not a file: rules');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    expect(read()).toEqual(initial);
  });

  it('browses the Kotlin README, every rule, and every example as static GUI content', async () => {
    const module = selectedModule(id);
    const assets = getGuiModuleAssets(module);
    const declaredAssets = manifest.files.filter((file: string) => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    let categoryChoices: string[] = [];
    expect(assets).toEqual(declaredAssets);
    expect(assets).toContain('README.md');
    expect(assets).toContain('rules/01-project-baselines-and-structure.md');
    expect(assets).toContain('examples/ScopedAggregation.kt');
    expect(assets).not.toContain('module.json');
    expect(assets).not.toContain('../README.md');

    await showModuleCommand(id, 'README.md', { format: 'text', secure: false, noCache: true });
    expect(output()).toContain('# Kotlin Coding Standards');
    log.mockClear();

    const answers: Record<string, unknown>[] = [
      { action: 'browse-coding-standards' }, { moduleId: id },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices.filter(value => value === id)).toHaveLength(1);
    expect(categoryChoices).toContain(javaId);
    expect(categoryChoices).toContain(springId);
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Manifest name: kotlin-standards');
    expect(output()).toContain('class PositiveQuantity');
    expect(output()).toContain('sealed class LoadState');
    expect(output()).toContain('java.io.BufferedReader');
    expect(output()).toContain('coroutineScope');
    expect(read().modules).toEqual([javaLink, springLink, unrelatedLink]);
  });

  it('searches, links, repeats safely, shows linked state, and unlinks through the GUI', async () => {
    await session([
      { action: 'search' }, { searchTerm: 'kotlin-lang' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(read().modules.find((record: any) => record.name === javaId)).toEqual(javaLink);
    expect(read().modules.find((record: any) => record.name === springId)).toEqual(springLink);
    expect(read().modules.find((record: any) => record.name === unrelatedId)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    let linkedCheckbox = false;
    let linkedLabel = '';
    let unlinkLabel = '';
    const answers: Record<string, unknown>[] = [
      { action: 'browse-coding-standards' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, questions => {
      const moduleChoice = questions.find(question => question.name === 'moduleId');
      if (moduleChoice) {
        linkedLabel = moduleChoice.choices.find((choice: any) => choice.value === id)?.name || '';
      }
      const selection = questions.find(question => question.name === 'selectedModules');
      if (selection && selection.choices.some((choice: any) => choice.value === id)) {
        linkedCheckbox = selection.choices.find((choice: any) => choice.value === id).checked === true;
      }
      const assets = questions.find(question => question.name === 'asset');
      if (assets && !unlinkLabel) unlinkLabel = assets.choices.find((choice: any) => choice.value === 'manage')?.name || '';
    });

    expect(linkedCheckbox).toBe(true);
    expect(linkedLabel).toMatch(/^\[linked\]/);
    expect(unlinkLabel).toBe('Unlink this guidance');
    expect(read().modules.some((record: any) => record.name === id)).toBe(false);
    expect(read().modules.find((record: any) => record.name === javaId)).toEqual(javaLink);
    expect(read().modules.find((record: any) => record.name === springId)).toEqual(springLink);
    expect(read().modules.find((record: any) => record.name === unrelatedId)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });
  });

  it('keeps generated and maintained catalogs synchronized', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const changePath = 'openspec/changes/archive/2026-12-09-add-kotlin-coding-standards/specs';
    const delta = fs.readFileSync(path.join(repository, changePath, 'coding-standards/kotlin/spec.md'), 'utf8');
    const terminalDelta = fs.readFileSync(path.join(repository, changePath, 'terminal-manager/spec.md'), 'utf8');
    const tick = String.fromCharCode(96);

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(tick + id + tick);
    expect(curatedCatalog).toContain(tick + id + tick);
    expect(fs.readFileSync(path.join(repository, 'openspec/specs/coding-standards/README.md'), 'utf8'))
      .toContain('[Kotlin Coding Standards](./kotlin/spec.md)');
    expect(delta).toContain('Kotlin guidance follows the consuming project');
    expect(terminalDelta).toContain(tick + id + tick);
  });
});
