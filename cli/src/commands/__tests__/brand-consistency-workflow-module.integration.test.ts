import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveContainedPath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const childProcess = require('child_process') as typeof import('child_process');

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/brand-consistency';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };
const unavailable = { name: 'external/unavailable', version: '9.0.0', custom: { keep: true } };

function brandConsistencyModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('Brand Consistency workflow module integration', () => {
  let project: string;
  let configPath: string;
  let authoredPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = () => ({
    version: 'fixture', modules: [sibling, unavailable], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx brand consistency '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    authoredPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(authoredPath, '# Keep this file\n');
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.chdir(repository);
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

  it('discovers one workflow and validates its metadata, inventory, rules, examples, and search terms', () => {
    const module = brandConsistencyModule();
    const modules = discoverModules();
    const discovered = modules.filter(candidate => candidate.fullName === id);
    const sameName = modules.filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(filterModulesForGui(modules).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'brand-consistency',
      displayName: 'Brand Consistency Workflow',
      version: '1.0.0',
      type: 'workflows',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    const specificTerms = [
      id, 'brand consistency workflow', 'brand guideline review',
      'brand voice workflow', 'visual identity review', 'AI-assisted brand review',
    ];
    for (const term of specificTerms) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'unrelated deployment term')).toBe(false);
    const specificMatches = modules.filter(candidate => moduleMatchesSearch(candidate, 'brand consistency workflow'));
    expect(specificMatches.map(candidate => candidate.fullName)).toEqual([id]);
    expect(modules.some(candidate => candidate.fullName === 'workflows/design-system')).toBe(true);
    expect(modules.some(candidate => candidate.fullName === 'domain-rules/seo-sales-marketing')).toBe(true);
    expect(moduleMatchesSearch(modules.find(candidate => candidate.fullName === 'workflows/design-system')!, 'brand consistency workflow')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(files).size).toBe(files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => files.includes(asset))).toBe(true);
    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    for (const file of files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file.replace(/\\/g, '/')), destination);
        const contained = resolveContainedPath(modulePath, relative);
        expect(contained).toBeTruthy();
        expect(fs.statSync(contained as string).isFile()).toBe(true);
      }
      expect(content).not.toMatch(/[\u2013\u2014]/);
    }

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const required of [
      'authoritative', 'decision owner', 'voice and tone', 'visual identity', 'ai-assisted', 'human-created',
      'accessibility', 'inclusive', 'localization', 'legal', 'responsive', 'platform', 'evidence',
      'exceptions', 'approval', 'maintenance', 'static guidance', 'does not inspect', 'does not enforce',
    ]) expect(rules).toContain(required);

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const required of ['fictional', 'placeholder', 'pending', 'approved', 'ai', 'owner', 'not assessed']) {
      expect(examples).toContain(required);
    }
    expect(examples).not.toMatch(/api[_-]?key:|password:/i);

    expect(generateModulesCatalog()).toContain('- **Module**: `' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain('<code>' + id + '</code>');
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'docs', 'marketing', 'names.txt'), 'utf8')).toContain('brand-consistency');
  });

  it('lists, searches, displays, and validates the module through CLI command handlers', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'brand consistency workflow', 'brand guideline review', 'visual identity review']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'rules/01-authority-and-context.md', { format: 'text' } as any);
    expect(output()).toContain('# Authority and Context');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects invalid manifests and keeps unsafe or unavailable GUI assets out of browsing', () => {
    const module = brandConsistencyModule();
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    const missingRequiredField = { ...manifest };
    delete missingRequiredField.displayName;
    expect(validateModuleMetadata(missingRequiredField).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({
      ...manifest,
      files: manifest.files.filter((file: string) => file !== 'rules/00-index.md'),
      guiAssets: ['rules/00-index.md'],
    }).valid).toBe(false);

    const malformed = {
      ...module,
      metadata: { ...module.metadata, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...module.metadata,
        files: [...manifest.files, '../README.md', 'examples/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'not-listed.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
  });

  it('searches and browses assets in the generic GUI, then links and unlinks without changing user state', async () => {
    const assets = getGuiModuleAssets(brandConsistencyModule());
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'brand consistency workflow' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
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
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });

      expect(output()).toContain('ID: ' + id);
      expect(output()).toContain('Linking module: ' + id);
      expect(output()).toContain('Unlinking module: ' + id);
      expect(output()).toContain('Skipping 1 unavailable linked module');
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').replace(/\s+/g, ' ').trim();
        expect(output().replace(/\s+/g, ' ')).toContain(content.slice(0, 80));
      }
      expect(read()).toEqual(originalState());
      expect(fs.readFileSync(authoredPath, 'utf8')).toBe('# Keep this file\n');
      expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });
});
