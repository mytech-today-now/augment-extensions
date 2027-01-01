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
  validateModuleMetadata,
  validateModuleStructure,
  type Module
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/coverage-enforcement';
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
  temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx coverage enforcement unicodé & spaces '));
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

describe('coverage enforcement workflow module', () => {
  it('has complete metadata, contained assets, stable counts, and searchable guidance', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const moduleRoot = path.resolve(module.path);

    expect(manifest.name).toBe('coverage-enforcement');
    expect(manifest.displayName).toBe('Coverage Enforcement Workflow');
    expect(manifest.type).toBe('workflows');
    expect(manifest.augment.category).toBe('workflows');
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(module.path));

    const actualFiles = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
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
        expect(resolved.startsWith(moduleRoot + path.sep)).toBe(true);
        expect(fs.existsSync(resolved)).toBe(true);
      }
    }

    for (const term of [
      id,
      'line coverage',
      'branch coverage',
      'mutation coverage',
      'coverage thresholds',
      'coverage policy',
      'coverage reporting'
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
  });

  it('covers measurement limits, evidence-based thresholds, failure behavior, and metric integrity', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const rules = manifest.files
      .filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(module.path, file), 'utf8'))
      .join('\n');
    const readme = fs.readFileSync(path.join(module.path, 'README.md'), 'utf8');
    const example = fs.readFileSync(path.join(module.path, 'examples/synthetic-coverage-policy-record.md'), 'utf8');

    const requirements = [
      /line coverage/i,
      /branch coverage/i,
      /mutation testing/i,
      /source maps/i,
      /generated code/i,
      /denominator/i,
      /measured baseline/i,
      /code risk/i,
      /critical component/i,
      /test(?:ing)? maturity/i,
      /staged path/i,
      /changed code/i,
      /missing.*report|report.*missing/i,
      /stale report/i,
      /configuration.*invalid|invalid configuration/i,
      /measurement.*fail/i,
      /survived/i,
      /equivalent/i,
      /timeout|timed out/i,
      /weaken.*assertion|assertion.*weak/i,
      /narrow.*scope|scope.*denominator/i,
      /owner or reviewer/i,
      /reconsideration/i,
      /does not prove.*release safety|does not.*safe to release/i
    ];
    expect(requirements.filter(requirement => !requirement.test(rules)).map(String)).toEqual([]);

    expect(/universal.*percentage|universal passing threshold/i.test(rules)).toBe(true);
    expect(/static guidance/i.test(readme)).toBe(true);
    expect(/does not.*enforce/i.test(readme)).toBe(true);
    expect(/all names.*numbers.*fictional and illustrative/i.test(example)).toBe(true);
    expect(/not defaults, recommendations/i.test(example)).toBe(true);
    expect(/64 \/ \(64 \+ 16\)/.test(example)).toBe(true);
    expect(/missing report.*non-pass|missing report/i.test(example)).toBe(true);
  });

  it('rejects malformed metadata, unsafe inventories, case-duplicate paths, and invalid documentation', () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const missingModule = path.join(temporaryRoot, 'missing module');
    fs.mkdirSync(missingModule);
    expect(validateModuleStructure(missingModule).errors).toContain('Missing required file: module.json');
    expect(validateModuleMetadata({}).valid).toBe(false);

    const caseDuplicate = { ...manifest, files: [...manifest.files, 'readme.md'] };
    expect(validateModuleMetadata(caseDuplicate).errors.some((error: string) => error.includes('duplicates'))).toBe(true);

    const emptyAssets = { ...manifest, guiAssets: [] };
    expect(validateModuleMetadata(emptyAssets).valid).toBe(true);
    const optionalAssets = { ...manifest };
    delete optionalAssets.guiAssets;
    expect(validateModuleMetadata(optionalAssets).valid).toBe(true);
    const fallbackAssets = getGuiModuleAssets({ ...module, metadata: optionalAssets } as Module);
    expect(fallbackAssets).toContain('README.md');
    expect(fallbackAssets).not.toContain('module.json');

    const invalidRoot = path.join(temporaryRoot, 'invalid module unicodé & spaces');
    fs.mkdirSync(invalidRoot, { recursive: true });
    for (const file of manifest.files) {
      const destination = path.join(invalidRoot, file);
      fs.mkdirSync(path.dirname(destination), { recursive: true });
      fs.copyFileSync(path.join(module.path, file), destination);
    }
    const invalidManifest = {
      ...manifest,
      files: [...manifest.files, '../outside.md', 'rules/missing.md'],
      guiAssets: [...manifest.guiAssets, '../outside.md', 'rules/missing.md', 'not-listed.md']
    };
    fs.writeFileSync(path.join(invalidRoot, 'module.json'), JSON.stringify(invalidManifest));
    const validation = validateModuleStructure(invalidRoot);
    expect(validation.valid).toBe(false);
    expect(validation.errors.some(error => error.includes('stay within the module'))).toBe(true);
    expect(validation.errors.some(error => error.includes('Declared file is missing'))).toBe(true);
    expect(validation.errors.some(error => error.includes('must be declared in files'))).toBe(true);
    expect(getGuiModuleAssets({ ...module, path: invalidRoot, metadata: invalidManifest } as Module))
      .toEqual(getGuiModuleAssets(module));

    fs.writeFileSync(path.join(invalidRoot, 'README.md'), '# Incomplete guide\n\n[Missing guide](rules/not-present.md)\n');
    expect(validateModuleDocumentation({ ...module, path: invalidRoot } as Module).valid).toBe(false);
  });

  it('supports built CLI list, search, show, link, and unlink without losing consumer files', () => {
    const existing = [
      { name: 'workflows/quality-gates', version: '1.0.0', pinnedAt: 'preserve', custom: 8 },
      { name: 'external/unavailable', version: '9.0.0' }
    ];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    expect(execFileSync(process.execPath, [cli, 'list'], { cwd: temporaryRoot, encoding: 'utf8' })).toContain(id);
    const search = execFileSync(process.execPath, [cli, 'search', 'coverage thresholds'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    });
    expect(search).toContain(id);
    expect(search.split('Module: ' + id)).toHaveLength(2);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    })).toContain('# Coverage Enforcement Workflow');

    execFileSync(process.execPath, [cli, 'link', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual([...existing, expect.objectContaining({ name: id })]);
    expect(readConfig().custom).toEqual({ preserve: true });
    execFileSync(process.execPath, [cli, 'unlink', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual(existing);
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
  }, 30000);

  it('searches, browses declared guidance, and links or unlinks safely in the generic GUI', async () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const existing = [{ name: 'workflows/quality-gates', version: '1.0.0', pinnedAt: 'preserve' }];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    let selectionCount = 0;
    await guiCommand({}, scripted([
      { action: 'search' }, { searchTerm: 'coverage enforcement' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...manifest.guiAssets.map((asset: string) => ({ asset })), { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [id, 'workflows/quality-gates'] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: ['workflows/quality-gates'] }, { confirm: true },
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
