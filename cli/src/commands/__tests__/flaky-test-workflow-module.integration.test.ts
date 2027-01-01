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
const id = 'workflows/flaky-test';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function flakyTestModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

describe('Flaky Test workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx flaky test '));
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

  it('discovers one canonical module with an exact manifest, inventory, count, and guidance contract', () => {
    const module = flakyTestModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];
    const actualFiles = listModuleFiles(modulePath).map(file => file.relativePath.replace(/\\/g, '/')).sort();

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'flaky-test',
      displayName: 'Flaky Test Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [
      id, manifest.displayName, 'intermittent test failures', 'test quarantine',
      'test determinism', 'root cause analysis', 'CI reliability', 'retry analysis',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    for (const unrelated of ['unlisted-flake-alias', 'underwater photography']) {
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
    const allText = contents.join('\n').toLowerCase();
    expect(allText).not.toMatch(/[\u2013\u2014]/);
    for (const file of files.filter((candidate: string) => candidate.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      const links = content.matchAll(/\]\(([^)]+)\)/g);
      for (const match of links) {
        const target = match[1].split('#')[0];
        if (!target || /^(?:[a-z]+:|\/\/)/i.test(target)) continue;
        const resolvedTarget = path.resolve(path.dirname(path.join(modulePath, file)), decodeURIComponent(target));
        expect(fs.existsSync(resolvedTarget)).toBe(true);
      }
    }
    for (const requirement of [
      'suspected', 'inconclusive', 'product defect', 'environment or infrastructure',
      'resource contention', 'execution mode', 'attempt count', 'root-cause hypotheses',
      'shared state', 'order dependence', 'concurrency', 'clocks, or randomness',
      'external dependency', 'resource limits', 'fixtures', 'cleanup', 'timeouts',
      'unstable selectors', 'quarantine', 'owner', 'review date', 'removal criteria',
      'secrets', 'personal data', 'retry-until-green', 'finite successful run',
      'not a fix or a pass',
    ]) expect(allText).toContain(requirement);

    const readme = fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8');
    expect(readme).toContain('Test Strategy');
    expect(readme).toContain('Quality Gates');
    expect(readme).toContain('does not detect flaky tests');
    expect(readme).toMatch(/does not detect flaky tests, run tests, change CI or project configuration/);
    expect(readme).toContain('approve a release');
    const example = fs.readFileSync(path.join(modulePath, 'examples/fictional-flaky-test-incident.md'), 'utf8');
    expect(example).toMatch(/fictional illustration only/i);
    expect(example).toMatch(/synthetic/i);
    expect(example).toContain('Evidence limits');
    expect(example).toContain('Removal criteria');
    expect(example).toContain('Permanent remediation and verification');
    expect(example).toContain('Closure');

    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/test-strategy')).toBe(true);
    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/quality-gates')).toBe(true);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(generateModulesCatalog()).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
  });

  it('lists, searches, displays, and validates through canonical CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'flaky test', 'intermittent test failures', 'test quarantine', 'test determinism']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('unlisted-flake-alias', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    for (const asset of manifest.guiAssets as string[]) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      expect(output()).toContain(fs.readFileSync(path.join(modulePath, asset), 'utf8').trim().slice(0, 40));
      log.mockClear();
    }

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, missing files, and unsafe or undeclared GUI assets', () => {
    const module = flakyTestModule();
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

    const incompleteModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx flaky test missing asset '));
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

  it('browses assets, links and unlinks through GUI, and preserves existing consumer state', async () => {
    const assets = getGuiModuleAssets(flakyTestModule());
    let selectionCount = 0;
    await session([
      { action: 'search' }, { searchTerm: 'flaky test' }, { linkNow: false }, { viewDetails: true },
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
