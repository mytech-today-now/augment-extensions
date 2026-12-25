import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import {
  calculateModuleCharacterCount,
  discoverModules,
  findModule,
  listModuleFiles,
  loadModule,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { generateModulesCatalog } from '../cli/src/utils/modules-catalog';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import { guiCommand } from '../cli/src/commands/gui';
import { refreshContextForHost } from '../cli/src/lib/context-refresh';
import type { InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = path.resolve(__dirname, '..');
const cli = path.join(repository, 'cli/dist/cli.js');
const id = 'coding-standards/sql';
const expectedRules = [
  'style-and-formatting.md',
  'dialect-awareness.md',
  'query-construction.md',
  'schema-and-ddl.md',
  'security.md',
  'performance.md',
  'transactions-and-concurrency.md',
  'error-handling-and-observability.md',
  'testing-and-tooling.md'
];
const initial = [
  { name: 'coding-standards/python', version: '1.1.0', pinnedAt: 'retained', custom: 'python' },
  { name: 'external/unavailable', version: '9.0.0', custom: true }
];
let root: string;
const configPath = () => path.join(root, '.augment/extensions.json');
const read = () => JSON.parse(fs.readFileSync(configPath(), 'utf8'));

function command(args: string[], expected = 0): string {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: root,
    encoding: 'utf8',
    timeout: 60000,
    windowsHide: true,
    shell: false,
    env: { ...process.env, TYPESAFE_API_KEY: '', NO_COLOR: '1' }
  });
  expect(result.status, `${args.join(' ')}\n${result.stdout}\n${result.stderr}`).toBe(expected);
  return result.stdout;
}

async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
  const prompt: InteractivePrompt = {
    prompt: vi.fn(async (questions: any) => {
      inspect?.(questions);
      if (!answers.length) throw new Error('Unexpected prompt');
      return answers.shift();
    }) as InteractivePrompt['prompt']
  };
  await guiCommand({ project: root }, prompt);
  expect(answers).toHaveLength(0);
}

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx sql consumer '));
  fs.mkdirSync(path.join(root, '.augment'));
  fs.mkdirSync(path.join(root, '.git'));
  fs.writeFileSync(configPath(), JSON.stringify({
    version: 'legacy',
    modules: initial,
    settings: { custom: true }
  }));
});

afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(root, { recursive: true, force: true });
});

describe('canonical SQL module', () => {
  it('loads all requested rules and examples with synchronized manifests and exact counts', () => {
    const module = findModule(id);
    expect(module).not.toBeNull();
    if (!module) return;

    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    for (const key of ['name', 'displayName', 'version', 'description', 'type', 'language', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(manifest).toMatchObject({
      name: 'sql-standards',
      version: '1.0.0',
      displayName: 'SQL Coding Standards',
      type: 'coding-standards',
      language: 'sql',
      author: expect.any(String),
      license: 'MIT',
      augment: {
        priority: 'high',
        category: 'coding-standards',
        language: 'sql',
        autoLoad: false
      }
    });
    expect(manifest.tags).toEqual(expect.arrayContaining([
      'sql', 'postgresql', 'mysql', 'mariadb', 't-sql', 'sqlite', 'oracle',
      'query', 'injection', 'performance'
    ]));
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);

    const files = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/'));
    expect([...manifest.files].sort()).toEqual([...files].sort());
    expect([...metadata.files.rules].sort()).toEqual([...module.rules].sort());
    expect([...metadata.files.examples].sort()).toEqual([...module.examples].sort());
    expect(module.rules).toHaveLength(9);
    expect([...module.rules].sort()).toEqual([...expectedRules].sort());
    expect(module.examples).toEqual(expect.arrayContaining([
      'README.md', 'basic-selects.sql', 'parameterized-queries.sql',
      'schema-migrations.sql', 'dialect-notes.md'
    ]));
    const count = calculateModuleCharacterCount(module.path);
    expect(count).toBeGreaterThan(15000);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(module.path, 'README.md'), 'utf8'))
      .toContain(`The exact recursive character count is ${count}.`);

    for (const file of files) {
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      expect(content).not.toContain(String.fromCharCode(0x2014));
      if (file.startsWith('rules/')) expect(content.length).toBeGreaterThan(1500);
      if (!file.endsWith('.md')) continue;
      const prose = content.replace(/```[\s\S]*?```/g, '');
      for (const link of prose.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
        if (/^https?:|^#/.test(link[1])) continue;
        expect(
          fs.existsSync(path.resolve(module.path, path.dirname(file), link[1].split('#')[0])),
          `${file}: ${link[1]}`
        ).toBe(true);
      }
    }
  });

  it.each(['sql', 'postgresql', 'mysql', 'mariadb', 't-sql', 'sqlite', 'oracle'])(
    'discovers literal search %s without an alternate SQL identity',
    query => {
      const matches = discoverModules().filter(module => moduleMatchesSearch(module, query));
      expect(matches.map(module => module.fullName)).toContain(id);
      expect(findModule('sql-standards')?.fullName).toBe(id);
      expect(discoverModules().filter(module => module.fullName === id)).toHaveLength(1);
      expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    }
  );

  it('rejects malformed metadata and resolves missing or escaped declared assets safely', () => {
    const module = findModule(id);
    expect(module).not.toBeNull();
    if (!module) return;

    const fixture = path.join(root, 'broken sql module');
    fs.mkdirSync(fixture);
    fs.writeFileSync(path.join(fixture, 'module.json'), '{');
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).valid).toBe(false);
    expect(validateModuleMetadata({ ...module.metadata, tags: 'sql' }).valid).toBe(false);

    const missingAsset = 'rules/security.md';
    expect(module.metadata.files).toContain(missingAsset);
    fs.cpSync(module.path, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, missingAsset));
    expect(resolveModuleFilePath(fixture, missingAsset).path).toBeNull();
    expect(resolveModuleFilePath(module.path, 'examples/not-declared.sql').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '../database/module.json').path).toBeNull();
    expect(moduleMatchesSearch(module, 'zzznomatch7391')).toBe(false);
  });
});

describe('SQL CLI, GUI, and context integration', () => {
  it('lists, searches, shows, validates, links repeatedly, and unlinks only SQL', () => {
    expect(JSON.parse(command(['list', '--json'])).some((item: any) => item.name === id)).toBe(true);
    for (const query of ['sql', 'postgresql', 'mysql', 't-sql', 'sqlite', 'oracle']) {
      expect(command(['search', query])).toContain(id);
    }
    expect(command(['show', id])).toContain(id);
    expect(command(['validate', id])).toMatch(/All validations passed|Validation passed with warnings/);
    const module = findModule(id)!;
    for (const rule of module.rules) {
      expect(command(['show', id, `rules/${rule}`, '--format', 'text']))
        .toContain(fs.readFileSync(path.join(module.path, 'rules', rule), 'utf8').trim());
    }
    expect(command(['show', id, 'examples/parameterized-queries.sql', '--format', 'text']))
      .toContain('sp_executesql');

    command(['link', id]);
    command(['link', id]);
    expect(read().modules.filter((item: any) => item.name === id)).toHaveLength(1);
    expect(read().modules.slice(0, initial.length)).toEqual(initial);
    expect(command(['list', '--linked', '--json'])).toContain(id);

    const before = fs.readFileSync(configPath(), 'utf8');
    command(['link', 'coding-standards/missing-sql'], 1);
    command(['show', id, '../database/module.json'], 1);
    command(['show', id, 'examples/not-declared.sql'], 1);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);

    command(['unlink', id]);
    expect(read().modules).toEqual(initial);
    expect(read().settings.custom).toBe(true);
  }, 60000);

  it('surfaces SQL in GUI search and browsing, links from the GUI, and reads real assets', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    await session([
      { action: 'search' },
      { searchTerm: 'PostgreSQL' },
      { linkNow: true },
      { selectedModules: [id] },
      { confirm: true },
      { action: 'exit' }
    ], questions => {
      const checkbox = questions.find(question => question.name === 'selectedModules');
      if (checkbox) expect(checkbox.choices.map((choice: any) => choice.value)).toContain(id);
    });
    expect(read().modules.filter((item: any) => item.name === id)).toHaveLength(1);
    expect(read().modules.slice(0, initial.length)).toEqual(initial);
    expect(read().settings.custom).toBe(true);

    await session([
      { action: 'browse-modules' },
      { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/security.md' },
      { asset: 'examples/parameterized-queries.sql' },
      { asset: 'back' },
      { action: 'exit' }
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.map((choice: any) => choice.value)).toContain(id);
    });
    const module = findModule(id)!;
    expect(getGuiModuleAssets(module)).toEqual(expect.arrayContaining([
      'README.md', 'rules/security.md', 'examples/parameterized-queries.sql'
    ]));
    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('SQL Coding Standards');
    expect(output.toLowerCase()).toContain('parameter');
    expect(errors).not.toHaveBeenCalled();

    command(['unlink', id]);
    expect(read().modules).toEqual(initial);
    expect(read().settings.custom).toBe(true);
  }, 30000);

  it('selects the linked module from a .sql path and not an unrelated source path', () => {
    fs.writeFileSync(configPath(), JSON.stringify({
      modules: [{ name: id, version: '1.0.0' }]
    }));
    const result = refreshContextForHost('codex', {
      cwd: root,
      session_id: 'query-file',
      hook_event_name: 'UserPromptSubmit',
      prompt: 'Review src/reports/monthly_query.sql'
    }, { stateDirectory: path.join(root, 'context-state'), maxChars: 100000 });
    expect(result.modules.map(module => module.id)).toContain(id);

    const unrelated = refreshContextForHost('codex', {
      cwd: root,
      session_id: 'javascript-file',
      hook_event_name: 'UserPromptSubmit',
      prompt: 'Review src/reports/monthly_query.js'
    }, { stateDirectory: path.join(root, 'context-state'), maxChars: 100000 });
    expect(unrelated.modules.map(module => module.id)).not.toContain(id);
  });
});
