import { afterEach, beforeEach, describe, expect, it } from 'vitest';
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
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/observability';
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
  temporaryRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx observability '));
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

describe('observability workflow module', () => {
  it('has one valid canonical manifest with contained, browsable, documented assets', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const moduleRoot = path.resolve(module.path);

    expect(manifest.name).toBe('observability');
    expect(manifest.displayName).toBe('Agent Observability Workflow');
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

    const searchTerms = [
      'observability',
      'structured event logging',
      'decision trace',
      'usage provenance',
      'harness telemetry'
    ];
    for (const term of searchTerms) expect(moduleMatchesSearch(module, term)).toBe(true);

    const rules = manifest.files
      .filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(module.path, file), 'utf8'))
      .join('\n');
    for (const requirement of [
      /stable event names/i,
      /timezone/i,
      /cancellation/i,
      /JSON Lines/i,
      /sampling/i,
      /hidden chain-of-thought/i,
      /rationale summary/i,
      /uncertainty/i,
      /cached usage/i,
      /provider-reported/i,
      /measured locally/i,
      /estimated/i,
      /currency/i,
      /pricing date/i,
      /counting the same attempt twice/i,
      /secrets/i,
      /redact.*before/i,
      /untrusted data/i,
      /retention and deletion/i,
      /logging failure/i,
      /alert thresholds/i
    ]) expect(rules).toMatch(requirement);

    const readme = fs.readFileSync(path.join(module.path, 'README.md'), 'utf8');
    expect(readme).toMatch(/does not collect telemetry/i);
    expect(readme).toMatch(/does not.*enforce schemas/i);
    expect(readme).toMatch(/does not.*run agents/i);
    expect(readme).toMatch(/does not.*automatically monitor/i);

    const examples = manifest.files.filter((file: string) => file.startsWith('examples/'));
    expect(examples).toContain('examples/synthetic-run-events.md');
    expect(examples).toContain('examples/synthetic-missing-usage-and-cost.md');
    for (const file of examples) {
      expect(fs.readFileSync(path.join(module.path, file), 'utf8')).toMatch(/synthetic|fictional|fabricated|illustrative/i);
    }

    const unsafeModule = {
      ...module,
      metadata: {
        ...module.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md']
      }
    } as Module;
    expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets.slice().sort());
  });

  it('rejects a missing manifest and excludes invalid or missing declared assets', () => {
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
    const unsafeModule = { ...module, path: fixture, metadata: invalidManifest } as Module;
    expect(getGuiModuleAssets(unsafeModule)).toEqual(getGuiModuleAssets(module));
  });

  it('supports built CLI search, display, link, and unlink without changing existing project state', () => {
    const existing = [
      { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'preserve', custom: 8 },
      { name: 'external/unavailable', version: '9.0.0' }
    ];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    const search = execFileSync(process.execPath, [cli, 'search', 'observability'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    });
    expect(search).toContain(id);
    expect(search.split('Module: ' + id)).toHaveLength(2);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: temporaryRoot,
      encoding: 'utf8'
    })).toContain('# Agent Observability Workflow');

    execFileSync(process.execPath, [cli, 'link', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual([...existing, expect.objectContaining({ name: id })]);
    expect(readConfig().custom).toEqual({ preserve: true });
    execFileSync(process.execPath, [cli, 'unlink', id], { cwd: temporaryRoot, encoding: 'utf8' });
    expect(readConfig().modules).toEqual(existing);
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
  });

  it('searches and browses every asset through the generic GUI and links or unlinks safely', async () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const existing = [
      { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'preserve', custom: 8 },
      { name: 'external/unavailable', version: '9.0.0' }
    ];
    const authoredFile = path.join(temporaryRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(authoredFile), { recursive: true });
    fs.writeFileSync(authoredFile, '# Keep this user-authored file\n');
    seed(existing);

    let selectionCount = 0;
    await guiCommand({}, scripted([
      { action: 'search' }, { searchTerm: 'observability' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...manifest.guiAssets.map((asset: string) => ({ asset })), { asset: 'back' },
      { action: 'link-workflows' }, { selectedModules: [id, 'workflows/token-budget'] }, { confirm: true },
      { action: 'link-workflows' }, { selectedModules: ['workflows/token-budget'] }, { confirm: true },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of manifest.guiAssets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selection = questions.find(question => question.name === 'selectedModules');
      if (selection) {
        selectionCount += 1;
        expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      }
    }));

    expect(selectionCount).toBe(2);
    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('ID: ' + id);
    for (const asset of manifest.guiAssets) {
      expect(output).toContain(fs.readFileSync(path.join(module.path, asset), 'utf8').trim());
    }
    expect(readConfig().modules).toEqual(existing);
    expect(readConfig().custom).toEqual({ preserve: true });
    expect(fs.readFileSync(authoredFile, 'utf8')).toBe('# Keep this user-authored file\n');
  });
});
