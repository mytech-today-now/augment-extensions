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
import { validateModuleDocumentation } from '../../utils/documentation-validator';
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
const id = 'workflows/network-security';
const neighborId = 'workflows/security-review';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function networkSecurityModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string, parent = ''): string[] {
  return fs.readdirSync(path.join(root, parent), { withFileTypes: true }).flatMap(entry => {
    const relative = path.posix.join(parent.replace(/\\/g, '/'), entry.name);
    return entry.isDirectory() ? filesUnder(root, relative) : [relative];
  });
}

function catalogModuleSection(catalog: string, moduleId: string): string | null {
  const marker = `- **Module**: \`${moduleId}\``;
  const markerIndex = catalog.indexOf(marker);
  if (markerIndex < 0) return null;
  const sectionStart = catalog.lastIndexOf('\n### ', markerIndex) + 1;
  const nextSection = catalog.indexOf('\n### ', markerIndex);
  return catalog.slice(sectionStart, nextSection < 0 ? undefined : nextSection);
}

describe('Network Security workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = {
    version: 'legacy', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  };
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx network security '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState));
    fs.mkdirSync(path.join(project, '.augment', 'rules'));
    fs.writeFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), '# Preserve this file\n');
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

  it('discovers one project-agnostic module with accurate inventory, sources, links, and count', () => {
    const module = networkSecurityModule();
    const neighbor = discoverModules().find(candidate => candidate.fullName === neighborId);
    expect(neighbor).toBeDefined();

    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === neighborId)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'network-security', displayName: 'Network Security Workflow', version: '1.0.0',
      type: 'workflows', author: 'Augment Extensions', license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount }, dependencies: [],
    });

    for (const term of [id, 'network security', 'network-security', 'segmentation', 'firewall']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
    }
    expect(moduleMatchesSearch(module, 'unrelated imaginary network query')).toBe(false);
    expect(moduleMatchesSearch(neighbor!, 'security review')).toBe(true);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    const files = manifest.files as string[];
    const actualFiles = filesUnder(modulePath).sort();
    expect(files.slice().sort()).toEqual(actualFiles);
    expect(new Set(files).size).toBe(files.length);
    expect(new Set(manifest.guiAssets).size).toBe(manifest.guiAssets.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => files.includes(asset))).toBe(true);
    expect(actualFiles.filter(file => file.endsWith('.md')).sort()).toEqual(manifest.guiAssets.slice().sort());

    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));

    const markdown = files.filter((file: string) => file.endsWith('.md'));
    const contents = markdown.map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8'));
    expect(contents.join('\n')).not.toMatch(/[\u2013\u2014]/);
    for (const file of markdown) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0].split('?')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const resolved = path.resolve(path.dirname(path.join(modulePath, file)), destination);
        const relative = path.relative(repository, resolved);
        expect(relative === '' || (!relative.startsWith('..' + path.sep) && !path.isAbsolute(relative))).toBe(true);
        expect(fs.statSync(resolved).isFile()).toBe(true);
      }
    }

    const guidance = contents.join('\n').toLowerCase();
    for (const phrase of [
      'accountable owner', 'authorized evidence', 'trust boundary', 'east-west', 'blast radius',
      'rule order', 'shadowing', 'service identity', 'authentication', 'authorization', 'certificate',
      'expected allowed and denied behavior', 'rollback', 'residual uncertainty', 'drift',
      'does not configure', 'does not prove',
    ]) expect(guidance).toContain(phrase);

    const example = fs.readFileSync(path.join(modulePath, 'examples/synthetic-segmentation-review.md'), 'utf8');
    expect(example.toLowerCase()).toContain('illustrative scenario only');
    expect(example.toLowerCase()).toContain('fictional');
    expect(example.toLowerCase()).toContain('test-net');
    expect(example.toLowerCase()).toContain('not deployed configuration');
    expect(example).not.toMatch(/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/);

    const sources = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
    expect(sources).toContain('SP 800-207');
    expect(sources).toContain('SP 800-41 Rev. 1');
    expect(sources).toContain('RFC 9325');
    const generatedCatalog = generateModulesCatalog();
    const checkedInCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    expect(catalogModuleSection(generatedCatalog, id)).not.toBeNull();
    expect(catalogModuleSection(checkedInCatalog, id)).toBe(catalogModuleSection(generatedCatalog, id));
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain('`' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('lists, searches, displays, and validates from the canonical CLI paths', async () => {
    await listCommand({});
    expect(output().split(id).length - 1).toBe(1);
    log.mockClear();

    for (const query of [id, 'network security', 'network-security', 'segmentation', 'firewall']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('security review', {});
    expect(output()).toContain('Module: ' + neighborId);
    expect(output().split('Module: ' + neighborId).length - 1).toBe(1);
    log.mockClear();
    await searchCommand('unrelated imaginary network query', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    for (const asset of manifest.guiAssets as string[]) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
      expect(output()).toContain(content.slice(0, 60));
      log.mockClear();
    }
    await showModuleCommand(neighborId, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('Security Review');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('Validation passed');
  });

  it('rejects malformed metadata and filters unsafe, missing, undeclared, and duplicate assets', () => {
    const module = networkSecurityModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, guiAssets: 'README.md' })).toMatchObject({ valid: false });

    const malformed = {
      ...module,
      metadata: { ...module.metadata, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...module.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md', 'README.md', 'module.json'],
      },
    } as typeof module;
    const safeAssets = getGuiModuleAssets(withInvalidAssets);
    expect(safeAssets).toEqual(manifest.guiAssets.slice().sort());
    expect(safeAssets).not.toContain('module.json');
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const omittedFromInventory = 'examples/synthetic-segmentation-review.md';
    const undeclared = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.filter((file: string) => file !== omittedFromInventory),
        guiAssets: [...manifest.guiAssets, omittedFromInventory],
      },
    } as typeof module;
    expect(getGuiModuleAssets(undeclared)).not.toContain(omittedFromInventory);

    const windowsSeparators = {
      ...module,
      metadata: {
        ...module.metadata,
        files: manifest.files.map((file: string) => file.replace(/\//g, '\\')),
        guiAssets: manifest.guiAssets.map((file: string) => file.replace(/\//g, '\\')),
      },
    } as typeof module;
    expect(getGuiModuleAssets(windowsSeparators)).toEqual(manifest.guiAssets.slice().sort());

    const metadataFixture = path.join(project, 'malformed-metadata-assets');
    fs.mkdirSync(path.join(metadataFixture, 'rules'), { recursive: true });
    for (const asset of ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md']) {
      fs.writeFileSync(path.join(metadataFixture, asset), `# ${asset}\n`);
    }
    const metadataFiles = {
      ...module,
      path: metadataFixture,
      metadata: {
        ...module.metadata,
        files: ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md'],
        guiAssets: ['module.json', 'metadata.json', 'README.md', 'rules/guidance.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(metadataFiles)).toEqual(['README.md', 'rules/guidance.md']);
  });

  it('browses static assets and preserves user files while linking this and a neighboring workflow', async () => {
    const module = networkSecurityModule();
    const neighbor = discoverModules().find(candidate => candidate.fullName === neighborId);
    expect(neighbor).toBeDefined();
    const assets = getGuiModuleAssets(module);
    const handwrittenPath = path.join(project, '.augment', 'rules', 'handwritten.md');
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const moduleChoices: string[][] = [];
    const assetChoices: string[][] = [];
    const linkedStates: string[][] = [];
    try {
      await session([
        { action: 'search' }, { searchTerm: id }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })), { asset: 'back' },
        { action: 'link-workflows' }, { selectedModules: [id, neighborId] }, { confirm: true },
        { action: 'browse-modules' }, { moduleId: neighborId }, { asset: 'README.md' },
        { asset: 'manage' }, { selectedModules: [] }, { confirm: true }, { asset: 'back' },
        { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
        { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) moduleChoices.push(moduleQuestion.choices.map((choice: any) => choice.value));
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) {
          assetChoices.push(assetQuestion.choices.map((choice: any) => choice.value));
          linkedStates.push(read().modules.map((linkedModule: any) => linkedModule.name));
        }
      });

      expect(moduleChoices.some(choices => choices.filter(value => value === id).length === 1)).toBe(true);
      expect(moduleChoices.some(choices => choices.filter(value => value === neighborId).length === 1)).toBe(true);
      expect(assetChoices.some(choices => assets.every(asset => choices.includes(asset)))).toBe(true);
      expect(linkedStates.some(state => state.includes(id) && state.includes(neighborId))).toBe(true);
      expect(linkedStates.some(state => state.includes(id) && !state.includes(neighborId))).toBe(true);
      expect(output()).toContain(`Purpose: ${neighbor!.metadata.description}`);
      const neighborReadme = fs.readFileSync(path.join(neighbor!.path, 'README.md'), 'utf8').trim();
      expect(output()).toContain(neighborReadme.slice(0, 30));
      expect(read()).toEqual(originalState);
      expect(fs.readFileSync(handwrittenPath, 'utf8')).toBe('# Preserve this file\n');
      expect(output()).toContain(manifest.displayName);
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain(`ID: ${neighborId}`);
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
        expect(output()).toContain(content.slice(0, 30));
      }
      expect(read().modules).toEqual([sibling]);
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
