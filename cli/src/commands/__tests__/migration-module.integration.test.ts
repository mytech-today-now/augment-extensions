import * as childProcess from 'child_process';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  findModule,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module,
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const repository = path.resolve(__dirname, '../../../..');
const extensionsRoot = path.join(repository, 'augment-extensions');
const id = 'workflows/migration';
const modulePath = path.join(extensionsRoot, id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'workflows/token-budget', version: '1.0.0', pinnedAt: 'preserved', custom: 8 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Migration workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx migration workflow '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    fs.mkdirSync(path.join(project, '.git'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'fixture',
      modules: [sibling],
      settings: { preserve: true },
      custom: { source: 'migration fixture' },
    }));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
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
    expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with valid inventory, guidance, links, and catalogs', () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    if (!module) throw new Error('Missing module: ' + id);

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'migration', displayName: 'Migration Workflow', version: '1.0.0', type: 'workflows',
      augment: { category: 'workflows' },
    });
    for (const term of [
      id, 'framework migration', 'language migration', 'runtime upgrade', 'Cursor to Claude Code',
      'Next.js App Router', 'compatibility evidence',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'volcano taxonomy')).toBe(false);
    expect(findModule('workflows/migration-does-not-exist')).toBeNull();

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const allText = manifest.guiAssets
      .map((asset: string) => fs.readFileSync(path.join(modulePath, asset), 'utf8')).join('\n').toLowerCase();
    for (const requirement of [
      'supported version range', 'owners', 'success criteria', 'build and release', 'data integrity',
      'verified', 'uncertain', 'unsupported', 'owner decision', 'route-by-route', 'compatibility layer',
      'feature flag', 'direct cutover', 'accessibility', 'security', 'monitoring', 'reconciliation',
      'forward-fix', 'rules', 'prompts', 'commands', 'skills', 'mcp', 'models', 'permissions',
      'context limits', 'credentials', 'synthetic', 'cursor to claude code', 'pages router', 'app router',
    ]) expect(allText).toContain(requirement);
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8')).toContain('2026-12-30');

    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const target = match[1].split(/\s+/, 1)[0].split('#', 1)[0];
        if (!target || /^[a-z][a-z0-9+.-]*:/i.test(target) || target.startsWith('//')) continue;
        const resolved = path.resolve(path.dirname(path.join(modulePath, file)), target);
        expect(path.relative(extensionsRoot, resolved).startsWith('..')).toBe(false);
        expect(fs.existsSync(resolved)).toBe(true);
      }
    }

    const generated = generateModulesCatalog();
    const curated = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    expect(generated.split('- **Module**: `' + id + '`').length - 1).toBe(1);
    expect(curated.split('- **Module**: `' + id + '`').length - 1).toBe(1);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generated);
    expect(curated).toContain('### Migration Workflow');
    const readme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    expect(readme).toContain('### Workflows (64)');
    expect(readme).toContain('| [Workflows](#workflows) | 64 |');
    expect(readme).toContain('all 169 module manifests maintained in this repository');
    expect(readme.split('(<code>' + id + '</code>)').length - 1).toBe(1);
  });

  it('rejects missing, undeclared, malformed, and path-escaping assets', () => {
    const damagedRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx migration damaged '));
    const damagedModule = path.join(damagedRoot, 'module');
    try {
      fs.cpSync(modulePath, damagedModule, { recursive: true });
      const missingAsset = manifest.guiAssets[manifest.guiAssets.length - 1];
      fs.unlinkSync(path.join(damagedModule, missingAsset));
      const missing = validateModuleStructure(damagedModule);
      expect(missing.valid).toBe(false);
      expect(missing.errors).toContain('Declared file is missing or resolves outside the module: ' + missingAsset);

      const unsafe = validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, '../outside.md'] });
      expect(unsafe.valid).toBe(false);
      expect(unsafe.errors).toContain(`guiAssets[${manifest.guiAssets.length}] must stay within the module: ../outside.md`);

      const undeclared = validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, 'not-listed.md'] });
      expect(undeclared.valid).toBe(false);
      expect(undeclared.errors).toContain(`guiAssets[${manifest.guiAssets.length}] must be declared in files: not-listed.md`);

      const module = findModule(id);
      if (!module) throw new Error('Missing module: ' + id);
      const unsafeGuiModule = {
        ...module,
        metadata: {
          ...module.metadata,
          guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'],
        },
      } as Module;
      expect(getGuiModuleAssets(unsafeGuiModule)).toEqual(manifest.guiAssets.slice().sort());
      const malformed = { ...module, metadata: { ...module.metadata, guiAssets: 'README.md' } } as unknown as Module;
      expect(filterModulesForGui([malformed])).toEqual([]);
    } finally {
      fs.rmSync(damagedRoot, { recursive: true, force: true });
    }
  });

  it('lists, searches, shows, and validates the module through the built CLI', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => childProcess.execFileSync(process.execPath, [cli, ...args], {
      cwd: project,
      encoding: 'utf8',
    });

    const listed = run('list');
    expect(listed).toContain(id);
    expect(listed.split(id).length - 1).toBe(1);

    const searched = run('search', 'framework migration');
    expect(searched).toContain('Module: ' + id);
    expect(searched.split('Module: ' + id).length - 1).toBe(1);

    expect(run('show', id, 'README.md', '--format', 'text')).toContain('# Migration Workflow');
    const validation = run('validate', id, '--verbose');
    expect(validation).toContain('Character count matches declaration');
    expect(validation).toContain('No project-specific content detected');
  });

  it('browses all assets and preserves existing links and user files through cancel, link, and unlink', async () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    if (!module) throw new Error('Missing module: ' + id);
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());
    const original = read();
    const handwritten = path.join(project, '.augment', 'rules', 'handwritten.md');

    await session([
      { action: 'search' }, { searchTerm: 'framework migration' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) expect(actionQuestion.choices.some((choice: any) => choice.value === 'link-workflows')).toBe(true);
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
    });
    expect(output()).toContain('Purpose: ' + manifest.description);
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(module.path, asset), 'utf8');
      expect(log.mock.calls.some(([line]) => line === content)).toBe(true);
    }
    expect(read()).toEqual(original);

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [id, sibling.name] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(read()).toEqual(original);

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [id, sibling.name] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    expect(read().modules).toEqual([
      sibling,
      expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows', description: manifest.description }),
    ]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'migration fixture' });

    let sawExistingCheckedState = false;
    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [sibling.name] }, { confirm: false }, { action: 'exit' },
    ], questions => {
      const selection = questions.find(question => question.name === 'selectedModules');
      if (selection) {
        const migrationChoice = selection.choices.find((choice: any) => choice.value === id);
        expect(migrationChoice).toBeDefined();
        expect(migrationChoice.checked).toBe(true);
        sawExistingCheckedState = true;
      }
    });
    expect(sawExistingCheckedState).toBe(true);
    expect(output()).toContain('Cancelled.');
    expect(read().modules.some((record: { name: string }) => record.name === id)).toBe(true);

    log.mockClear();
    await session([
      { action: 'link-workflows' }, { selectedModules: [sibling.name] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'migration fixture' });
    expect(fs.readFileSync(handwritten, 'utf8')).toBe('# Keep this file\n');
  });
});
