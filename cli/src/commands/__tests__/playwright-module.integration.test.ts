import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount, discoverModules, findModule, loadModule,
  moduleMatchesSearch, resolveModuleFilePath, validateModuleCategory,
  validateModuleMetadata, validateModuleStructure, validateProjectAgnostic
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/playwright';
const modulePath = path.join(repository, 'augment-extensions', id);
const temporaryRoot = fs.realpathSync(os.tmpdir());
const sibling = { name: 'coding-standards/jest', version: '0.4.0', pinnedAt: 'keep', custom: 7 };
const unavailable = { name: 'external/unavailable', version: '9.0.0', custom: true };
const filesUnder = (root: string): string[] => fs.readdirSync(root, { withFileTypes: true }).flatMap(entry =>
  entry.isDirectory() ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`) : [entry.name]);

function playwrightModule() {
  const module = findModule(id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

describe('Playwright guidance integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(temporaryRoot, 'augx playwright '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({ version: 'legacy', modules: [sibling, unavailable], settings: { preserve: true } }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    jest.restoreAllMocks();
    process.exitCode = 0;
    expect(path.dirname(project)).toBe(temporaryRoot);
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
  }

  function command(args: string[], expected = 0) {
    const result = spawnSync(process.execPath, [path.join(repository, 'cli/dist/cli.js'), ...args], {
      cwd: project, encoding: 'utf8', shell: false, windowsHide: true, timeout: 30000,
      env: { ...process.env, NO_COLOR: '1', TYPESAFE_API_KEY: '' },
    });
    expect({ args, status: result.status, error: result.error?.message, stderr: result.stderr })
      .toMatchObject({ status: expected, error: undefined });
    return result.stdout;
  }

  it('validates the complete manifest, sidecar, version, file inventory and exact recursive count', () => {
    const module = playwrightModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'playwright-standards', displayName: 'Playwright Testing Standards', version: '1.0.0',
      type: 'coding-standards', dependencies: [], augment: { priority: 'high', category: 'coding-standards' },
    });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toEqual({ valid: true, errors: [], warnings: [] });
    }
    expect(validateProjectAgnostic(modulePath).errors).toEqual([]);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect([...manifest.files].sort()).toEqual(filesUnder(modulePath).sort());
    expect([...metadata.files.rules].sort()).toEqual([...module.rules].sort());
    expect([...metadata.files.examples].sort()).toEqual(filesUnder(path.join(modulePath, 'examples')).sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md', 'VERSION']);
    expect(module.rules).toHaveLength(5);
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8')).toContain(`count is ${count.toLocaleString('en-US')}.`);
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect([...content].every(character => {
        const code = character.charCodeAt(0);
        return [9, 10, 13].includes(code) || (code >= 32 && code <= 126);
      })).toBe(true);
      if (file.endsWith('.md')) {
        for (const match of content.matchAll(/\]\(([^)#]+)(?:#[^)]*)?\)/g)) {
          if (!/^https?:/.test(match[1])) expect(fs.existsSync(path.resolve(modulePath, path.dirname(file), match[1]))).toBe(true);
        }
      }
    }
  });

  it.each(['Playwright', ' pLaYwRiGhT-StAnDaRdS ', id, 'e2e', 'browser-testing', 'web-first-assertions', 'cross-browser'])(
    'finds the canonical module through shared discovery and GUI search for %s', async query => {
      expect(discoverModules().filter(module => module.fullName === id)).toHaveLength(1);
      expect(moduleMatchesSearch(playwrightModule(), query)).toBe(true);
      const before = fs.readFileSync(configPath, 'utf8');
      await session([{ action: 'search' }, { searchTerm: query }, { linkNow: false },
        { viewDetails: false }, { action: 'exit' }]);
      expect(output()).toContain(`Playwright Testing Standards (${id}) available v1.0.0`);
      expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
      expect(errors).not.toHaveBeenCalled();
    });

  it('runs real CLI discovery, search, show, validation, link and unlink while preserving configuration', () => {
    expect(JSON.parse(command(['list', '--json'])).some((module: any) => module.name === id)).toBe(true);
    for (const query of ['PLAYWRIGHT', 'playwright-standards', 'e2e', 'web-first-assertions']) {
      expect(command(['search', query])).toContain(id);
    }
    expect(JSON.parse(command(['show', id, '--json']))).toMatchObject({ name: id, version: '1.0.0' });
    expect(command(['show', 'module', id, 'examples/tests/catalog.spec.ts', '--format', 'text']))
      .toContain('filters the catalog by its accessible search control');
    expect(command(['validate', id])).toContain('Character count matches declaration');
    command(['link', id]);
    command(['link', id]);
    expect(read().modules.filter((module: any) => module.name === id)).toHaveLength(1);
    expect(command(['list', '--linked'])).toContain(id);
    command(['unlink', id]);
    expect(read().modules).toEqual([sibling, unavailable]);
    expect(read().settings).toEqual({ preserve: true });
    const before = fs.readFileSync(configPath, 'utf8');
    command(['link', 'coding-standards/no-such-playwright'], 1);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('browses the real README, rule and TS/JS assets as static content without launching a process', async () => {
    const cp = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(cp, 'spawn').mockImplementation(() => { throw new Error('Unexpected execution'); });
    const sync = jest.spyOn(cp, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected execution'); });
    const exec = jest.spyOn(cp, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected execution'); });
    expect(getGuiModuleAssets(playwrightModule())).toEqual(expect.arrayContaining([
      'README.md', 'rules/02-locators-and-assertions.md', 'examples/tests/catalog.spec.ts', 'examples/tests/api.spec.cjs',
    ]));
    const before = fs.readFileSync(configPath, 'utf8');
    await session([{ action: 'search' }, { searchTerm: 'playwright-standards' }, { linkNow: false },
      { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
      { asset: 'rules/02-locators-and-assertions.md' }, { asset: 'examples/tests/catalog.spec.ts' },
      { asset: 'examples/tests/api.spec.cjs' }, { asset: 'back' }, { action: 'exit' }]);
    for (const text of [`ID: ${id}`, 'Manifest name: playwright-standards', 'Available version: 1.0.0',
      'Category: coding-standards', '# Playwright Testing Standards', '# Locators and assertions',
      'filters the catalog', 'reads the real local catalog API contract']) expect(output()).toContain(text);
    expect(spawn).not.toHaveBeenCalled();
    expect(sync).not.toHaveBeenCalled();
    expect(exec).not.toHaveBeenCalled();
    expect(errors).not.toHaveBeenCalled();
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('links from filtered GUI search, refreshes persisted badges and unlinks through details', async () => {
    await session([{ action: 'search' }, { searchTerm: 'playwright-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' }]);
    expect(read().modules).toEqual([sibling, unavailable, expect.objectContaining({ name: id, version: '1.0.0' })]);
    let visits = 0;
    await session([{ action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [id] }, { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' }], questions => {
        const checkbox = questions.find(question => question.name === 'selectedModules');
        if (checkbox) {
          visits++;
          expect(checkbox.choices).toHaveLength(1);
          expect(checkbox.choices[0]).toMatchObject({ value: id, checked: true });
          expect(checkbox.choices[0].name).toContain('[linked] Playwright Testing Standards');
        }
      });
    expect(visits).toBe(3);
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(read().modules).toEqual([sibling, unavailable]);
    expect(read().settings).toEqual({ preserve: true });
    expect(errors).not.toHaveBeenCalled();
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('keeps cancellation, blank search and unavailable asset failures nonmutating and recoverable', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([{ action: 'search' }, { searchTerm: ' ' },
      { action: 'search' }, { searchTerm: 'playwright-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../java/README.md' },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/missing.ts' }, { action: 'exit' }]);
    expect(errors.mock.calls.flat().join('\n')).toContain('Asset is unavailable');
    expect(output()).toContain('Goodbye');
    expect(resolveModuleFilePath(modulePath, '../java/README.md').path).toBeNull();
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
    fs.writeFileSync(configPath, '{invalid-json');
    await session([]);
    expect(process.exitCode).toBe(1);
    expect(fs.readFileSync(configPath, 'utf8')).toBe('{invalid-json');
  });

  it('rejects invalid module fixtures and keeps generated and maintained catalogs synchronized', () => {
    const fixture = path.join(project, 'invalid-module');
    fs.mkdirSync(fixture);
    expect(loadModule(fixture)).toBeNull();
    expect(validateModuleStructure(fixture).valid).toBe(false);
    expect(validateModuleMetadata({ ...playwrightModule().metadata, tags: 'playwright' }).valid).toBe(false);
    const generated = generateModulesCatalog();
    expect(fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n')).toBe(generated);
    for (const catalog of [generated, fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')]) {
      expect(catalog).toContain('### Playwright Testing Standards');
      expect(catalog).toContain(`\`${id}\``);
    }
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain('`playwright`');
  });
});
