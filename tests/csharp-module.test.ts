import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import {
  calculateModuleCharacterCount, discoverModules, findModule, listModuleFiles,
  loadModule, moduleMatchesSearch, resolveModuleFilePath, validateModuleCategory,
  validateModuleMetadata, validateModuleStructure, validateProjectAgnostic
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { generateModulesCatalog } from '../cli/src/utils/modules-catalog';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { guiCommand } from '../cli/src/commands/gui';
import { refreshContextForHost } from '../cli/src/lib/context-refresh';
import type { InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = path.resolve(__dirname, '..');
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'coding-standards/csharp';
const cpp = 'coding-standards/cpp';
const initial = [
  { name: 'coding-standards/python', version: '0.7.0', pinnedAt: 'retained', custom: 42 },
  { name: cpp, version: '1.0.0', pinnedAt: 'retained', custom: 'cpp' },
  { name: 'external/unavailable', version: '9.0.0', custom: true }
];
let root: string;
const configPath = () => path.join(root, '.augment/extensions.json');
const read = () => JSON.parse(fs.readFileSync(configPath(), 'utf8'));
function command(args: string[], expected = 0) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root, encoding: 'utf8', timeout: 30000, windowsHide: true, shell: false,
    env: { ...process.env, TYPESAFE_API_KEY: '', NO_COLOR: '1' }
  });
  expect(result.status, `${args.join(' ')}\n${result.stdout}\n${result.stderr}`).toBe(expected);
  return result.stdout;
}
async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
  const prompt: InteractivePrompt = { prompt: vi.fn(async (questions: any) => {
    inspect?.(questions);
    if (!answers.length) throw new Error('Unexpected prompt');
    return answers.shift();
  }) as InteractivePrompt['prompt'] };
  await guiCommand({ project: root }, prompt);
  expect(answers).toHaveLength(0);
}
beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx csharp consumer '));
  fs.mkdirSync(path.join(root, '.augment'));
  fs.mkdirSync(path.join(root, '.git'));
  fs.writeFileSync(configPath(), JSON.stringify({ version: 'legacy', modules: initial, settings: { custom: true } }));
});
afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(root, { recursive: true, force: true });
});

describe('canonical C# module', () => {
  it('loads complete guidance with synchronized metadata, inventories, counts and relative links', () => {
    const module = findModule(id);
    expect(module).not.toBeNull();
    if (!module) return;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    for (const key of ['name', 'displayName', 'version', 'description', 'type', 'language', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(manifest.name).toBe('csharp-standards');
    expect(manifest.version).toBe('1.2.0');
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    const files = listModuleFiles(module.path).map(f => f.relativePath.replace(/\\/g, '/'));
    expect([...manifest.files].sort()).toEqual([...files].sort());
    expect([...metadata.files.rules].sort()).toEqual([...module.rules].sort());
    expect([...metadata.files.examples].sort()).toEqual([...module.examples].sort());
    expect(module.rules).toHaveLength(8);
    const count = calculateModuleCharacterCount(module.path);
    expect(count).toBeGreaterThan(20000);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(module.path, 'README.md'), 'utf8')).toContain(`${count} characters`);
    for (const file of files) {
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      expect(content).not.toContain(String.fromCharCode(0x2014));
      if (file.startsWith('rules/')) expect(content.length).toBeGreaterThan(1500);
      if (!file.endsWith('.md')) continue;
      const prose = content.replace(/```[\s\S]*?```/g, '');
      for (const link of prose.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
        if (/^https?:|^#/.test(link[1])) continue;
        expect(fs.existsSync(path.resolve(module.path, path.dirname(file), link[1].split('#')[0])), `${file}: ${link[1]}`).toBe(true);
      }
    }
  });

  it('declares both supported example TFMs and their matching C# defaults', () => {
    const module = findModule(id)!;
    const project = fs.readFileSync(path.join(module.path, 'examples/CSharpExamples.csproj'), 'utf8');
    expect(project).toContain('<TargetFrameworks>net10.0;net11.0</TargetFrameworks>');
    expect(project).not.toContain('<LangVersion>');
    expect(project).toContain("'$(TargetFramework)' == 'net10.0'");
    expect(project).toContain("'$(TargetFramework)' == 'net11.0'");
    const examplesGuide = fs.readFileSync(path.join(module.path, 'examples/README.md'), 'utf8');
    expect(examplesGuide).toContain('net10.0/C# 14');
    expect(examplesGuide).toContain('net11.0/C# 15');
  });

  it.each(['C#', 'csharp', ' C sharp ', 'c-sharp', 'CsHaRp', ' C# ', '.NET', 'dotnet'])('discovers literal search %s without conflating C, C++, or Q#', query => {
    const matches = discoverModules().filter(m => moduleMatchesSearch(m, query));
    expect(matches.map(m => m.fullName)).toContain(id);
    for (const other of ['c', 'cpp', 'q']) expect(matches.map(m => m.fullName)).not.toContain(`coding-standards/${other}`);
    expect(findModule('csharp-standards')?.fullName).toBe(id);
    expect(discoverModules().filter(m => m.fullName === id)).toHaveLength(1);
    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
  });

  it('rejects malformed fixture metadata, missing documentation, missing assets and escaped assets', () => {
    const module = findModule(id)!;
    expect(module).not.toBeNull();
    const fixture = path.join(root, 'broken module');
    fs.mkdirSync(fixture);
    fs.writeFileSync(path.join(fixture, 'module.json'), '{');
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).valid).toBe(false);
    expect(validateModuleMetadata({ ...module.metadata, tags: 'csharp' }).valid).toBe(false);
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify(module.metadata));
    expect(validateModuleStructure(fixture).errors).toContain('Missing required file: README.md');
    expect(resolveModuleFilePath(module.path, 'examples/missing.cs').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '../cpp/module.json').path).toBeNull();
  });

  it.each(['sample.cs', 'sample.csproj', 'NuGet.Config'])('includes %s in existing project-agnostic validation', file => {
    fs.writeFileSync(path.join(root, file), '/home/fixture/project');
    expect(validateProjectAgnostic(root).warnings.some(warning => warning.includes(file))).toBe(true);
  });
});

describe('C# and C++ consumer integration', () => {
  it('lists, searches, shows all guidance, validates, links repeatedly and independently unlinks', () => {
    expect(JSON.parse(command(['list', '--json'])).some((m: any) => m.name === id)).toBe(true);
    for (const query of ['C#', 'csharp', 'C sharp', 'c-sharp', '.NET', 'dotnet']) expect(command(['search', query])).toContain(id);
    expect(command(['show', id, 'examples/Program.cs', '--format', 'text'])).toMatch(/Language:\s+C#/);
    for (const language of [id, cpp]) {
      expect(command(['validate', language])).toMatch(/All validations passed|Validation passed with warnings/);
      const module = findModule(language)!;
      for (const rule of module.rules) expect(command(['show', language, `rules/${rule}`, '--format', 'text']))
        .toContain(fs.readFileSync(path.join(module.path, 'rules', rule), 'utf8').trim());
    }
    command(['link', id]); command(['link', id]);
    expect(read().modules.filter((m: any) => m.name === id)).toHaveLength(1);
    expect(read().modules.find((m: any) => m.name === id)).toMatchObject({ name: id, version: '1.2.0' });
    expect(read().modules.slice(0, 3)).toEqual(initial);
    expect(command(['list', '--linked', '--json'])).toContain(id);
    const before = fs.readFileSync(configPath(), 'utf8');
    command(['link', 'coding-standards/missing-csharp'], 1);
    command(['show', id, '../cpp/module.json'], 1);
    command(['show', id, 'examples/missing.cs'], 1);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
    command(['unlink', cpp]);
    expect(read().modules.some((m: any) => m.name === id)).toBe(true);
    command(['unlink', id]);
    expect(read().modules).toEqual([initial[0], initial[2]]);
    expect(read().settings.custom).toBe(true);
  }, 60000);

  it('links from filtered search, refreshes and restarts, browses assets, cancels and removes either language independently', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    await session([
      { action: 'search' }, { searchTerm: ' C# ' }, { linkNow: true }, { selectedModules: [id] }, { confirm: true },
      { action: 'search' }, { searchTerm: 'csharp' }, { linkNow: true }, { selectedModules: [id] }, { action: 'exit' }
    ], questions => {
      const checkbox = questions.find(q => q.name === 'selectedModules');
      if (checkbox) expect(checkbox.choices.map((c: any) => c.value)).toEqual([id]);
    });
    expect(read().modules.slice(0, 3)).toEqual(initial);
    expect(read().modules.find((m: any) => m.name === id)).toMatchObject({ name: id, version: '1.2.0' });
    expect(read().settings.custom).toBe(true);
    for (const language of [id, cpp]) {
      const module = findModule(language)!;
      const assets = getGuiModuleAssets(module);
      expect(assets).toContain('README.md');
      await session([
        { action: 'browse-modules' }, { moduleId: language }, { asset: `rules/${module.rules[0]}` },
        { asset: module.examples.includes('Program.cs') ? 'examples/Program.cs' : 'examples/ownership.cpp' },
        { asset: 'back' }, { action: 'exit' }
      ]);
      expect(log.mock.calls.flat().join('\n')).toContain(`Linked version: ${module.metadata.version}`);
    }
    const before = fs.readFileSync(configPath(), 'utf8');
    await session([{ action: 'search' }, { searchTerm: 'C#' }, { linkNow: true }, { selectedModules: [] }, { confirm: false }, { action: 'exit' }]);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
    for (const [query, language] of [['C++', cpp], ['C#', id]]) {
      await session([{ action: 'search' }, { searchTerm: query }, { linkNow: true }, { selectedModules: [] }, { confirm: true }, { action: 'exit' }]);
      expect(read().modules.some((m: any) => m.name === language)).toBe(false);
      if (language === cpp) expect(read().modules.some((m: any) => m.name === id)).toBe(true);
    }
    expect(read().modules).toEqual([initial[0], initial[2]]);
    expect(errors).not.toHaveBeenCalled();
    expect(fs.existsSync(path.join(root, '.augx-decision'))).toBe(false);
  }, 30000);

  it('keeps invalid configuration and rejected asset choices unchanged and reports recoverable failures', async () => {
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const before = fs.readFileSync(configPath(), 'utf8');
    for (const asset of ['../../outside', 'examples/missing.cs']) {
      await session([{ action: 'browse-modules' }, { moduleId: id }, { asset }, { action: 'exit' }]);
      expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
    }
    expect(errors.mock.calls.flat().join()).toContain('Asset is unavailable');
    fs.writeFileSync(configPath(), 'private-invalid-config');
    await session([]);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe('private-invalid-config');
    expect(errors.mock.calls.flat().join()).toContain('invalid JSON');
  });

  it('exports and mirrors both rule sets while preserving hand edits and unrelated links', () => {
    // The unknown entry intentionally stays in other tests; exporters require resolvable modules.
    fs.writeFileSync(configPath(), JSON.stringify({ modules: [initial[0], initial[1]], settings: { custom: true } }));
    command(['link', id]);
    command(['export', '--target', 'all']);
    const targets = ['CLAUDE.md', '.cursor/rules/augx.mdc', '.windsurfrules', '.github/copilot-instructions.md'];
    const before = targets.map(file => fs.readFileSync(path.join(root, file), 'utf8'));
    fs.appendFileSync(path.join(root, targets[1]), '\nRetained export edit\n');
    command(['export', '--target', 'cursor'], 3);
    expect(fs.readFileSync(path.join(root, targets[1]), 'utf8')).toContain('Retained export edit');
    for (const language of [id, cpp]) {
      const module = findModule(language)!;
      const titles = module.rules.map(file => fs.readFileSync(path.join(module.path, 'rules', file), 'utf8').split('\n')[0]);
      for (const body of before) for (const title of titles) expect(body).toContain(title);
      command(['link', language, '--mirror', 'all']);
      const entries = JSON.parse(fs.readFileSync(path.join(root, '.augment/coordination.json'), 'utf8')).mirrors[language];
      for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
        const body = entries.filter((e: any) => e.tool === tool).map((e: any) => fs.readFileSync(path.join(root, e.targetPath), 'utf8')).join('\n');
        for (const title of titles) expect(body).toContain(title);
      }
      const edited = path.join(root, entries[0].targetPath);
      if (fs.lstatSync(edited).isSymbolicLink()) fs.unlinkSync(edited);
      fs.writeFileSync(edited, 'Retained mirror edit\n');
      const unlinkOutput = command(['unlink', language]);
      expect(unlinkOutput).toContain(`Warning: kept hand-edited mirror target(s) for ${language}: ${entries[0].targetPath}`);
      expect(fs.readFileSync(edited, 'utf8')).toBe('Retained mirror edit\n');
      expect(read().modules.some((m: any) => m.name === language)).toBe(false);
    }
    expect(read().modules[0]).toEqual(initial[0]);
  }, 60000);

  it.each([
    ['src/Order.cs', id], ['src/Library.csproj', id],
    ['src/order.cpp', cpp], ['src/order.cc', cpp], ['src/order.cxx', cpp],
    ['src/order.hpp', cpp], ['src/order.hh', cpp], ['src/order.hxx', cpp],
    ['src/order.c++', cpp], ['src/order.h++', cpp], ['src/order.C', cpp], ['src/order.CPP', cpp],
    ['C#', id], ['C++', cpp]
  ])('loads linked language guidance for the path %s through existing context refresh', (file, language) => {
    fs.writeFileSync(configPath(), JSON.stringify({ modules: [{ name: id, version: '1.2.0' }, initial[1]] }));
    const result = refreshContextForHost('codex', { cwd: root, session_id: file, hook_event_name: 'UserPromptSubmit', prompt: `Inspect ${file}` }, {
      stateDirectory: path.join(root, 'context-state'), maxChars: 100000
    });
    expect(result.modules.map(m => m.id)).toContain(language);
    expect(result.modules.map(m => m.id)).not.toContain(language === id ? cpp : id);
  });

  it.each(['src/borrowed.h', 'src/legacy.c', 'unrelated-sentinel'])('does not infer C# or C++ from %s', file => {
    fs.writeFileSync(configPath(), JSON.stringify({ modules: [{ name: id, version: '1.2.0' }, initial[1]] }));
    const result = refreshContextForHost('codex', { cwd: root, session_id: file, hook_event_name: 'UserPromptSubmit', prompt: `Inspect ${file}` }, {
      stateDirectory: path.join(root, 'context-state')
    });
    expect(result.modules).toEqual([]);
  });
});
