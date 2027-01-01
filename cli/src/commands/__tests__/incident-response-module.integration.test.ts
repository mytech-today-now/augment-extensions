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
import { refreshContextForHost } from '../../lib/context-refresh';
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

const childProcess = require('child_process') as typeof import('child_process');

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/incident-response';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function incidentResponseModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Security Incident Response workflow module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx incident response '));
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

  it('discovers one canonical module with valid metadata, complete inventory, static assets, and guidance', () => {
    const module = incidentResponseModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'incident-response', displayName: 'Security Incident Response Workflow', version: '1.1.0',
      type: 'workflows', augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });
    for (const term of [
      id, 'cybersecurity incident', 'phishing response', 'AI agent compromise',
      'prompt injection incident', 'post-incident learning',
    ]) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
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
    }

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const requirement of [
      'phishing', 'ransomware', 'malware', 'account takeover', 'prompt injection',
      'confirmed facts', 'working hypotheses', 'unknowns', 'do not blindly retry',
      'downstream copies', 'preserve original records', 'redacted', 'data integrity',
      'residual impact', 'notification deadlines', 'legal obligations', 'blameless',
      'follow-up actions', 'means to verify completion',
    ]) expect(rules).toContain(requirement.toLowerCase());
    expect(rules).toContain('does not monitor or detect incidents');
    expect(rules).toContain('disable systems or agents');
    expect(rules).toContain('revoke access');
    expect(rules).toContain('execute commands');
    expect(rules).toContain('restore services');
    expect(rules).toContain('do not invent a severity score');

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples).toContain('FABRICATED EXAMPLE ONLY');
    expect(examples).toContain('synthetic');
    expect(examples).not.toMatch(/https?:\/\/|api[_-]?key:|password:/i);
    for (const file of files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toMatch(/[\u2013\u2014]/);
    }

    const generatedCatalog = generateModulesCatalog();
    const maintainedCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8')
      .replace(/\r\n/g, '\n');
    for (const catalog of [generatedCatalog, maintainedCatalog]) {
      const heading = '### Security Incident Response Workflow';
      const headingIndex = catalog.indexOf(heading);
      expect(headingIndex).toBeGreaterThanOrEqual(0);
      expect(catalog.indexOf(heading, headingIndex + heading.length)).toBe(-1);
      const nextHeading = catalog.indexOf('\n### ', headingIndex + heading.length);
      const section = catalog.slice(headingIndex, nextHeading < 0 ? undefined : nextHeading);
      expect(section).toContain(id);
      expect(section).toContain('- **Version**: 1.1.0');
    }
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('lists, searches, displays, and validates the workflow through CLI commands', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    for (const query of [id, 'phishing response', 'AI agent compromise', 'post-incident learning']) {
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`).length - 1).toBe(1);
      log.mockClear();
    }

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.1.0', type: 'workflows' });
    log.mockClear();

    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Security Incident Response Workflow');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed inventories and ignores missing, undeclared, and unsafe GUI paths', () => {
    const module = incidentResponseModule();
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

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
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const omittedAsset = 'examples/incident-intake-template.md';
    const undeclared = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.filter((file: string) => file !== omittedAsset),
        guiAssets: [...manifest.guiAssets],
      },
    } as typeof module;
    expect(getGuiModuleAssets(undeclared)).not.toContain(omittedAsset);

    const copiedModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx incident missing file '));
    try {
      fs.cpSync(modulePath, copiedModule, { recursive: true });
      fs.rmSync(path.join(copiedModule, 'rules/01-recognize-and-open.md'));
      const validation = validateModuleStructure(copiedModule);
      expect(validation.valid).toBe(false);
      expect(validation.errors.some(error => error.includes('rules/01-recognize-and-open.md'))).toBe(true);
    } finally {
      fs.rmSync(copiedModule, { recursive: true, force: true });
    }
  });

  it('cancels a proposed GUI link without changing project state', async () => {
    const before = read();
    await session([
      { action: 'link-workflows' }, { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ], questions => {
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
    });
    expect(read()).toEqual(before);
  });

  it('searches and reads every static GUI asset, links and unlinks, and preserves sibling configuration', async () => {
    const assets = getGuiModuleAssets(incidentResponseModule());
    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'phishing response' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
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
        const selectionQuestion = questions.find(question => question.name === 'selectedModules');
        if (selectionQuestion) expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      });

      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain('Linked version: (not linked)');
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      expect(output()).toContain(`Linking module: ${id}`);
      expect(output()).toContain(`Unlinking module: ${id}`);
      for (const asset of assets) {
        const assetText = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        expect(output()).toContain(assetText.split(/\r?\n/).find(line => line.trim())?.slice(0, 80));
      }
      expect(read()).toEqual(originalState());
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

  it('links and unlinks through the CLI without changing unrelated project state', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      await linkCommand(id, {});
      expect(read().modules.filter((entry: any) => entry.name === id)).toHaveLength(1);
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: manifest.version, type: 'workflows' }),
      ]);
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read()).toEqual(originalState());
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('does not displace F# guidance for a generic source input review', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand('coding-standards/fsharp', {});
      await linkCommand(id, {});
    } finally {
      process.chdir(originalDirectory);
    }

    const result = refreshContextForHost('codex', {
      session_id: 'incident-response-generic-fsharp-review',
      cwd: project,
      hook_event_name: 'UserPromptSubmit',
      prompt: 'Review scripts/maintenance.fsx input handling.',
    }, { stateDirectory: path.join(project, '.context-refresh-state'), maxChars: 250000 });
    expect(result.modules.some(module => module.id === 'coding-standards/fsharp')).toBe(true);
    expect(result.modules.some(module => module.id === id)).toBe(false);
  });
});
