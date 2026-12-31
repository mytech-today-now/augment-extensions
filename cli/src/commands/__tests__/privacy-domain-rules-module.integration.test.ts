import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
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
import { generateModulesCatalog } from '../../utils/modules-catalog';

const repository = path.resolve(__dirname, '../../../..');
const id = 'domain-rules/data-protection';
const counterpartId = 'coding-standards/data-protection';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function privacyModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

function copyTree(source: string, destination: string): void {
  fs.mkdirSync(destination, { recursive: true });
  for (const entry of fs.readdirSync(source, { withFileTypes: true })) {
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isDirectory()) copyTree(from, to);
    else fs.copyFileSync(from, to);
  }
}

describe('Privacy Engineering domain-rules module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx privacy rules '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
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

  it('discovers one distinct canonical module with synchronized metadata, inventory, sources, and content', () => {
    const module = privacyModule();
    const modules = discoverModules();
    const files = manifest.files as string[];
    const assets = manifest.guiAssets as string[];

    expect(modules.filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(modules.some(candidate => candidate.fullName === counterpartId)).toBe(true);
    expect(modules.filter(candidate => candidate.metadata.name === manifest.name)).toHaveLength(1);
    expect(manifest.name).not.toBe('data-protection-standards');
    expect(new Set(files).size).toBe(files.length);
    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(module.metadata).toMatchObject({
      name: 'privacy-engineering', displayName: 'Privacy Engineering and Data Protection', version: '1.0.0',
      type: 'domain-rules', augment: { category: 'domain-rules', priority: 'high', characterCount: manifest.augment.characterCount },
    });
    expect(metadata).toMatchObject({
      name: manifest.name, displayName: manifest.displayName, version: manifest.version, type: manifest.type,
      tags: manifest.tags, guiAssets: manifest.guiAssets, characterCount: manifest.augment.characterCount,
      augment: manifest.augment,
    });
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(files.filter((file: string) => file.startsWith('examples/')).sort());
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(getGuiModuleAssets(module)).toEqual(assets.slice().sort());
    expect(assets).not.toContain('module.json');
    expect(assets.every((asset: string) => files.includes(asset))).toBe(true);
    expect(assets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    for (const asset of assets) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }

    for (const file of files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/\u2014/);
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file.replace(/\\/g, '/')), destination);
        const absolute = path.resolve(modulePath, relative);
        expect(absolute.startsWith(`${repository}${path.sep}`)).toBe(true);
        expect(fs.statSync(absolute).isFile()).toBe(true);
      }
    }

    expect(metadata.guiAssets).toEqual(manifest.guiAssets);
    expect(new Set(manifest.tags.map((tag: string) => tag.toLowerCase())).size).toBe(manifest.tags.length);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const topic of [
      'privacy by design', 'data inventory', 'purpose limitation', 'minimization', 'personally identifiable information',
      'pii', 'sensitive data', 'regulated data', 'pseudonym', 'anonymization', 'retention', 'backup', 'replica',
      'cross-border', 'subprocessors', 'data-subject requests', 'identity', 'deadline', 'breach readiness',
      'containment', 'evidence', 'recovery', 'contractual', 'engineering practice',
    ]) expect(rules).toContain(topic);

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples.toLowerCase()).toContain('synthetic');
    expect(examples).toContain('SUBJECT-0042');
    expect(examples).toContain('café');
    expect(examples).not.toMatch(/sk_live|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]+PRIVATE KEY-----/);

    expect(moduleMatchesSearch(module, '')).toBe(true);
    expect(modules.filter(candidate => moduleMatchesSearch(candidate, id)).map(candidate => candidate.fullName)).toEqual([id]);
    expect(modules.filter(candidate => moduleMatchesSearch(candidate, 'privacy by design')).map(candidate => candidate.fullName))
      .toEqual([id]);
    const overlapping = modules.filter(candidate => moduleMatchesSearch(candidate, 'data-protection'));
    expect(overlapping.filter(candidate => [id, counterpartId].includes(candidate.fullName)).map(candidate => candidate.fullName).sort())
      .toEqual([counterpartId, id].sort());

    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('rejects unsafe and undeclared GUI assets, missing files, and malformed manifests', () => {
    const unsafe = JSON.parse(JSON.stringify(manifest));
    unsafe.guiAssets.push('../README.md');
    expect(validateModuleMetadata(unsafe).valid).toBe(false);
    expect(validateModuleMetadata(unsafe).errors.join('\n')).toContain('must stay within the module');

    const undeclared = JSON.parse(JSON.stringify(manifest));
    undeclared.guiAssets.push('unlisted.md');
    expect(validateModuleMetadata(undeclared).valid).toBe(false);
    expect(validateModuleMetadata(undeclared).errors.join('\n')).toContain('must be declared in files');

    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx invalid privacy module '));
    try {
      copyTree(modulePath, fixture);
      fs.rmSync(path.join(fixture, 'sources.md'));
      expect(validateModuleStructure(fixture).valid).toBe(false);
      expect(validateModuleStructure(fixture).errors.join('\n')).toContain('sources.md');

      fs.writeFileSync(path.join(fixture, 'module.json'), '{ invalid json');
      expect(validateModuleStructure(fixture).errors.join('\n')).toContain('Invalid JSON in module.json');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('lists, searches, displays, and validates both canonical IDs through the CLI', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => execFileSync(process.execPath, [cli, ...args], { cwd: repository, encoding: 'utf8' });
    const listed = JSON.parse(run('list', '--json'));
    expect(listed.filter((module: any) => module.name === id)).toHaveLength(1);
    expect(listed.some((module: any) => module.name === counterpartId)).toBe(true);

    const search = run('search', id);
    expect(search).toContain(`Module: ${id}`);
    expect(search.split(`Module: ${id}`).length - 1).toBe(1);
    expect(run('search', 'privacy by design')).toContain(`Module: ${id}`);

    expect(JSON.parse(run('show', id, '--json')))
      .toMatchObject({ name: id, version: '1.0.0', type: 'domain-rules' });
    expect(JSON.parse(run('show', counterpartId, '--json')))
      .toMatchObject({ name: counterpartId, type: 'coding-standards' });
    expect(run('show', id, 'README.md')).toContain('# Privacy Engineering and Data Protection');
    expect(run('show', id, 'rules/05-sharing-transfers-and-data-subject-requests.md').toLowerCase()).toContain('data-subject requests');
    expect(run('show', id, 'examples/privacy-change-review.md')).toContain('SUBJECT-0042');

    const validation = run('validate', id);
    expect(validation).toContain('Character count matches declaration');
    expect(validation).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('uses static GUI browsing and safe reversible link flows while preserving consumer state', async () => {
    const assets = getGuiModuleAssets(privacyModule());
    const spawn = jest.spyOn(require('child_process'), 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(require('child_process'), 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFile = jest.spyOn(require('child_process'), 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'privacy by design' }, { linkNow: true }, { selectedModules: [id] }, { confirm: false },
        { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'selectedModules');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });
      expect(read()).toEqual(originalState());
      expect(output()).toContain('Cancelled.');

      log.mockClear();
      await session([
        { action: 'search' }, { searchTerm: 'privacy by design' }, { linkNow: true }, { selectedModules: [id] }, { confirm: true },
        { action: 'search' }, { searchTerm: 'privacy by design' }, { linkNow: true }, { selectedModules: [id] },
        { action: 'search' }, { searchTerm: 'privacy by design' }, { linkNow: true }, { selectedModules: [] }, { confirm: true },
        { action: 'search' }, { searchTerm: 'privacy by design' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
        ...assets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });

      expect(read()).toEqual(originalState());
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
        expect(output()).toContain(content.slice(0, 80));
      }
      expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFile.mockRestore();
    }
  });
});
