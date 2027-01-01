import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  moduleMatchesSearch,
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/test-review';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function testReviewModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

describe('Test Review workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpiedFunction<typeof console.log>;
  let errors: jest.SpiedFunction<typeof console.error>;
  const originalState = () => ({
    version: 'fixture', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx test review '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.chdir(repository);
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

  it('discovers one canonical module with exact metadata, files, assets, and content', () => {
    const module = testReviewModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];
    const actualFiles = listModuleFiles(modulePath).map(file => file.relativePath.replace(/\\/g, '/')).sort();

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'test-review',
      displayName: 'Test Review Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [
      id, manifest.displayName, 'assertion quality', 'test flakiness', 'human-written tests', 'synthetic test data',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    for (const unrelated of ['mobile wireframes', 'database migration planner', 'unlisted-review-alias']) {
      expect(moduleMatchesSearch(module, unrelated)).toBe(false);
    }

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(files.slice().sort()).toEqual(actualFiles);
    expect(new Set(files).size).toBe(files.length);
    expect(new Set(manifest.guiAssets).size).toBe(manifest.guiAssets.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => files.includes(asset))).toBe(true);

    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const contents = files.filter((file: string) => file.endsWith('.md'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8'));
    expect(contents.join('\n')).not.toMatch(/[\u2013\u2014]/);
    const allContent = contents.join('\n').toLowerCase();
    for (const requirement of [
      'acceptance criteria', 'failure paths', 'important branches', 'line or branch', 'tautological', 'vacuous',
      'uncontrolled concurrency', 'arbitrary sleeps', 'network', 'locale', 'timezone', 'shared state',
      'resource contention', 'cleanup', 'fixtures', 'mocks', 'fakes', 'snapshots', 'selectors',
      'plausible risk', 'observed intermittent failure', 'redact', 'advisory', 'test strategy',
      'code review', 'quality gates',
    ]) expect(allContent).toContain(requirement);

    const readme = fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8');
    expect(readme).toContain('does not run tests');
    expect(readme).toContain('review repositories automatically');
    expect(readme).toContain('enforce approvals');
    expect(readme).toContain('block commits');
    expect(readme).toContain('does not establish policy precedence');
    for (const related of ['Test Strategy', 'Code Review', 'Quality Gates']) expect(readme).toContain(related);
    const example = fs.readFileSync(path.join(modulePath, 'examples/synthetic-test-review.md'), 'utf8');
    expect(example).toMatch(/illustrative fictional example only/i);
    expect(example).toMatch(/no tests described here were run/i);
    expect(example).toMatch(/no intermittent failure was observed/i);
    for (const field of ['Requirement:', 'Evidence:', 'Likely impact:', 'Recommendation:', 'Uncertainty:', 'Disposition:']) {
      expect(example).toContain(field);
    }

    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/code-review')).toBe(true);
    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/quality-gates')).toBe(true);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(generateModulesCatalog()).toContain(id);
    const moduleCatalogEntry = (catalog: string) => {
      const start = catalog.indexOf('### Test Review Workflow');
      expect(start).toBeGreaterThanOrEqual(0);
      const remaining = catalog.slice(start);
      const nextHeading = remaining.slice('### Test Review Workflow'.length).search(/\n#{2,3} /);
      return nextHeading < 0 ? remaining : remaining.slice(0, nextHeading + '### Test Review Workflow'.length);
    };
    const maintainedCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    expect(moduleCatalogEntry(maintainedCatalog)).toBe(moduleCatalogEntry(generateModulesCatalog()));
  });

  it('lists, searches, displays, and validates through canonical CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'Test Review Workflow', 'assertion quality', 'test flakiness', 'synthetic test data']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('unlisted-review-alias', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    for (const asset of manifest.guiAssets as string[]) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      expect(output()).toContain(fs.readFileSync(path.join(modulePath, asset), 'utf8').trim().slice(0, 40));
      log.mockClear();
    }

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('All validations passed');
  });

  it('rejects invalid manifests and missing, undeclared, or unsafe GUI assets', () => {
    const module = testReviewModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, manifest.files[0]] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['not-listed.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

    const malformed = {
      ...module,
      metadata: { ...manifest, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...manifest,
        files: [...manifest.files, '../README.md', 'examples/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'not-listed.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const incompleteModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx test review missing asset '));
    try {
      fs.mkdirSync(path.join(incompleteModule, 'rules'));
      fs.writeFileSync(path.join(incompleteModule, 'README.md'), '# Fixture\n');
      fs.writeFileSync(path.join(incompleteModule, 'module.json'), JSON.stringify({
        ...manifest,
        files: ['README.md', 'module.json', 'rules/missing.md'],
        guiAssets: ['README.md', 'rules/missing.md'],
      }));
      expect(validateModuleStructure(incompleteModule).errors)
        .toContain('Declared file is missing or resolves outside the module: rules/missing.md');
    } finally {
      fs.rmSync(incompleteModule, { recursive: true, force: true });
    }
  });

  it('browses every declared asset, links and unlinks through the generic GUI, and preserves consumer files', async () => {
    const assets = getGuiModuleAssets(testReviewModule());
    let selectionCount = 0;
    await session([
      { action: 'search' }, { searchTerm: 'test review' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        selectionCount += 1;
        expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        expect(read().modules.some((entry: { name: string }) => entry.name === id)).toBe(selectionCount === 2);
      }
    });

    expect(selectionCount).toBe(2);
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Purpose: ' + manifest.description);
    expect(output()).toContain('Linking module: ' + id);
    expect(output()).toContain('Unlinking module: ' + id);
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(output()).toContain(content.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
    }
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
