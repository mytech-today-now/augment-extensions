import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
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
const id = 'coding-standards/access-control';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

function accessControlModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

describe('Access Control coding standards module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx access control '));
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

  it('discovers one canonical module with accurate metadata, assets, links, sources, and coverage', () => {
    const module = accessControlModule();
    const sameId = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(sameId).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'access-control-standards', displayName: 'Access Control Coding Standards', version: '1.0.0',
      type: 'coding-standards', augment: { category: 'coding-standards', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });
    for (const validation of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(validation).toMatchObject({ valid: true, errors: [] });
    }

    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(files).size).toBe(files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets.every((asset: string) => files.includes(asset) && asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets).not.toContain('metadata.json');
    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }

    const count = calculateModuleCharacterCount(modulePath);
    expect(count).toBe(48524);
    expect(count).toBeLessThan(50000);
    expect(manifest.augment.characterCount).toBe(count);
    expect(extractCharacterCountFromReadme(modulePath)).toBe(count);

    for (const file of files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/\u2014/);
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const raw = match[1].trim().split(/\s+/)[0];
        const destination = decodeURIComponent(raw.split('#')[0].split('?')[0]);
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file.replace(/\\/g, '/')), destination);
        const target = path.resolve(modulePath, relative);
        const repositoryRelative = path.relative(repository, target);
        expect(repositoryRelative.startsWith('..') || path.isAbsolute(repositoryRelative)).toBe(false);
        expect(fs.statSync(target).isFile()).toBe(true);
      }
    }

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const topic of [
      'authentication', 'authorization', 'deny-by-default', 'rbac', 'abac', 'rebac', 'policy-as-code',
      'least privilege', 'tenant', 'object-level', 'mass assignment', 'confused deputy', 'revocation',
      'privilege escalation', 'background job', 'service identity',
    ]) expect(rules).toContain(topic);
    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    expect(examples).toContain('permit');
    expect(examples).toContain('deny');
    expect(examples).toContain('pseudocode');
    expect(fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8')).toContain('NIST SP 800-162');

    for (const term of [id, 'access-control-standards', 'authorization', 'RBAC']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
    expect(discoverModules().filter(candidate => moduleMatchesSearch(candidate, id)).map(candidate => candidate.fullName))
      .toEqual([id]);
    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(fs.readFileSync(path.join(repository, 'openspec/specs/coding-standards/README.md'), 'utf8'))
      .toContain(`\`${id}\``);
  });

  it('lists, searches, shows, and validates with CLI commands, and rejects unknown requests', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => execFileSync(process.execPath, [cli, ...args], { cwd: repository, encoding: 'utf8' });
    const listed = JSON.parse(run('list', '--json'));
    expect(listed.filter((candidate: any) => candidate.name === id)).toHaveLength(1);
    expect(run('search', 'aCcEsS cOnTrOl')).toContain(`Module: ${id}`);
    expect(JSON.parse(run('show', id, '--json'))).toMatchObject({
      name: id, version: '1.0.0', type: 'coding-standards',
    });
    expect(run('show', id, 'README.md')).toContain('# Access Control Coding Standards');
    expect(run('show', id, 'rules/06-object-and-tenant-authorization.md')).toContain('tenant');
    expect(run('validate', id)).toContain('Character count matches declaration');

    const missing = spawnSync(process.execPath, [cli, 'show', 'coding-standards/not-a-real-module', '--json'], {
      cwd: repository, encoding: 'utf8', windowsHide: true,
    });
    expect(missing.status).not.toBe(0);
    expect(`${missing.stdout}\n${missing.stderr}`).toContain('Module not found');
  });

  it('browses coding standards and every asset, searches case-insensitively, links, and preserves consumer data', async () => {
    const assets = getGuiModuleAssets(accessControlModule());
    const childProcess = require('child_process') as typeof import('child_process');
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSyncSpy = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFile = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'browse-coding-standards' }, { moduleId: id }, { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const action = questions.find(question => question.name === 'action');
        if (action) expect(action.choices.some((choice: any) => choice.value === 'browse-coding-standards')).toBe(true);
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });
      expect(output()).toContain(`ID: ${id}`);
      log.mockClear();

      await session([
        { action: 'search' }, { searchTerm: 'aCcEsS cOnTrOl' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
        { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) for (const asset of assets) {
          expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
        const selection = questions.find(question => question.name === 'selectedModules');
        if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      });

      expect(read()).toEqual(originalState());
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
        expect(output()).toContain(content.slice(0, 80));
      }
      expect(output()).toContain('linked');
      expect(output()).toContain('unlinked');
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSyncSpy).not.toHaveBeenCalled();
      expect(execFile).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSyncSpy.mockRestore();
      execFile.mockRestore();
    }
  });

  it('rejects malformed manifests and keeps unsafe, missing, or undeclared content outside GUI assets', () => {
    expect(validateModuleMetadata({ ...manifest, tags: 'authorization' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/not-declared.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, tags: [] }).valid).toBe(true);

    const optionalMetadata = { ...manifest };
    delete optionalMetadata.tags;
    delete optionalMetadata.files;
    delete optionalMetadata.guiAssets;
    delete optionalMetadata.augment;
    expect(validateModuleMetadata(optionalMetadata)).toMatchObject({ valid: true, errors: [] });

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.writeFileSync(path.join(fixture, 'examples', 'undeclared.md'), '# Not declared in the manifest\n');
    const source = accessControlModule();
    const fixtureModule = { ...source, path: fixture };
    expect(getGuiModuleAssets(fixtureModule)).not.toContain('examples/undeclared.md');
    const unsafeModule = { ...fixtureModule, metadata: { ...source.metadata, guiAssets: ['../outside.md'] } };
    expect(getGuiModuleAssets(unsafeModule)).not.toContain('../outside.md');
    const missingModule = {
      ...fixtureModule,
      metadata: { ...source.metadata, guiAssets: [...manifest.guiAssets, 'examples/missing.md'] },
    };
    expect(getGuiModuleAssets(missingModule)).not.toContain('examples/missing.md');
  });
});
