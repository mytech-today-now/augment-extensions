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
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module
} from '../cli/src/utils/module-system';
import {
  extractCharacterCountFromReadme,
  validateModuleDocumentation
} from '../cli/src/utils/documentation-validator';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/accessibility-testing';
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
  temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx accessibility testing '));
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

describe('accessibility testing workflow module', () => {
  it('has one valid manifest with contained, documented, browsable assets', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const moduleRoot = path.resolve(module.path);

    expect(manifest.name).toBe('accessibility-testing');
    expect(manifest.displayName).toBe('Accessibility Testing Workflow');
    expect(manifest.type).toBe('workflows');
    expect(manifest.augment.category).toBe('workflows');
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    expect(validateProjectAgnostic(module.path).errors).toEqual([]);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(module.path));
    expect(extractCharacterCountFromReadme(module.path)).toBe(manifest.augment.characterCount);

    const actualFiles = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(module.path, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }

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
        const modulesRoot = path.join(repository, 'augment-extensions');
        const relativeToModules = path.relative(modulesRoot, resolved).split(path.sep).join('/');
        const contained = resolveContainedPath(modulesRoot, relativeToModules);
        expect(contained).toBeTruthy();
        expect(fs.existsSync(contained as string)).toBe(true);
      }
    }

    for (const term of [
      id,
      'accessibility testing',
      'manual accessibility testing',
      'keyboard accessibility',
      'screen reader testing',
      'WCAG 2.2',
      'accessibility evaluation',
      'accessible names'
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
  });

  it('covers project authority, automated and manual checks, safety, honest outcomes, and synthetic evidence', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const rules = manifest.files
      .filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(module.path, file), 'utf8'))
      .join('\n');

    for (const requirement of [
      /static guidance/i,
      /project policy/i,
      /conformance target/i,
      /normative/i,
      /informative/i,
      /WCAG.*web content/i,
      /native interface/i,
      /risk-based/i,
      /keyboard/i,
      /focus/i,
      /accessible name/i,
      /forms/i,
      /error recovery/i,
      /dialogs/i,
      /dynamic updates/i,
      /zoom/i,
      /reflow/i,
      /contrast/i,
      /motion preferences/i,
      /media/i,
      /pointer.*touch/i,
      /screen reader/i,
      /false positive/i,
      /false negative/i,
      /third-party/i,
      /production content/i,
      /PASS/i,
      /FAIL/i,
      /BLOCKED/i,
      /NOT RUN/i,
      /NOT APPLICABLE/i,
      /follow-up owner/i,
      /human evaluation/i
    ]) expect(rules).toMatch(requirement);
    expect(fs.readFileSync(path.join(module.path, 'README.md'), 'utf8')).toMatch(/does not install tools/i);

    const example = fs.readFileSync(path.join(module.path, 'examples/fictional-settings-flow.md'), 'utf8');
    expect(example).toMatch(/every result is synthetic/i);
    expect(example).toMatch(/not defaults or recommendations/i);
    for (const outcome of ['PASS', 'FAIL', 'NOT RUN']) expect(example).toContain(outcome);
    expect(example).toMatch(/not support a product-level accessibility statement/i);
    expect(example).toMatch(/no real interface was tested/i);
  });

  it('rejects unsafe and missing manifest paths and filters them from GUI assets', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' }).errors)
      .toContain('files must be an array');
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['rules/missing.md'] }).valid).toBe(false);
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

  it('supports built CLI search, show, link, and unlink while preserving consumer state', () => {
    const existing = [
      { name: 'workflows/test-strategy', version: '1.0.0', pinnedAt: 'preserve', custom: 8 },
      { name: 'external/unavailable', version: '9.0.0' }
    ];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    const search = execFileSync(process.execPath, [cli, 'search', 'screen reader testing'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    });
    expect(search).toContain(id);
    expect(search.split('Module: ' + id)).toHaveLength(2);
    const details = execFileSync(process.execPath, [cli, 'show', id, '--json'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    });
    expect(JSON.parse(details)).toMatchObject({
      name: id,
      type: 'workflows',
      description: expect.stringContaining('risk-based automated and manual accessibility checks')
    });
    expect(execFileSync(process.execPath, [cli, 'list'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    })).toContain(id);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    })).toContain('# Accessibility Testing Workflow');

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
      { action: 'search' }, { searchTerm: 'accessibility testing' }, { linkNow: false }, { viewDetails: true },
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
    expect(output).toContain('Purpose: ' + module.metadata.description);
    expect(readConfig().modules).toEqual(existing);
    expect(readConfig().custom).toEqual({ preserve: true });
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
    for (const asset of manifest.guiAssets) {
      const snippet = fs.readFileSync(path.join(module.path, asset), 'utf8').trim().replace(/\s+/g, ' ').slice(0, 80);
      expect(normalizedOutput).toContain(snippet);
    }
  }, 30000);
});
