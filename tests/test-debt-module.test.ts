import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { execFileSync } from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../cli/src/commands/gui';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleStructure,
  type Module
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { generateModulesCatalog } from '../cli/src/utils/modules-catalog';
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/test-debt';
let temporaryRoot: string;
let log: ReturnType<typeof vi.spyOn>;

function configPath() {
  return path.join(temporaryRoot, '.augment/extensions.json');
}

function seed(modules: unknown[] = []) {
  fs.writeFileSync(configPath(), JSON.stringify({ version: 'fixture', modules, custom: { preserve: true } }));
}

function readConfig() {
  return JSON.parse(fs.readFileSync(configPath(), 'utf8'));
}

function scripted(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void): InteractivePrompt {
  return {
    prompt: vi.fn(async (questions: any) => {
      inspect?.(questions);
      if (!answers.length) throw new Error('Unexpected extra prompt');
      return answers.shift();
    }) as InteractivePrompt['prompt']
  };
}

beforeEach(() => {
  temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx test debt '));
  fs.mkdirSync(path.join(temporaryRoot, '.augment'));
  fs.mkdirSync(path.join(temporaryRoot, '.git'));
  seed();
  process.chdir(temporaryRoot);
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  process.chdir(repository);
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(temporaryRoot, { recursive: true, force: true });
});

describe('test-debt workflow module', () => {
  it('has one valid manifest with complete files, browsable assets, links, and character count', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const moduleRoot = path.resolve(module.path);

    expect(manifest.name).toBe('test-debt');
    expect(manifest.displayName).toBe('Test Debt Workflow');
    expect(manifest.type).toBe('workflows');
    expect(manifest.augment.category).toBe('workflows');
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(module.path));

    const actualFiles = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());

    for (const file of manifest.files) {
      const absolute = path.resolve(moduleRoot, file);
      expect(absolute.startsWith(moduleRoot + path.sep)).toBe(true);
      expect(fs.statSync(absolute).isFile()).toBe(true);
      if (!file.endsWith('.md')) continue;

      const content = fs.readFileSync(absolute, 'utf8');
      expect(content).not.toContain('\u2014');
      for (const [, targetText] of content.matchAll(/\]\(([^)]+)\)/g)) {
        const target = targetText.split('#')[0].trim();
        if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue;
        const resolved = path.resolve(path.dirname(absolute), target);
        expect(resolved.startsWith(repository + path.sep)).toBe(true);
        expect(fs.existsSync(resolved)).toBe(true);
      }
    }

    for (const term of [
      id,
      'test debt',
      'missing tests',
      'brittle tests',
      'flaky tests',
      'slow tests',
      'weak assertions',
      'feedback time'
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);

    const generatedCatalog = generateModulesCatalog();
    expect(generatedCatalog).toContain(id);
    const generatedSection = generatedCatalog.match(/### Test Debt Workflow[\s\S]*?(?=\n### |$)/)?.[0];
    expect(generatedSection).toBeTruthy();
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toContain(generatedSection);
  });

  it('covers evidence limits, all debt categories, local prioritization, safe changes, and honest outcomes', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const rules = manifest.files
      .filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(module.path, file), 'utf8'))
      .join('\n');
    const readme = fs.readFileSync(path.join(module.path, 'README.md'), 'utf8');

    for (const requirement of [
      /critical workflows/i,
      /failure handling/i,
      /brittle or weak tests/i,
      /intermittent failures/i,
      /duration history/i,
      /ignored failures/i,
      /coverage percentage/i,
      /missing measurements/i,
      /security/i,
      /data.integrity/i,
      /how often the behavior changes/i,
      /confidence in the evidence/i,
      /universal numeric score/i,
      /observable contract/i,
      /deterministic setup/i,
      /silently retrying/i,
      /increasing a timeout without evidence/i,
      /quarantined test as resolved/i,
      /profile before optimizing/i,
      /parallelizing independent cases/i,
      /narrowest relevant check/i,
      /inconclusive/i,
      /cannot establish/i
    ]) expect(rules).toMatch(requirement);

    for (const adjacent of [
      '../test-strategy/README.md',
      '../test-generation/README.md',
      '../test-review/README.md',
      '../flaky-test/README.md',
      '../performance-testing/README.md',
      '../test-data-management/README.md'
    ]) expect(readme).toContain(adjacent);
    expect(readme).toMatch(/does not scan a repository/i);
    expect(readme).toMatch(/does not scan a repository, run tests, change CI/i);
    expect(readme).toMatch(/Coverage percentage can help locate.*does not prove/i);

    const example = fs.readFileSync(path.join(module.path, 'examples/synthetic-test-debt-backlog.md'), 'utf8');
    expect(example).toMatch(/fictional/i);
    expect(example).toMatch(/none is a recommended threshold/i);
    for (const category of ['missing', 'brittle', 'intermittent', 'slow']) expect(example.toLowerCase()).toContain(category);
    expect(example).toMatch(/did not establish whether another layer covers it/i);
  });

  it('rejects unsafe or missing manifest paths and excludes invalid GUI assets', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const missingManifest = path.join(temporaryRoot, 'missing-manifest');
    fs.mkdirSync(missingManifest);
    expect(validateModuleStructure(missingManifest).errors).toContain('Missing required file: module.json');

    const fixture = path.join(temporaryRoot, 'invalid-module');
    fs.cpSync(module.path, fixture, { recursive: true });
    const invalidManifest = {
      ...manifest,
      files: [...manifest.files, '../outside.md', 'rules/missing.md'],
      guiAssets: [...manifest.guiAssets, '../outside.md', 'rules/missing.md', 'not-listed.md']
    };
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify(invalidManifest));

    const validation = validateModuleStructure(fixture);
    expect(validation.valid).toBe(false);
    expect(validation.errors.some(error => error.includes('stay within the module'))).toBe(true);
    expect(validation.errors.some(error => error.includes('Declared file is missing'))).toBe(true);
    expect(getGuiModuleAssets({ ...module, path: fixture, metadata: invalidManifest } as Module))
      .toEqual(getGuiModuleAssets(module));
  });

  it('supports built CLI list, search, show, link, and unlink while preserving consumer state', () => {
    const existing = [
      { name: 'workflows/test-strategy', version: '1.0.0', pinnedAt: 'preserve', custom: 8 },
      { name: 'external/unavailable', version: '9.0.0' }
    ];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    expect(execFileSync(process.execPath, [cli, 'list'], { cwd: temporaryRoot, encoding: 'utf8' })).toContain(id);
    const search = execFileSync(process.execPath, [cli, 'search', 'weak assertions'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    });
    expect(search).toContain(id);
    expect(search.split('Module: ' + id)).toHaveLength(2);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    })).toContain('# Test Debt Workflow');

    execFileSync(process.execPath, [cli, 'link', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual([...existing, expect.objectContaining({ name: id })]);
    expect(readConfig().custom).toEqual({ preserve: true });
    execFileSync(process.execPath, [cli, 'unlink', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual(existing);
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
  }, 30000);

  it('searches and browses every declared asset through generic GUI controls and links or unlinks safely', async () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const existing = [{ name: 'workflows/test-strategy', version: '1.0.0', pinnedAt: 'preserve' }];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    let selectionCount = 0;
    await guiCommand({}, scripted([
      { action: 'search' }, { searchTerm: 'test debt' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...manifest.guiAssets.map((asset: string) => ({ asset })), { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [id, 'workflows/test-strategy'] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: ['workflows/test-strategy'] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of manifest.guiAssets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        selectionCount += 1;
        expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      }
    }));

    expect(selectionCount).toBe(2);
    const output = log.mock.calls.flat().join('\n');
    const normalizedOutput = output.replace(/\s+/g, ' ');
    expect(output).toContain('ID: ' + id);
    expect(readConfig().modules).toEqual(existing);
    expect(readConfig().custom).toEqual({ preserve: true });
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
    for (const asset of manifest.guiAssets) {
      const snippet = fs.readFileSync(path.join(module.path, asset), 'utf8').trim().replace(/\s+/g, ' ').slice(0, 80);
      expect(normalizedOutput).toContain(snippet);
    }
  }, 30000);
});
