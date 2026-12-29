import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { guiCommand } from '../cli/src/commands/gui';
import { discoverModules, moduleMatchesSearch, validateModuleStructure, validateModuleCategory, calculateModuleCharacterCount, type Module } from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/experimentation';
let projectRoot: string;
let log: ReturnType<typeof vi.spyOn>;

function seed(modules: unknown[]) {
  fs.writeFileSync(path.join(projectRoot, '.augment/extensions.json'), JSON.stringify({
    version: 'fixture', modules, custom: { preserve: true }
  }));
}

function scripted(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void): InteractivePrompt {
  return { prompt: vi.fn(async (questions: any) => {
    inspect?.(questions);
    if (!answers.length) throw new Error('Unexpected extra prompt');
    return answers.shift();
  }) as InteractivePrompt['prompt'] };
}

function readConfig() {
  return JSON.parse(fs.readFileSync(path.join(projectRoot, '.augment/extensions.json'), 'utf8'));
}

beforeEach(() => {
  projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx experimentation '));
  fs.mkdirSync(path.join(projectRoot, '.augment'));
  fs.mkdirSync(path.join(projectRoot, '.git'));
  seed([]);
  process.chdir(projectRoot);
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
});

afterEach(() => {
  process.chdir(repository);
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(projectRoot, { recursive: true, force: true });
});

describe('experimentation workflow module', () => {
  it('uses one canonical manifest with valid, contained, browsable guidance', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));

    expect(module.metadata.name).toBe('experimentation');
    expect(module.metadata.type).toBe('workflows');
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    expect(module.metadata.augment?.characterCount).toBe(calculateModuleCharacterCount(module.path));
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.guiAssets).toEqual(getGuiModuleAssets(module));
    for (const file of manifest.files) {
      expect(fs.statSync(path.join(module.path, file)).isFile()).toBe(true);
      if (!file.endsWith('.md')) continue;
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
        const relativeTarget = target.split('#')[0].trim();
        if (!relativeTarget || /^[a-z][a-z0-9+.-]*:/i.test(relativeTarget) || relativeTarget.startsWith('//')) continue;
        expect(fs.existsSync(path.resolve(module.path, path.dirname(file), relativeTarget))).toBe(true);
      }
    }
    for (const term of ['prompt experiment', 'agent strategy', 'rule set comparison']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
    const example = fs.readFileSync(path.join(module.path, 'examples/synthetic-prompt-comparison.md'), 'utf8');
    expect(example).toMatch(/fabricated|illustrative/i);
    expect(example).not.toMatch(/https?:\/\//i);
    const guidance = manifest.guiAssets
      .filter((asset: string) => asset.startsWith('rules/'))
      .map((asset: string) => fs.readFileSync(path.join(module.path, asset), 'utf8'))
      .join('\n');
    for (const requirement of [
      /falsifiable hypothesis/i, /randomized or balanced assignment/i, /Offline:/i, /Shadow:/i, /Live:/i,
      /primary outcome/i, /guardrails/i, /blinded review/i, /inter-rater consistency/i,
      /confidence interval/i, /multiple comparisons/i, /Repeatedly checking results/i,
      /provider drift/i, /retention/i, /stop conditions/i, /rollback/i
    ]) expect(guidance).toMatch(requirement);

    const unsafeModule = {
      ...module,
      metadata: { ...module.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    } as Module;
    expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets);
  });

  it('supports CLI search and show for the module', () => {
    expect(execFileSync(process.execPath, [cli, 'search', 'prompt experiment'], {
      cwd: repository, encoding: 'utf8'
    })).toContain(id);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: repository, encoding: 'utf8'
    })).toContain('# Experimentation Workflow');
  });

  it('browses every guidance asset and links or unlinks through standard GUI controls', async () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const existing = [
      { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'keep' },
      { name: 'coding-standards/java', version: '1.0.0', custom: 7 }
    ];
    const userFile = path.join(projectRoot, '.augment/rules/handwritten.md');
    fs.mkdirSync(path.dirname(userFile), { recursive: true });
    fs.writeFileSync(userFile, '# Keep this user file\n');
    seed(existing);

    await guiCommand({}, scripted([
      { action: 'search' }, { searchTerm: 'prompt experiment' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...manifest.guiAssets.map((asset: string) => ({ asset })), { asset: 'back' }, { action: 'exit' }
    ]));
    const browseOutput = log.mock.calls.flat().join('\n');
    expect(browseOutput).toContain('ID: ' + id);
    for (const asset of manifest.guiAssets) {
      const content = fs.readFileSync(path.join(module.path, asset), 'utf8').trim();
      expect(browseOutput).toContain(content);
    }

    let selectionCount = 0;
    await guiCommand({}, scripted([
      { action: 'link-workflows' }, { selectedModules: [id, 'workflows/token-budget'] }, { confirm: true }, { action: 'exit' }
    ], questions => {
      const selection = questions.find(question => question.name === 'selectedModules');
      if (selection) {
        selectionCount += 1;
        expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      }
    }));
    expect(selectionCount).toBe(1);
    expect(readConfig().modules).toEqual([
      ...existing,
      expect.objectContaining({ name: id })
    ]);

    await guiCommand({}, scripted([
      { action: 'link-workflows' }, { selectedModules: ['workflows/token-budget'] }, { confirm: true }, { action: 'exit' }
    ]));
    expect(readConfig().modules).toEqual(existing);
    expect(readConfig().custom).toEqual({ preserve: true });
    expect(fs.readFileSync(userFile, 'utf8')).toBe('# Keep this user file\n');
  });
});
