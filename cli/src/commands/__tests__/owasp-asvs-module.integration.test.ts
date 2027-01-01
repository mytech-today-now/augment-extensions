import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { execFileSync } from 'child_process';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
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
const id = 'domain-rules/owasp-asvs';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };
const chapterNames = [
  'Encoding and Sanitization',
  'Validation and Business Logic',
  'Web Frontend Security',
  'API and Web Service',
  'File Handling',
  'Authentication',
  'Session Management',
  'Authorization',
  'Self-contained Tokens',
  'OAuth and OIDC',
  'Cryptography',
  'Secure Communication',
  'Configuration',
  'Data Protection',
  'Secure Coding and Architecture',
  'Security Logging and Error Handling',
  'WebRTC',
];

function asvsModule() {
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

function pinnedRelease(source: string): string | null {
  return source.match(/^Stable release checked: OWASP ASVS v(\d+\.\d+\.\d+)$/m)?.[1] ?? null;
}

describe('OWASP ASVS domain-rules module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx ASVS review '));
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

  it('discovers one canonical module with synchronized metadata, source pins, assets, and accurate content', () => {
    const module = asvsModule();
    const modules = discoverModules();
    const files = manifest.files as string[];
    const assets = manifest.guiAssets as string[];
    const source = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
    const rule = fs.readFileSync(path.join(modulePath, 'rules/04-navigate-asvs-v5-control-areas.md'), 'utf8');

    expect(modules.filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(filterModulesForGui(modules).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(modules.filter(candidate => candidate.metadata.name === manifest.name)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'owasp-asvs', displayName: 'OWASP ASVS Review Guidance', version: '1.0.0', type: 'domain-rules',
      augment: { category: 'domain-rules', priority: 'high', characterCount: manifest.augment.characterCount },
    });
    expect(metadata).toMatchObject({
      name: manifest.name, displayName: manifest.displayName, version: manifest.version, type: manifest.type,
      tags: manifest.tags, dependencies: manifest.dependencies, compatibility: manifest.compatibility,
      guiAssets: manifest.guiAssets, characterCount: manifest.augment.characterCount,
      augment: manifest.augment,
    });
    expect(new Set(files).size).toBe(files.length);
    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(files.filter((file: string) => file.startsWith('examples/')).sort());
    expect(metadata.files.documentation.slice().sort()).toEqual(['CHANGELOG.md', 'README.md', 'sources.md']);
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(getGuiModuleAssets(module)).toEqual(assets.slice().sort());
    expect(assets).not.toContain('module.json');
    expect(assets).not.toContain('metadata.json');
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
    expect(manifest.tags).toEqual(expect.arrayContaining(['ASVS', 'application security verification', 'security review']));
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(metadata.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(metadata.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    expect(pinnedRelease(source)).toBe('5.0.0');
    expect(source).toContain('Check date: 2026-12-31');
    expect(source).toContain('https://asvs.owasp.org/downloads/');
    expect(source).toContain('https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release');
    expect(source).toContain('ASVS v5.0.0 English flat release data');
    for (const chapterName of chapterNames) expect(rule).toContain(`| ${chapterName} |`);
    expect(rule.match(/^\| V\d+ \|/gm)).toHaveLength(17);
    expect(rule).toContain('ASVS v5.0.0');

    const rules = files.filter((file: string) => file.startsWith('rules/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n').toLowerCase();
    for (const topic of [
      'trust boundaries', 'data sensitivity', 'deployment context', 'verification level', 'applicability',
      'needs evidence', 'not applicable', 'not reviewed', 'dynamic testing', 'penetration testing',
      'production verification', 'formal assessment', 'security impact', 'severity', 'uncertainty',
    ]) expect(rules).toContain(topic);
    expect(rules).not.toMatch(/\bV\d+\.\d+\.\d+\b/);

    const examples = files.filter((file: string) => file.startsWith('examples/'))
      .map((file: string) => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples.toLowerCase()).toContain('synthetic');
    expect(examples).toContain('Verified');
    expect(examples).toContain('Finding');
    expect(examples).toContain('Needs evidence');
    expect(examples).toContain('Not applicable');
    expect(examples).toContain('Not reviewed');
    expect(examples).not.toMatch(/sk_live|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]+PRIVATE KEY-----/);

    expect(moduleMatchesSearch(module, '')).toBe(true);
    expect(modules.filter(candidate => moduleMatchesSearch(candidate, id)).map(candidate => candidate.fullName)).toEqual([id]);
    for (const query of ['ASVS', 'application security verification', 'security review']) {
      const matches = modules.filter(candidate => moduleMatchesSearch(candidate, query));
      expect(matches.filter(candidate => candidate.fullName === id)).toHaveLength(1);
    }

    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('rejects unsafe assets, missing files, malformed manifests, and unpinned source versions', () => {
    const unsafe = JSON.parse(JSON.stringify(manifest));
    unsafe.guiAssets.push('../README.md');
    expect(validateModuleMetadata(unsafe).valid).toBe(false);
    expect(validateModuleMetadata(unsafe).errors.join('\n')).toContain('must stay within the module');

    const undeclared = JSON.parse(JSON.stringify(manifest));
    undeclared.guiAssets.push('unlisted.md');
    expect(validateModuleMetadata(undeclared).valid).toBe(false);
    expect(validateModuleMetadata(undeclared).errors.join('\n')).toContain('must be declared in files');

    const duplicate = JSON.parse(JSON.stringify(manifest));
    duplicate.files.push('README.md');
    expect(validateModuleMetadata(duplicate).valid).toBe(false);
    expect(validateModuleMetadata(duplicate).errors.join('\n')).toContain('files must not contain duplicates');

    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx invalid ASVS module '));
    try {
      copyTree(modulePath, fixture);
      fs.rmSync(path.join(fixture, 'sources.md'));
      expect(validateModuleStructure(fixture).valid).toBe(false);
      expect(validateModuleStructure(fixture).errors.join('\n')).toContain('sources.md');

      fs.writeFileSync(path.join(fixture, 'module.json'), '{ invalid json');
      expect(validateModuleStructure(fixture).errors.join('\n')).toContain('Invalid JSON in module.json');

      const source = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
      const malformedSource = source.replace('Stable release checked: OWASP ASVS v5.0.0', 'Stable release checked: OWASP ASVS v5.x.0');
      expect(pinnedRelease(malformedSource)).toBeNull();
      expect(pinnedRelease(source.replace(/^Stable release checked:.*\r?\n/m, ''))).toBeNull();
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }

    const module = asvsModule();
    const forged = {
      ...module,
      metadata: { ...module.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] },
    };
    expect(getGuiModuleAssets(forged as any)).toEqual(manifest.guiAssets.slice().sort());
  });

  it('lists, searches, shows, and validates the canonical module through the CLI', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => execFileSync(process.execPath, [cli, ...args], { cwd: repository, encoding: 'utf8' });
    const listed = JSON.parse(run('list', '--json'));
    expect(listed.filter((module: any) => module.name === id)).toHaveLength(1);

    for (const query of [id, 'ASVS', 'application security verification']) {
      const search = run('search', query);
      expect(search).toContain(`Module: ${id}`);
      expect(search.split(`Module: ${id}`).length - 1).toBe(1);
    }

    expect(JSON.parse(run('show', id, '--json')))
      .toMatchObject({ name: id, version: '1.0.0', type: 'domain-rules' });
    expect(run('show', id, 'README.md')).toContain('# OWASP ASVS Review Guidance');
    expect(run('show', id, 'rules/03-map-evidence-and-record-results.md')).toContain('Not applicable');
    expect(run('show', id, 'examples/evidence-matrix.md')).toContain('Needs evidence');

    const validation = run('validate', id);
    expect(validation).toContain('Character count matches declaration');
    expect(validation).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('browses only static GUI assets and preserves consumer state through cancellation, link, and unlink', async () => {
    const assets = getGuiModuleAssets(asvsModule());
    try {
      await session([
        { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: true }, { selectedModules: [id] }, { confirm: false },
        { action: 'exit' },
      ], questions => {
        const selection = questions.find(question => question.name === 'selectedModules');
        if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
      });
      expect(read()).toEqual(originalState());
      expect(output()).toContain('Cancelled.');

      log.mockClear();
      await session([
        { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: true }, { selectedModules: [id] }, { confirm: true },
        { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: true }, { selectedModules: [id] },
        { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: true }, { selectedModules: [] }, { confirm: true },
        { action: 'search' }, { searchTerm: 'ASVS' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
        ...assets.map(asset => ({ asset })), { asset: 'back' }, { action: 'exit' },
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
      const rendered = output().replace(/\s+/g, ' ');
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
        const snippet = content.trim().replace(/\s+/g, ' ').slice(0, 80);
        expect(rendered).toContain(snippet);
      }
      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      expect(output()).toContain('Module operations: 1 succeeded, 0 failed.');
    } finally {
      process.chdir(repository);
    }
  });
});
