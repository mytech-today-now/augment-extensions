import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'domain-rules/supabase';
const databaseId = 'domain-rules/database';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };
const compactText = (value: string) => value.replace(/[\s·]+/g, '');

function supabaseModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Supabase domain guidance integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx supabase '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { custom: true }, custom: { preserve: true },
    }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(
    answers: Record<string, unknown>[],
    allowErrors = false,
    observe?: (questions: any[]) => void,
  ) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async questions => {
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      observe?.(questions as any[]);
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one module with synchronized metadata, exact inventory, and recursive count', () => {
    const module = supabaseModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'supabase',
      displayName: 'Supabase Guidance',
      version: '1.0.0',
      type: 'domain-rules',
      augment: { priority: 'high', category: 'domain-rules', autoLoad: false },
    });
    expect(module.fullName).toBe(id);
    expect(manifest.compatibility).toEqual({ augmentMinVersion: '1.0.0' });
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.installation).toMatchObject({ required: false, dependencies: [] });
    expect(manifest.tags).toEqual(expect.arrayContaining([
      'supabase', 'supabase guidance', 'supabase auth', 'supabase rls',
      'supabase storage', 'supabase realtime', 'supabase edge functions',
      'supabase migrations', 'supabase api keys', 'supabase jwt',
    ]));
    const projectAgnostic = validateProjectAgnostic(modulePath);
    expect(projectAgnostic.warnings).toEqual([]);
    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
      projectAgnostic,
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies', 'compatibility']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.lastUpdated).toBe('2026-12-24');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual([
      'README.md', 'clients/client-boundaries.ts', 'functions/edge-handler.ts',
      'migrations/notes-policies.sql', 'review/production-readiness.md',
      'testing/policy-test-plan.md',
    ].sort());
    expect(metadata.files.documentation.slice().sort()).toEqual(['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain('The verified recursive character count is ' + count.toLocaleString('en-US') + ' characters.');
    const sources = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
    expect(sources).toContain('sources checked on 2026-12-24');
    expect(sources).toContain('https://supabase.com/docs/guides/database/postgres/row-level-security');
    expect(sources).toContain('https://www.postgresql.org/docs/current/ddl-rowsecurity.html');
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain(String.fromCharCode(0x2014));
    }
    expect(fs.readFileSync(path.join(modulePath, 'examples/clients/client-boundaries.ts'), 'utf8'))
      .toContain('Static example only');
    expect(fs.readFileSync(path.join(modulePath, 'examples/migrations/notes-policies.sql'), 'utf8'))
      .toContain('disposable local project');
  });

  it('lists and searches Supabase aliases once without merging broad database guidance', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain(manifest.description);

    for (const query of [
      'Supabase', 'supabase', 'Supabase Guidance', 'Supabase platform',
      'Supabase auth', 'Supabase authorization', 'Supabase RLS',
      'Supabase Storage', 'Supabase Realtime', 'Supabase Edge Functions',
      'Supabase migrations', 'Supabase local development', 'Supabase API keys',
      'Supabase JWT', id,
    ]) {
      expect(moduleMatchesSearch(supabaseModule(), query)).toBe(true);
      const start = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(start).flat().join('\n');
      expect(result).toContain('Module: ' + id);
      expect(result.split('Module: ' + id).length - 1).toBe(1);
      expect(result).not.toContain('Module: ' + databaseId);
      expect(result).not.toContain('Module: domain-rules/postgresql');
      expect(result).not.toContain('Module: coding-standards/sql');
    }

    for (const [query, neighboringId] of [
      ['PostgreSQL', 'domain-rules/postgresql'],
      ['SQL', 'coding-standards/sql'],
      ['database', databaseId],
    ]) {
      expect(moduleMatchesSearch(supabaseModule(), query)).toBe(false);
      const start = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(start).flat().join('\n');
      expect(result).toContain('Module: ' + neighboringId);
      expect(result).not.toContain('Module: ' + id);
    }
    const unlisted = log.mock.calls.length;
    await searchCommand('unlisted-supabase-alias', {});
    expect(log.mock.calls.slice(unlisted).flat().join('\n')).not.toContain('Module: ' + id);
  });

  it('shows the README, Supabase rules, examples, and successful CLI validation', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Supabase Guidance');
    await showModuleCommand(id, 'rules/04-data-api-grants-and-row-security.md', { format: 'text' } as any);
    expect(output()).toContain('RLS');
    await showModuleCommand(id, 'examples/migrations/notes-policies.sql', { format: 'text' } as any);
    expect(output()).toContain('auth.uid()');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('keeps generated and curated catalogs synchronized with the canonical module', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    expect(cliCatalog).toBe(generated);
    for (const catalog of [generated, curatedCatalog]) {
      expect(catalog.split('- **Module**: `' + id + '`').length - 1).toBe(1);
      expect(catalog).toContain(id);
      expect(catalog).toContain(manifest.augment.characterCount.toLocaleString('en-US'));
    }
    expect(curatedCatalog.split('- **Module**: `' + id + '`').length - 1).toBe(1);
  });

  it('rejects malformed metadata, missing declared assets, and unsafe paths', () => {
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'supabase' }).errors.join('\n'))
      .toContain('tags must be an array');
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.txt'] }).errors.join('\n'))
      .toContain('must stay within the module');
    expect(resolveModuleFilePath(modulePath, '../database/README.md').path).toBeNull();

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'rules/01-platform-architecture-and-scope.md'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('rules/01-platform-architecture-and-scope.md');

    fs.writeFileSync(path.join(fixture, 'undeclared.txt'), 'not in the manifest');
    expect(filesUnder(fixture).sort()).not.toEqual(manifest.files.slice().sort());
    expect(calculateModuleCharacterCount(fixture)).not.toBe(manifest.augment.characterCount);
  });

  it('browses every GUI asset as static text and preserves state after cancellation', async () => {
    const module = supabaseModule();
    const assets = getGuiModuleAssets(module);
    const expectedAssets = [
      'README.md',
      ...manifest.files.filter((file: string) => file.startsWith('rules/') || file.startsWith('examples/')),
    ].sort();
    expect(assets.slice().sort()).toEqual(expectedAssets);
    const questions: any[] = [];
    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'Supabase' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, false, prompts => questions.push(...prompts));

    const shown = output();
    expect(shown).toContain('Manifest name: supabase');
    expect(shown).toContain('Purpose: ' + manifest.description);
    expect(shown).toContain('Linked version: (not linked)');
    expect(shown).toContain('Cancelled.');
    for (const asset of assets) {
      const contents = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(compactText(shown)).toContain(compactText(contents).slice(0, 80));
    }
    const moduleChoices = questions.filter(question => question.name === 'moduleId')
      .flatMap(question => question.choices || []).map((choice: any) => choice.value);
    expect(moduleChoices.filter(value => value === id).length).toBeGreaterThan(0);
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ custom: true });
    expect(read().custom).toEqual({ preserve: true });
  });

  it('links and unlinks through the generic GUI and preserves a sibling on repeats and cancellation', async () => {
    const linkedAtAssetPrompt: boolean[] = [];
    await session([
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] },
      { asset: 'back' }, { action: 'exit' },
    ], false, questions => {
      if (questions[0]?.name === 'asset') {
        linkedAtAssetPrompt.push(read().modules.some((record: any) => record.name === id));
      }
    });

    expect(linkedAtAssetPrompt).toEqual([false, true, true, true, false, false]);
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('No changes made.');
    expect(output()).toContain('Cancelled.');
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ custom: true });
    expect(read().custom).toEqual({ preserve: true });
  });

  it('fails closed for invalid selections and unsafe assets without changing project configuration', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: 'Supabase' }, { linkNow: true },
      { selectedModules: ['coding-standards/typescript'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../../database/README.md' },
      { action: 'exit' },
    ], true);
    const failureText = errors.mock.calls.flat().join('\n');
    expect(failureText).toContain('Invalid module selection');
    expect(failureText).toContain('Asset is unavailable');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });
});
