import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { guiCommand } from '../cli/src/commands/gui';
import {
  discoverModules,
  moduleMatchesSearch,
  validateModuleMetadata,
  validateModuleStructure,
  validateModuleCategory,
  calculateModuleCharacterCount,
  type Module
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { type InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = process.cwd();
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'workflows/release-notes';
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
  projectRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx release-notes '));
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

describe('release-notes workflow module', () => {
  it('declares complete, safe guidance and covers the requested review boundaries', () => {
    const matches = discoverModules().filter(module => module.fullName === id);
    expect(matches).toHaveLength(1);
    const module = matches[0];
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));

    expect(module.metadata.name).toBe('release-notes');
    expect(module.metadata.type).toBe('workflows');
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    expect(module.metadata.augment?.characterCount).toBe(calculateModuleCharacterCount(module.path));
    expect(manifest.files.slice().sort()).toEqual(fs.readdirSync(module.path, { withFileTypes: true })
      .flatMap(entry => entry.isDirectory()
        ? fs.readdirSync(path.join(module.path, entry.name)).map(file => `${entry.name}/${file}`)
        : [entry.name]).sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.guiAssets).toEqual(getGuiModuleAssets(module));
    for (const catalog of ['README.md', 'modules.md', 'cli/MODULES.md']) {
      expect(fs.readFileSync(path.join(repository, catalog), 'utf8')).toContain(id);
    }
    for (const file of manifest.files) {
      expect(fs.statSync(path.join(module.path, file)).isFile()).toBe(true);
      if (!file.endsWith('.md')) continue;
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      expect(content).not.toContain('\u2014');
      for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
        const relativeTarget = target.split('#')[0].trim();
        if (!relativeTarget || /^[a-z][a-z0-9+.-]*:/i.test(relativeTarget) || relativeTarget.startsWith('//')) continue;
        expect(fs.existsSync(path.resolve(module.path, path.dirname(file), relativeTarget))).toBe(true);
      }
    }

    const guidance = manifest.guiAssets
      .filter((asset: string) => asset.startsWith('rules/'))
      .map((asset: string) => fs.readFileSync(path.join(module.path, asset), 'utf8'))
      .join('\n');
    for (const requirement of [
      /candidate range/i, /verified evidence/i, /SemVer/, /authoritative version source/i,
      /NEEDS OWNER INPUT/, /BLOCKED/, /human reviewer/i, /canonical changelog/i,
      /dry-run or preview/i, /MCP-first task-context contract/i
    ]) expect(guidance).toMatch(requirement);

    const successful = fs.readFileSync(path.join(module.path, 'examples/successful-release-review.md'), 'utf8');
    const blocked = fs.readFileSync(path.join(module.path, 'examples/blocked-release-draft.md'), 'utf8');
    expect(successful).toMatch(/Illustrative example only/i);
    expect(successful).toMatch(/Owner decision: pending/i);
    expect(successful).toMatch(/augx export --target cursor --dry-run/);
    expect(blocked).toMatch(/Illustrative example only/i);
    expect(blocked).toMatch(/Status: BLOCKED/);
    expect(blocked).toMatch(/Evidence and decision needed/i);

    const invalidMetadata = validateModuleMetadata({
      ...manifest,
      guiAssets: [...manifest.guiAssets, '../README.md', 'not-listed.md']
    });
    expect(invalidMetadata.valid).toBe(false);
    expect(invalidMetadata.errors.join('\n')).toMatch(/guiAssets.*stay within the module/);
    expect(invalidMetadata.errors.join('\n')).toMatch(/guiAssets.*declared in files/);

    const unsafeModule = {
      ...module,
      metadata: { ...module.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] }
    } as Module;
    expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets);

    const malformedTemp = fs.mkdtempSync(path.join(os.tmpdir(), 'augx incomplete release-notes '));
    const malformedRoot = path.join(malformedTemp, 'module');
    try {
      fs.cpSync(module.path, malformedRoot, { recursive: true });
      const malformedPath = path.join(malformedRoot, 'module.json');
      const malformedManifest = JSON.parse(fs.readFileSync(malformedPath, 'utf8'));
      malformedManifest.files.push('rules/missing.md');
      malformedManifest.guiAssets.push('rules/missing.md');
      fs.writeFileSync(malformedPath, JSON.stringify(malformedManifest, null, 2) + '\n');
      expect(validateModuleStructure(malformedRoot).errors.join('\n')).toMatch(/Declared file is missing/);
    } finally {
      fs.rmSync(malformedTemp, { recursive: true, force: true });
    }

    for (const term of ['release notes', 'changelog', 'version policy', 'release review']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
  });

  it('supports CLI listing, search, and show for the canonical ID', () => {
    expect(execFileSync(process.execPath, [cli, 'list'], {
      cwd: repository, encoding: 'utf8'
    })).toContain(id);
    expect(execFileSync(process.execPath, [cli, 'search', 'release notes'], {
      cwd: repository, encoding: 'utf8'
    })).toContain(id);
    expect(execFileSync(process.execPath, [cli, 'show', id, 'README.md', '--format', 'text'], {
      cwd: repository, encoding: 'utf8'
    })).toContain('# Release Notes Workflow');
  });

  it('browses every guidance asset and links or unlinks through standard GUI controls', async () => {
    const module = discoverModules().find(item => item.fullName === id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const existing = [
      { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'keep' },
      { name: 'coding-standards/java', version: '1.0.0', custom: 7 }
    ];
    seed(existing);

    await guiCommand({}, scripted([
      { action: 'search' }, { searchTerm: 'release notes' }, { linkNow: false }, { viewDetails: true },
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
  });
});
