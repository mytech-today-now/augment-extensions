import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand } from '../link';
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

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { blue: identity, cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/compliance-evidence';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function complianceEvidenceModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('Compliance Evidence Workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx compliance evidence '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Keep this user file\n');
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

  it('discovers one canonical module and validates metadata, inventories, documentation, links, and synthetic content', () => {
    const module = complianceEvidenceModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'compliance-evidence-workflow',
      displayName: 'Compliance Evidence Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [
      id, manifest.displayName, 'compliance evidence', 'audit evidence', 'evidence provenance',
      'evidence quality', 'evidence gaps', 'regulatory assessment',
    ]) expect(moduleMatchesSearch(module, term)).toBe(true);
    expect(moduleMatchesSearch(module, 'unrelated keyword')).toBe(false);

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

    const markdownFiles = files.filter((file: string) => file.endsWith('.md'));
    const contents = markdownFiles.map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8'));
    for (let index = 0; index < markdownFiles.length; index += 1) {
      for (const match of contents[index].matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const resolved = path.resolve(path.dirname(path.join(modulePath, markdownFiles[index])), destination);
        expect(resolved.startsWith(path.resolve(modulePath) + path.sep)).toBe(true);
        expect(fs.statSync(resolved).isFile()).toBe(true);
      }
      expect(contents[index]).not.toMatch(/[\u2013\u2014]/);
    }

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const requirement of [
      'approved', 'authority', 'applicability', 'scope', 'period', 'design', 'operation',
      'provenance', 'freshness', 'integrity', 'not verified', 'retention', 'disposal',
      'gap', 'exception', 'reassessment', 'auditor', 'handoff', 'does not',
    ]) expect(rules).toContain(requirement);
    expect(rules).toMatch(/this module does not give legal advice/);
    expect(rules).toMatch(/a hash can help detect byte changes/);
    expect(rules).toMatch(/no universal/);

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples).toContain('SYNTHETIC');
    expect(examples).toContain('fabricated');
    expect(examples).toContain('not audit evidence');
    expect(examples).toContain('no approval');
    expect(examples).toContain('Not collected');
    expect(examples).toMatch(/do not paste secrets/i);
    expect(examples).not.toMatch(/https?:\/\/|api[_-]?key:|password:/i);

    const generatedCatalog = generateModulesCatalog();
    expect(generatedCatalog).toContain('- **Module**: `' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generatedCatalog);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(id);
    const rootReadme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    const moduleCatalog = rootReadme.slice(
      rootReadme.indexOf('## Module Catalog'),
      rootReadme.indexOf('## Per-Tool Consumer Notes'),
    );
    expect(moduleCatalog).toContain('(<code>' + id + '</code>)');
  });

  it('searches, displays, and validates through generic CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'audit evidence', 'evidence provenance', 'evidence gaps']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'examples/synthetic-evidence-review.md', { format: 'text' } as any);
    expect(output()).toContain('# Synthetic Evidence Planning Scenario');
    expect(output()).toContain('No source file exists');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('browses every declared asset and safely cancels, links, repeats, and unlinks through the generic GUI', async () => {
    const assets = getGuiModuleAssets(complianceEvidenceModule());
    let selectionCount = 0;
    let workflowChoices: string[] = [];
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'link-workflows' }, { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
      ], questions => {
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) {
          workflowChoices = selectionQuestion.choices.map((choice: any) => choice.value as string);
        }
      });
      expect(workflowChoices).toContain(id);
      expect(workflowChoices.every(value => value.startsWith('workflows/'))).toBe(true);
      expect(read()).toEqual(originalState());
      log.mockClear();

      await session([
        { action: 'search' }, { searchTerm: 'audit evidence' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [id] },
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
          const linked = [false, false, true, true][selectionCount - 1];
          expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
          expect(read().modules.some((entry: { name: string }) => entry.name === id)).toBe(linked);
        }
      });

      expect(selectionCount).toBe(4);
      expect(output()).toContain('ID: ' + id);
      expect(output()).toContain('Purpose: ' + manifest.description);
      expect(output().split('Module operations: 1 succeeded, 0 failed.').length - 1).toBe(2);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        const firstLine = content.split(/\r?\n/).find(line => line.trim());
        expect(firstLine).toBeTruthy();
        expect(output()).toContain((firstLine as string).slice(0, 80));
      }
      expect(read()).toEqual(originalState());
      expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8'))
        .toBe('# Keep this user file\n');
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

  it('links and unlinks with CLI commands while preserving unrelated consumer configuration', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: manifest.version, type: 'workflows' }),
      ]);
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8'))
      .toBe('# Keep this user file\n');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
