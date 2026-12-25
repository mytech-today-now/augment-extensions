import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  getModulesDir,
  listModuleFiles,
  loadModule,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module
} from '../../utils/module-system';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  const bold = Object.assign(identity, { cyan: identity });
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold,
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/jenkins';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/typescript', version: '2.1.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

function selectedModule(): Module {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

describe('Jenkins coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const readConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx jenkins standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { keep: true }, custom: { preserve: true },
    }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async questions => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected extra GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with matching manifests, exact inventory, and recursive count', () => {
    const module = selectedModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();
    const actualFiles = listModuleFiles(modulePath).map(file => file.relativePath.replace(/\\/g, '/')).sort();
    const actualCount = calculateModuleCharacterCount(modulePath);

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(filterModulesForGui(discoverModules())).toHaveLength(discoverModules().length);
    expect(module.metadata).toMatchObject({
      name: 'jenkins-standards',
      displayName: 'Jenkins Pipeline Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      augment: { category: 'coding-standards', priority: 'high', autoLoad: false },
    });
    expect(manifest.language).toBeUndefined();
    expect(manifest.framework).toBeUndefined();
    expect(manifest.augment.framework).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.compatibility.documentationChecked).toBe('2026-12-24');
    expect(manifest.compatibility.consumerBaselinePolicy).toContain('no universal Jenkins LTS');
    expect(metadata.tags).toEqual(manifest.tags);
    expect(metadata.compatibility).toEqual(expect.objectContaining(manifest.compatibility));
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.version).toBe(manifest.version);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(actualFiles).toEqual(expectedFiles);
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect(new Set([
      ...metadata.files.rules.map((file: string) => `rules/${file}`),
      ...metadata.files.examples.map((file: string) => `examples/${file}`),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ]).size).toBe(expectedFiles.length);
    expect(new Set([
      ...metadata.files.rules.map((file: string) => `rules/${file}`),
      ...metadata.files.examples.map((file: string) => `examples/${file}`),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ])).toEqual(new Set(expectedFiles));
    expect(manifest.augment.characterCount).toBe(actualCount);
    expect(metadata.characterCount).toBe(actualCount);
    expect(extractCharacterCountFromReadme(modulePath)).toBe(actualCount);
    expect(actualCount).toBeLessThan(50000);

    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
      validateProjectAgnostic(modulePath),
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }

    for (const file of manifest.files as string[]) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toContain(String.fromCharCode(0x2014));
      for (const [, destination] of content.matchAll(/\]\(([^)]+)\)/g)) {
        if (/^(?:https?:|mailto:|#)/i.test(destination)) continue;
        const target = destination.split('#')[0];
        expect(target).not.toMatch(/^[A-Za-z]:|^[/\\]/);
        expect(fs.existsSync(path.resolve(path.dirname(path.join(modulePath, file)), target))).toBe(true);
      }
    }
  });

  it('lists, searches, shows, and validates Jenkins without capturing Groovy projects', async () => {
    const discovered = discoverModules();
    const module = selectedModule();
    for (const term of [id, 'Jenkins', 'Jenkins Pipeline', 'Jenkinsfile', 'JENKINSFILE', 'jenkins-file', 'Jenkins-File', 'jenkins-pipeline', 'JENKINS-PIPELINE', 'jenkins-ci-cd', 'ci-cd']) {
      const matches = discovered.filter(candidate => moduleMatchesSearch(candidate, term));
      expect(matches.map(candidate => candidate.fullName)).toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`)).toHaveLength(2);
      log.mockClear();
    }
    expect(discovered.filter(candidate => moduleMatchesSearch(candidate, 'Pipeline')).filter(candidate => candidate.fullName === id))
      .toHaveLength(1);
    expect(discovered.filter(candidate => moduleMatchesSearch(candidate, 'Groovy'))).toEqual([]);
    expect(discovered.filter(candidate => candidate.metadata.name === manifest.name)).toHaveLength(1);
    expect(moduleMatchesSearch(module, 'Jenkins')).toBe(true);

    await listCommand({ json: true });
    const listed = JSON.parse(String(log.mock.calls[log.mock.calls.length - 1]?.[0])) as Array<{ name: string; type: string }>;
    expect(listed.filter(entry => entry.name === id)).toHaveLength(1);
    expect(listed).toContainEqual(expect.objectContaining({ name: id, type: 'coding-standards' }));
    log.mockClear();

    await showCommand(id, { json: true });
    expect(JSON.parse(String(log.mock.calls[log.mock.calls.length - 1]?.[0]))).toMatchObject({
      name: id, type: 'coding-standards', description: manifest.description,
    });
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    await showModuleCommand(id, 'rules/04-credentials-and-trust-boundaries.md', { format: 'text', noCache: true });
    await showModuleCommand(id, 'sources.md', { format: 'text', noCache: true });
    await showModuleCommand(id, 'examples/Jenkinsfile', { format: 'text', noCache: true });
    expect(output()).toContain('# Jenkins Pipeline Coding Standards');
    expect(output()).toContain('# Credentials and Trust Boundaries');
    expect(output()).toContain('# Jenkins Documentation Sources');
    expect(output()).toContain('pipeline {');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('browses only declared README, rules, sources, and examples in the generic GUI', async () => {
    const module = selectedModule();
    const assets = getGuiModuleAssets(module);
    const expectedAssets = manifest.files.filter((file: string) => file === 'README.md' ||
      /^(rules|examples)\//.test(file) || manifest.guiAssets.includes(file)).sort();
    expect(assets).toEqual(expectedAssets);
    expect(manifest.guiAssets).toEqual(['sources.md']);

    const questions: any[] = [];
    await session([
      { action: 'search' }, { searchTerm: 'Jenkinsfile' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/04-credentials-and-trust-boundaries.md' },
      { asset: 'sources.md' },
      { asset: 'examples/Jenkinsfile' },
      { asset: 'back' }, { action: 'exit' },
    ], prompts => questions.push(...prompts));

    expect(output()).toContain(`ID: ${id}`);
    expect(output()).toContain('Manifest name: jenkins-standards');
    expect(output()).toContain('Usage: augx show coding-standards/jenkins README.md');
    expect(output()).toContain('# Jenkins Pipeline Coding Standards');
    expect(output()).toContain('# Credentials and Trust Boundaries');
    expect(output()).toContain('# Jenkins Documentation Sources');
    expect(output()).toContain('pipeline {');
    const assetChoices = questions.flat().find(question => question.name === 'asset')?.choices.map((choice: any) => choice.value);
    expect(assetChoices).toEqual([...assets, 'manage', 'back']);
  });

  it('links repeatedly and unlinks through the GUI while preserving sibling state', async () => {
    const before = readConfig();
    await session([
      { action: 'search' }, { searchTerm: 'Jenkins' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    const linked = readConfig();
    expect(linked.modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(linked.modules.find((record: any) => record.name === sibling.name)).toEqual(sibling);
    expect(linked.settings).toEqual(before.settings);
    expect(linked.custom).toEqual(before.custom);

    await session([
      { action: 'search' }, { searchTerm: 'jenkins-pipeline' }, { linkNow: true },
      { selectedModules: [id] }, { action: 'exit' },
    ]);
    expect(readConfig().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(readConfig().modules.find((record: any) => record.name === sibling.name)).toEqual(sibling);

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(readConfig().modules).toContainEqual(expect.objectContaining({ name: id }));

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(readConfig()).toEqual(before);

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(readConfig().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(readConfig()).toEqual(before);
  });

  it('detects unsafe, missing, and undeclared assets without leaving fixture links', () => {
    const initialConfig = readConfig();
    expect(validateModuleMetadata({ ...manifest, name: '' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, '../outside.txt'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../outside.txt'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/undeclared.txt'] }).errors.join('\n'))
      .toContain('must be declared in files');

    const missingFixture = path.join(project, 'jenkins-missing-asset-fixture');
    fs.cpSync(modulePath, missingFixture, { recursive: true });
    try {
      fs.rmSync(path.join(missingFixture, 'examples/Jenkinsfile'));
      const missing = validateModuleStructure(missingFixture);
      expect(missing.valid).toBe(false);
      expect(missing.errors.join('\n')).toContain('examples/Jenkinsfile');
    } finally {
      fs.rmSync(missingFixture, { recursive: true, force: true });
    }

    const undeclaredFixture = path.join(project, 'jenkins-undeclared-asset-fixture');
    fs.cpSync(modulePath, undeclaredFixture, { recursive: true });
    try {
      fs.writeFileSync(path.join(undeclaredFixture, 'examples/undeclared.md'), 'not listed in module.json');
      expect(filesUnder(undeclaredFixture).sort()).not.toEqual(manifest.files.slice().sort());
      expect(getGuiModuleAssets({ ...selectedModule(), path: undeclaredFixture })).not.toContain('examples/undeclared.md');
    } finally {
      fs.rmSync(undeclaredFixture, { recursive: true, force: true });
    }

    const malformedModuleRoot = fs.mkdtempSync(path.join(getModulesDir(), 'jenkins-incomplete-'));
    const malformedModulePath = path.join(malformedModuleRoot, 'coding-standards', 'incomplete-jenkins');
    fs.mkdirSync(malformedModulePath, { recursive: true });
    const malformedManifest = { ...manifest, displayName: '' };
    fs.writeFileSync(path.join(malformedModulePath, 'module.json'), JSON.stringify(malformedManifest));
    const emptyPath = path.join(malformedModuleRoot, 'coding-standards', 'missing-manifest');
    fs.mkdirSync(emptyPath, { recursive: true });
    try {
      expect(loadModule(malformedModulePath)).not.toBeNull();
      expect(discoverModules().some(candidate => candidate.fullName.endsWith('/missing-manifest'))).toBe(false);
      expect(filterModulesForGui(discoverModules()).some(candidate => candidate.fullName.endsWith('/incomplete-jenkins'))).toBe(false);
      const malformedTags = { ...selectedModule(), metadata: { ...selectedModule().metadata, tags: 'not-an-array' } as any };
      expect(filterModulesForGui([malformedTags])).toEqual([]);
    } finally {
      fs.rmSync(malformedModuleRoot, { recursive: true, force: true });
    }
    expect(readConfig()).toEqual(initialConfig);
  });

  it('keeps the generated and curated catalogs aligned with neighboring modules', () => {
    const generated = generateModulesCatalog();
    const curated = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const cli = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8');
    for (const catalog of [generated, curated, cli]) {
      expect(catalog).toContain('`' + id + '`');
      expect(catalog).toContain('Jenkins Pipeline Coding Standards');
    }
    expect(discoverModules().some(candidate => candidate.fullName === 'coding-standards/go')).toBe(true);
    expect(discoverModules().some(candidate => candidate.fullName === 'coding-standards/groovy')).toBe(false);
  });
});
