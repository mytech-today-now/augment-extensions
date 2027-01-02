import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand, linkModule } from '../link';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkCommand } from '../unlink';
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
const id = 'workflows/user-research';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function userResearchModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('User Research workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = () => ({
    version: 'fixture', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx user research '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this file\n');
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

  it('discovers one valid module with complete lifecycle guidance and catalog entries', () => {
    const module = userResearchModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'user-research',
      displayName: 'User Research Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [
      id, manifest.displayName, 'user research', 'interviews', 'surveys',
      'usability testing', 'participant recruitment', 'research synthesis',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'unrelated imaginary query')).toBe(false);
    expect(moduleMatchesSearch(module, id + '/extra')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, 'rules/missing.md'] }).valid).toBe(false);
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

    const rules = files.filter(file => file.startsWith('rules/'))
      .map(file => fs.readFileSync(path.join(modulePath, file), 'utf8').toLowerCase()).join('\n');
    for (const requirement of [
      'decision owner', 'cost of a wrong conclusion', 'research questions', 'existing evidence',
      'interviews', 'surveys', 'usability tests', 'nonresponse', 'self-selection',
      'population prevalence', 'informed consent', 'recording consent', 'withdraw',
      'accessibility', 'minors', 'sensitive subjects', 'retention', 'deletion',
      'third-party', 'indirectly', 'observation', 'interpretation', 'assumption',
      'confidence', 'limitations', 'causality', 'follow-up owner',
    ]) expect(rules).toContain(requirement);
    expect(rules).toContain('do not promise anonymity');
    expect(rules).toContain('do not automatically estimate population prevalence');
    expect(rules).toContain('does not by itself establish how often');

    const example = fs.readFileSync(path.join(modulePath, 'examples/synthetic-account-recovery-study.md'), 'utf8').toLowerCase();
    for (const requirement of [
      'synthetic only', 'fabricated', 'not user research', 'evidence and limits',
      'recommendation and decision', 'remaining uncertainty', 'follow-up owner',
    ]) expect(example).toContain(requirement);
    expect(example).not.toMatch(/[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/i);
    expect(rules + example).not.toContain(String.fromCharCode(0x2014));

    const generatedCatalog = generateModulesCatalog();
    const catalogEntry = (catalog: string) => {
      const normalized = catalog.replace(/\r\n/g, '\n');
      const start = normalized.indexOf('### User Research Workflow\n');
      if (start < 0) return '';
      const next = normalized.indexOf('\n### ', start + 1);
      return normalized.slice(start, next < 0 ? normalized.length : next);
    };
    const generatedEntry = catalogEntry(generatedCatalog);
    expect(generatedCatalog.split('### User Research Workflow').length - 1).toBe(1);
    expect(generatedEntry).toContain('- **Module**: `' + id + '`');
    expect(catalogEntry(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8'))).toBe(generatedEntry);
    expect(catalogEntry(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8'))).toBe(generatedEntry);
    const rootReadme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    const moduleCatalog = rootReadme.slice(
      rootReadme.indexOf('## Module Catalog'), rootReadme.indexOf('## Per-Tool Consumer Notes'),
    );
    expect(moduleCatalog).toContain('(<code>' + id + '</code>)');
  });

  it('lists, searches, displays, and validates through existing CLI behavior', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'user research', 'participant recruitment', 'usability testing']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'rules/04-conduct-interviews-surveys-and-tests.md', { format: 'text' } as any);
    expect(output()).toContain('# Conduct Interviews, Surveys, and Usability Tests');
    expect(output()).toContain('population');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
  });

  it('browses every declared asset and links or unlinks safely through the GUI', async () => {
    const assets = getGuiModuleAssets(userResearchModule());
    let selectionCount = 0;
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'user research' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) {
          selectionCount += 1;
          const isLinked = read().modules.some((entry: { name: string }) => entry.name === id);
          expect(isLinked).toBe([false, false, true][selectionCount - 1]);
          expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        }
      });

      expect(selectionCount).toBe(3);
      expect(output()).toContain('ID: ' + id);
      expect(output()).toContain('Purpose: ' + manifest.description);
      expect(output()).toContain('Linking module: ' + id);
      expect(output()).toContain('Unlinking module: ' + id);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        expect(output()).toContain(content.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
      }
      expect(read()).toEqual(originalState());
      expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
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

  it('rejects unsafe asset metadata and preserves consumer configuration during CLI link and unlink', async () => {
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    const module = userResearchModule();
    const malformed = {
      ...module,
      metadata: { ...module.metadata, guiAssets: ['../README.md', 'examples/missing.md'] },
    };
    expect(getGuiModuleAssets(malformed)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      await linkCommand(id, {});
      expect(read().modules.filter((entry: { name: string }) => entry.name === id)).toHaveLength(1);
      expect(read().modules[0]).toEqual(sibling);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');

    const malformedConfig = '{"version":"fixture","modules":[\n';
    fs.writeFileSync(configPath, malformedConfig);
    await expect(linkModule(id, {}, project)).rejects.toThrow(/Invalid extensions config|Invalid JSON/);
    expect(fs.readFileSync(configPath, 'utf8')).toBe(malformedConfig);
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
  });
});
