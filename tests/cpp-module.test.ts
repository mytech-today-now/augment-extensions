import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import {
  calculateModuleCharacterCount, discoverModules, findModule, listModuleFiles,
  loadModule, moduleMatchesSearch, resolveModuleFilePath,
  validateModuleCategory, validateModuleMetadata, validateModuleStructure
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { generateModulesCatalog } from '../cli/src/utils/modules-catalog';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { guiCommand } from '../cli/src/commands/gui';
import type { InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = path.resolve(__dirname, '..');
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'coding-standards/cpp';
let consumer: string;
const configPath = () => path.join(consumer, '.augment/extensions.json');
const initial = { name: 'coding-standards/python', version: '1.1.0', pinnedAt: 'preserved', custom: 7 };
const readConfig = () => JSON.parse(fs.readFileSync(configPath(), 'utf8'));
function command(args: string[], expected = 0, project = consumer) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: project, encoding: 'utf8', timeout: 30000, windowsHide: true,
    env: { ...process.env, TYPESAFE_API_KEY: '', NO_COLOR: '1' }
  });
  expect(result.status, `${args.join(' ')}\n${result.stdout}\n${result.stderr}`).toBe(expected);
  return result.stdout;
}
function scripted(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void): InteractivePrompt {
  return { prompt: vi.fn(async (questions: any) => {
    inspect?.(questions);
    if (!answers.length) throw new Error('Unexpected prompt');
    return answers.shift();
  }) as InteractivePrompt['prompt'] };
}

beforeEach(() => {
  consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'augx cpp unicodé consumer '));
  fs.mkdirSync(path.join(consumer, '.augment'));
  fs.mkdirSync(path.join(consumer, '.git'));
  fs.writeFileSync(configPath(), JSON.stringify({ version: 'legacy', modules: [initial], settings: { custom: true } }));
});
afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(consumer, { recursive: true, force: true });
});

describe('canonical C++ guidance contract', () => {
  it('loads substantive flat rules with synchronized identity, inventories, counts, and links', () => {
    const module = findModule(id)!;
    expect(module).not.toBeNull();
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    for (const field of ['name', 'version', 'displayName', 'description', 'type', 'language', 'tags']) {
      expect(metadata[field]).toEqual(manifest[field]);
    }
    expect(manifest.name).toBe('cpp-standards');
    expect(manifest.version).toBe('1.0.0');
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);
    const files = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/'));
    expect([...manifest.files].sort()).toEqual([...files].sort());
    expect([...metadata.files.rules].sort()).toEqual([...module.rules].sort());
    expect([...metadata.files.examples].sort()).toEqual([...module.examples].sort());
    expect(module.rules).toHaveLength(7);
    const actual = calculateModuleCharacterCount(module.path);
    expect(manifest.augment.characterCount).toBe(actual);
    expect(metadata.characterCount).toBe(actual);
    expect(actual).toBeLessThan(50000);
    for (const file of files) {
      expect(resolveModuleFilePath(module.path, file).path).toBeTruthy();
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      expect(content).not.toContain(String.fromCharCode(0x2014));
      if (file.startsWith('rules/')) expect(content.length).toBeGreaterThan(2000);
      if (file.endsWith('.md')) {
        const prose = content.replace(/```[\s\S]*?```/g, '');
        for (const match of prose.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
          if (/^https?:|^#/.test(match[1])) continue;
          expect(fs.existsSync(path.resolve(module.path, path.dirname(file), match[1].split('#')[0])), `${file}: ${match[1]}`).toBe(true);
        }
      }
    }
  });

  it('uses metadata discovery for canonical lookup, punctuation searches, GUI assets, and catalog output', () => {
    const module = findModule(id)!;
    expect(findModule('cpp-standards')?.fullName).toBe(id);
    expect(discoverModules().filter(m => m.fullName === id)).toHaveLength(1);
    for (const term of ['cpp', 'C++', ' c++ ', 'CPP-STANDARDS']) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(getGuiModuleAssets(module)).toEqual(expect.arrayContaining([
      'README.md', 'rules/ownership-and-lifetime.md', 'examples/CMakeLists.txt', 'examples/quantity.hpp'
    ]));
    const catalog = generateModulesCatalog();
    expect(catalog.split(`- **Module**: \`${id}\``)).toHaveLength(2);
    for (const language of ['c', 'java', 'python']) expect(findModule(`coding-standards/${language}`)).not.toBeNull();
  });

  it('detects malformed metadata, absent required documentation, and missing requested content in isolated fixtures', () => {
    const module = findModule(id)!;
    expect(validateModuleMetadata({ ...module.metadata, tags: 'cpp' }).errors).toContain('tags must be an array');
    const fixture = path.join(consumer, 'broken module');
    fs.mkdirSync(fixture);
    fs.writeFileSync(path.join(fixture, 'module.json'), '{');
    expect(validateModuleStructure(fixture).valid).toBe(false);
    expect(loadModule(fixture)).toBeNull();
    fs.writeFileSync(path.join(fixture, 'module.json'), JSON.stringify(module.metadata));
    expect(validateModuleStructure(fixture).errors).toContain('Missing required file: README.md');
    expect(resolveModuleFilePath(module.path, 'rules/missing.md').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '../c/module.json').path).toBeNull();
  });
});

describe('real C++ consumer workflows', () => {
  it('lists, searches, shows every rule, validates, links repeatedly, and preserves existing modules on failure and unlink', () => {
    expect(JSON.parse(command(['list', '--json'])).some((m: any) => m.name === id)).toBe(true);
    for (const query of ['cpp', 'C++']) expect(command(['search', query])).toContain(id);
    expect(command(['validate', id])).toMatch(/All validations passed|Validation passed with warnings/);
    for (const rule of findModule(id)!.rules) {
      expect(command(['show', id, `rules/${rule}`, '--format', 'text'])).toContain(
        fs.readFileSync(path.join(findModule(id)!.path, 'rules', rule), 'utf8').trim()
      );
    }
    for (const target of [id, id, 'coding-standards/c', 'coding-standards/java']) command(['link', target]);
    expect(readConfig().modules.filter((m: any) => m.name === id)).toHaveLength(1);
    expect(readConfig().modules[0]).toEqual(initial);
    expect(command(['list', '--linked', '--json'])).toContain(id);
    const before = fs.readFileSync(configPath(), 'utf8');
    command(['link', 'coding-standards/nonexistent-cpp-fixture'], 1);
    command(['show', id, 'rules/missing.md'], 1);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
    command(['unlink', id]);
    expect(readConfig().modules.map((m: any) => m.name)).toEqual([initial.name, 'coding-standards/c', 'coding-standards/java']);
    expect(readConfig().settings.custom).toBe(true);
    command(['unlink', 'coding-standards/c']);
  }, 60000);

  it('searches, inspects, selects, and links C++ through the dynamic interactive manager', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answers = [
      { action: 'search' }, { searchTerm: 'C++' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, { asset: 'rules/ownership-and-lifetime.md' }, { asset: 'manage' },
      { selectedModules: [id] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
    ];
    let sawChoice = false;
    await guiCommand({ project: consumer }, scripted(answers, questions => {
      const selector = questions.find(q => q.name === 'selectedModules');
      if (selector) {
        expect(selector.choices.some((choice: any) => choice.value === id && choice.name.includes('C++'))).toBe(true);
        sawChoice = true;
      }
    }));
    expect(answers).toHaveLength(0);
    expect(sawChoice).toBe(true);
    expect(readConfig().modules[0]).toEqual(initial);
    expect(readConfig().modules.some((m: any) => m.name === id)).toBe(true);
    expect(log.mock.calls.flat().join('\n')).toContain('Make each resource');
    expect(errors).not.toHaveBeenCalled();
  });

  it('exports and mirrors all actual rules, preserves edited targets, and keeps live tasks out of static output', () => {
    command(['link', id]);
    const module = findModule(id)!;
    const titles = module.rules.map(rule => fs.readFileSync(path.join(module.path, 'rules', rule), 'utf8').split('\n')[0]);
    command(['export', '--target', 'all']);
    const outputs = ['CLAUDE.md', '.cursor/rules/augx.mdc', '.windsurfrules', '.github/copilot-instructions.md'];
    const before = outputs.map(file => fs.readFileSync(path.join(consumer, file), 'utf8'));
    for (const body of before) {
      for (const title of titles) expect(body).toContain(title);
      expect(body).not.toMatch(/bd-[a-z0-9]+/);
    }
    command(['export', '--target', 'all']);
    expect(outputs.map(file => fs.readFileSync(path.join(consumer, file), 'utf8'))).toEqual(before);
    expect(before.every(body => !body.includes('### Live Task Context via Beads MCP'))).toBe(true);
    const mcpProject = path.join(consumer, 'MCP project');
    fs.mkdirSync(path.join(mcpProject, '.augment/mcp'), { recursive: true });
    fs.copyFileSync(configPath(), path.join(mcpProject, '.augment/extensions.json'));
    fs.writeFileSync(path.join(mcpProject, '.augment/mcp/servers.json'), JSON.stringify({ servers: [{ id: 'beads', command: 'fixture-only' }] }));
    command(['export', '--target', 'all'], 0, mcpProject);
    for (const file of outputs) {
      const body = fs.readFileSync(path.join(mcpProject, file), 'utf8');
      expect(body.split('### Live Task Context via Beads MCP')).toHaveLength(2);
      for (const operation of ['tasks/list', 'tasks/get', 'dependencies/list', 'status/get']) expect(body).toContain(operation);
      expect(body).not.toMatch(/bd-[a-z0-9]+/);
    }
    fs.appendFileSync(path.join(consumer, '.cursor/rules/augx.mdc'), '\nRetained user edit\n');
    const edited = fs.readFileSync(path.join(consumer, '.cursor/rules/augx.mdc'), 'utf8');
    command(['export', '--target', 'cursor'], 3);
    expect(fs.readFileSync(path.join(consumer, '.cursor/rules/augx.mdc'), 'utf8')).toBe(edited);
    command(['link', id, '--mirror', 'all']);
    const mirrors = JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors[id];
    for (const tool of ['claude-code', 'cursor', 'windsurf', 'copilot']) {
      const body = mirrors.filter((entry: any) => entry.tool === tool)
        .map((entry: any) => fs.readFileSync(path.join(consumer, entry.targetPath), 'utf8')).join('\n');
      for (const title of titles) expect(body).toContain(title);
    }
    const mirrorPath = path.join(consumer, mirrors[0].targetPath);
    // Replace a disposable symlink before editing, so the module source is never written.
    if (fs.lstatSync(mirrorPath).isSymbolicLink()) fs.unlinkSync(mirrorPath);
    fs.writeFileSync(mirrorPath, 'Retained edited mirror\n');
    const unlinkOutput = command(['unlink', id]);
    expect(unlinkOutput).toContain(`Warning: kept hand-edited mirror target(s) for ${id}: ${mirrors[0].targetPath}`);
    expect(fs.readFileSync(mirrorPath, 'utf8')).toBe('Retained edited mirror\n');
    expect(readConfig().modules).toEqual([initial]);
    expect(JSON.parse(fs.readFileSync(path.join(consumer, '.augment/coordination.json'), 'utf8')).mirrors?.[id])
      .toBeUndefined();
  }, 60000);
});
