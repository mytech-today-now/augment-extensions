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

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'domain-rules/redis';
const databaseId = 'domain-rules/database';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/typescript', version: '2.1.0', pinnedAt: 'preserved', custom: 7 };
const requiredAssets = [
  'README.md',
  'rules/01-version-scope-types-and-keys.md',
  'rules/09-performance-observability-and-testing.md',
  'examples/README.md',
  'examples/messaging/stream-consumer-group.redis',
  'examples/patterns/cache-aside.redis',
  'examples/patterns/fixed-window-rate-limit.lua',
  'examples/review/data-lifecycle-checklist.md',
  'examples/security/least-privilege.acl',
];
const compactText = (value: string) => value.replace(/[\s·]+/g, '');

function redisModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Redis domain guidance integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx redis guidance '));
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

  it('discovers one canonical module with synchronized metadata and exact recursive inventory', () => {
    const module = redisModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const actualFiles = filesUnder(modulePath).sort();
    const actualExamples = filesUnder(path.join(modulePath, 'examples')).sort();

    expect(discovered).toHaveLength(1);
    expect(module.fullName).toBe(id);
    expect(module.metadata).toMatchObject({
      name: 'redis',
      displayName: 'Redis Guidance',
      version: '1.0.0',
      type: 'domain-rules',
      augment: { priority: 'high', category: 'domain-rules', autoLoad: false },
    });
    expect(manifest.compatibility).toEqual({ augmentMinVersion: '1.0.0' });
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.installation).toMatchObject({ required: false, dependencies: [] });
    expect(manifest.tags).toEqual(expect.arrayContaining(['redis', 'redis-cache', 'redis streams', 'redis acl']));
    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
      validateProjectAgnostic(modulePath),
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies', 'compatibility']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.lastUpdated).toBe('2026-12-17');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(actualExamples);
    expect(metadata.files.documentation.slice().sort()).toEqual(['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    const count = calculateModuleCharacterCount(modulePath);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(manifest.augment.characterCount).toBeLessThan(50000);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain('The verified recursive character count is ' + count + ' characters.');
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8')).toContain('Checked on 2026-12-17');
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain(String.fromCharCode(0x2014));
    }
  });

  it('lists Redis and resolves case-insensitive aliases without merging database guidance', async () => {
    const database = discoverModules().find(candidate => candidate.fullName === databaseId);
    expect(database).toBeDefined();
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Project-agnostic Redis Open Source guidance');

    for (const query of ['Redis', 'redis', 'Redis Open Source', 'redis-cache', 'redis streams', 'redis acl', id]) {
      expect(moduleMatchesSearch(redisModule(), query)).toBe(true);
      const start = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(start).flat().join('\n');
      expect(result).toContain('Module: ' + id);
      expect(result.split('Module: ' + id).length - 1).toBe(1);
    }
    expect(moduleMatchesSearch(redisModule(), '')).toBe(true);
    expect(moduleMatchesSearch(redisModule(), 'unlisted-redis-alias')).toBe(false);
    expect(moduleMatchesSearch(database!, 'Redis')).toBe(false);
  });

  it('shows the README, nested rule and example assets, and validates the module', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Redis Guidance');
    await showModuleCommand(id, 'rules/03-atomicity-transactions-and-retries.md', { format: 'text' } as any);
    expect(output()).toContain('ambiguous');
    await showModuleCommand(id, 'examples/patterns/fixed-window-rate-limit.lua', { format: 'text' } as any);
    expect(output()).toContain('redis.call("INCR"');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, missing declared assets, and unsafe paths', () => {
    expect(validateModuleMetadata({ ...manifest, name: '', tags: 'redis' }).errors.join('\n'))
      .toContain('tags must be an array');
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.txt'] }).errors.join('\n'))
      .toContain('must stay within the module');
    expect(resolveModuleFilePath(modulePath, '../../outside.txt').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'examples/patterns/cache-aside.redis').path)
      .toBe(path.join(modulePath, 'examples/patterns/cache-aside.redis'));

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'rules/01-version-scope-types-and-keys.md'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('rules/01-version-scope-types-and-keys.md');

    fs.writeFileSync(path.join(fixture, 'undeclared.txt'), 'not in the manifest');
    expect(filesUnder(fixture).sort()).not.toEqual(manifest.files.slice().sort());
    expect(calculateModuleCharacterCount(fixture)).not.toBe(manifest.augment.characterCount);
  });

  it('browses every declared nested asset and preserves state after cancellation', async () => {
    const module = redisModule();
    const assets = getGuiModuleAssets(module);
    const expectedAssets = manifest.files.filter((file: string) => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    expect(assets).toEqual(expectedAssets);
    expect(assets).toEqual(expect.arrayContaining(requiredAssets));
    const questions: any[] = [];
    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'redis-cache' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, false, prompts => questions.push(...prompts));

    const shown = output();
    expect(shown).toContain('Manifest name: redis');
    expect(shown).toContain('Purpose: ' + manifest.description);
    expect(shown).toContain('Linked version: (not linked)');
    expect(shown).toContain('Cancelled.');
    for (const asset of assets) {
      const contents = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(compactText(shown)).toContain(compactText(contents).slice(0, 80));
    }
    const moduleChoices = questions.filter(question => question.name === 'moduleId')
      .flatMap(question => question.choices || []).map((choice: any) => choice.value);
    expect(moduleChoices.filter(value => value === id)).toHaveLength(1);
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ custom: true });
    expect(read().custom).toEqual({ preserve: true });
  });

  it('links and unlinks through the generic GUI, handles repeats, and preserves unrelated configuration', async () => {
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
      if (questions[0]?.name === 'asset') linkedAtAssetPrompt.push(read().modules.some((record: any) => record.name === id));
    });

    expect(linkedAtAssetPrompt).toEqual([false, true, true, true, false, false]);
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('No changes made.');
    expect(output()).toContain('Cancelled.');
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ custom: true });
    expect(read().custom).toEqual({ preserve: true });
  });

  it('fails closed for invalid selections and unsafe nested assets', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: 'Redis' }, { linkNow: true },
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
