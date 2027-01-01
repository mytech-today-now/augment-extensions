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
const id = 'coding-standards/owasp';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const top10Categories: Record<string, { name: string; file: string }> = {
  A01: { name: 'Broken Access Control', file: 'rules/01-access-control.md' },
  A02: { name: 'Security Misconfiguration', file: 'rules/02-secure-configuration.md' },
  A03: { name: 'Software Supply Chain Failures', file: 'rules/03-software-supply-chain.md' },
  A04: { name: 'Cryptographic Failures', file: 'rules/04-cryptography-and-secrets.md' },
  A05: { name: 'Injection', file: 'rules/05-injection-and-output.md' },
  A06: { name: 'Insecure Design', file: 'rules/06-secure-design.md' },
  A07: { name: 'Authentication Failures', file: 'rules/07-authentication-and-sessions.md' },
  A08: { name: 'Software or Data Integrity Failures', file: 'rules/08-integrity.md' },
  A09: { name: 'Security Logging and Alerting Failures', file: 'rules/09-security-logging-and-alerting.md' },
  A10: { name: 'Mishandling of Exceptional Conditions', file: 'rules/10-exceptional-conditions.md' },
};
const fixture = JSON.parse(fs.readFileSync(
  path.join(__dirname, 'fixtures', 'owasp-asvs-5.0.0-identifiers.json'), 'utf8'
));
const sibling = { name: 'coding-standards/java', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

function owaspModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

describe('OWASP secure coding module integration', () => {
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
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx owasp '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalState()));
    fs.writeFileSync(path.join(project, '.augment', 'user-rules.md'), '# Preserve this file\n');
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

  it('validates one canonical module and its complete source-backed Top 10 and ASVS coverage', () => {
    const module = owaspModule();
    const modules = discoverModules();
    const sameId = modules.filter(candidate => candidate.fullName === id);
    const sameManifestName = modules.filter(candidate => candidate.metadata.name === manifest.name);
    const files = manifest.files as string[];
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const source = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');

    expect(sameId).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(modules).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'owasp-security-standards', displayName: 'OWASP Secure Coding Standards', version: '1.0.0',
      type: 'coding-standards', augment: { category: 'coding-standards', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });
    expect(manifest.augment.autoLoad).toBe(false);
    expect(metadata).toMatchObject({
      name: manifest.name, displayName: manifest.displayName, description: manifest.description,
      version: manifest.version, type: manifest.type, tags: manifest.tags,
      compatibility: { documentationChecked: '2026-12-31' },
      characterCount: manifest.augment.characterCount,
    });
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(files).size).toBe(files.length);
    expect(manifest.guiAssets).toEqual(manifest.guiAssets.slice().sort());
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md') && files.includes(asset))).toBe(true);
    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
    }
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const ruleFiles = files.filter((file: string) => /^rules\/\d\d-.*\.md$/.test(file) && file !== 'rules/00-index.md');
    expect(ruleFiles).toHaveLength(10);
    const categories = new Set<string>();
    const citedRequirements = new Set<string>();
    for (const file of ruleFiles) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      const category = content.match(/\*\*OWASP Top 10:\*\* (A\d\d):2025/)?.[1];
      const asvs = content.match(/\*\*ASVS:\*\* ([^\n]+)/)?.[1];
      expect(category).toBeTruthy();
      categories.add(category as string);
      const expectedCategory = top10Categories[category as string];
      if (!expectedCategory) throw new Error(`Unmapped Top 10 category ${category}`);
      expect(file).toBe(expectedCategory.file);
      const mappingRow = source.split('\n').find(line => line.startsWith(`| ${category} ${expectedCategory.name} |`));
      if (!mappingRow) throw new Error(`Missing source mapping row for ${category}`);
      expect(mappingRow).toContain(`(${file})`);
      expect(asvs).toBeTruthy();
      expect(content).toContain('## Secure behavior');
      expect(content).toContain('## Applies when');
      expect(content).toContain('## Unsafe behavior');
      expect(content).toContain('## Verify');
      for (const match of (asvs as string).matchAll(/`(v[^`]+)`/g)) {
        const reference = match[1];
        expect(reference).toMatch(/^v5\.0\.0-\d+\.\d+\.\d+$/);
        const fixtureId = reference.replace(/^v5\.0\.0-/, 'V');
        expect(fixture.requirementIds).toContain(fixtureId);
        expect(mappingRow).toContain(`\`${reference}\``);
        citedRequirements.add(reference);
      }
      expect(Array.from(mappingRow.matchAll(/`(v[^`]+)`/g), match => match[1]))
        .toEqual(Array.from((asvs as string).matchAll(/`(v[^`]+)`/g), match => match[1]));
    }
    expect(Array.from(categories).sort()).toEqual(
      Array.from({ length: 10 }, (_, index) => `A${String(index + 1).padStart(2, '0')}`),
    );
    expect(fixture).toMatchObject({
      version: '5.0.0', release: 'v5.0.0_release', accessed: '2026-12-31',
    });
    expect(new Set(fixture.requirementIds).size).toBe(345);
    expect(source).toContain('https://top10.owasp.org/2025/');
    expect(source).toContain('https://asvs.owasp.org/downloads/');
    expect(source).toContain('https://github.com/OWASP/ASVS/releases/tag/v5.0.0_release');
    expect(source).toContain('2026-12-31');
    expect(citedRequirements.size).toBeGreaterThan(30);
    expect(source).toContain('Neither standard nor this module is a certification');
    expect(source).toMatch(/mapping basis/i);

    for (const file of files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/\u2014/);
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file.replace(/\\/g, '/')), destination);
        const repositoryRelative = path.relative(repository, path.resolve(modulePath, relative)).replace(/\\/g, '/');
        const contained = resolveContainedPath(repository, repositoryRelative);
        expect(contained).toBeTruthy();
        expect(fs.statSync(contained as string).isFile()).toBe(true);
      }
    }

    const examples = fs.readFileSync(path.join(modulePath, 'examples/secure-boundary-patterns.md'), 'utf8');
    expect(examples).toContain('TypeScript');
    expect(examples).toContain('Python');
    expect(examples).toContain('shell: false');
    expect(examples).toContain('textContent');
    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('rejects malformed, missing, undeclared, and escaping metadata and leaves neighbor modules discoverable', () => {
    expect(validateModuleMetadata({}).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, tags: 'owasp' }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, '../README.md'] }).valid)
      .toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: [...manifest.guiAssets, 'rules/missing.md'] }).valid)
      .toBe(false);

    const copy = fs.mkdtempSync(path.join(os.tmpdir(), 'augx owasp invalid '));
    try {
      const copiedModule = path.join(copy, 'module');
      fs.cpSync(modulePath, copiedModule, { recursive: true });
      fs.unlinkSync(path.join(copiedModule, 'sources.md'));
      const invalidStructure = validateModuleStructure(copiedModule);
      expect(invalidStructure.valid).toBe(false);
      expect(invalidStructure.errors.join('\n')).toContain('sources.md');
    } finally {
      fs.rmSync(copy, { recursive: true, force: true });
    }

    const module = owaspModule();
    const malformedAssets = {
      ...module,
      metadata: { ...module.metadata, guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md'] },
    };
    expect(getGuiModuleAssets(malformedAssets)).toEqual(manifest.guiAssets);
    expect(moduleMatchesSearch(module, 'no-such-owasp-module-query')).toBe(false);
    expect(discoverModules().filter(candidate => moduleMatchesSearch(candidate, 'no-such-owasp-module-query')))
      .toHaveLength(0);
    for (const neighbor of [
      'coding-standards/access-control', 'coding-standards/data-protection', 'domain-rules/access-control',
      'domain-rules/owasp-asvs', 'domain-rules/security',
    ]) {
      const found = discoverModules().filter(candidate => candidate.fullName === neighbor);
      expect(found).toHaveLength(1);
      expect(getGuiModuleAssets(found[0])).toContain('README.md');
    }
  });

  it('lists, searches, displays, validates, links, and unlinks through the existing CLI in a disposable project', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => execFileSync(process.execPath, [cli, ...args], {
      cwd: repository, encoding: 'utf8',
    });
    const listed = JSON.parse(run('list', '--json'));
    expect(listed.filter((module: any) => module.name === id)).toHaveLength(1);
    expect(run('search', id)).toContain(`Module: ${id}`);
    expect(run('search', 'no-such-owasp-module-query')).not.toContain(`Module: ${id}`);
    expect(JSON.parse(run('show', id, '--json'))).toMatchObject({
      name: id, version: '1.0.0', type: 'coding-standards',
    });
    expect(run('show', id, 'README.md')).toContain('# OWASP Secure Coding Standards');
    expect(run('validate', id)).toContain('Character count matches declaration');

    const link = execFileSync(process.execPath, [cli, 'link', id], { cwd: project, encoding: 'utf8' });
    expect(link).toContain('Linking module');
    expect(read().modules.some((module: any) => module.name === id)).toBe(true);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().modules).toContainEqual(sibling);
    const unlink = execFileSync(process.execPath, [cli, 'unlink', id], { cwd: project, encoding: 'utf8' });
    expect(unlink).toContain('Unlinking module');
    expect(read()).toEqual(originalState());
    expect(fs.readFileSync(path.join(project, '.augment', 'user-rules.md'), 'utf8')).toBe('# Preserve this file\n');
  });

  it('searches and displays every declared GUI asset, links and unlinks through the generic GUI, and preserves state', async () => {
    const assets = getGuiModuleAssets(owaspModule());
    const spawn = jest.spyOn(require('child_process'), 'spawn').mockImplementation(() => {
      throw new Error('Unexpected module content execution');
    });
    const spawnSync = jest.spyOn(require('child_process'), 'spawnSync').mockImplementation(() => {
      throw new Error('Unexpected module content execution');
    });
    const execFileSyncSpy = jest.spyOn(require('child_process'), 'execFileSync').mockImplementation(() => {
      throw new Error('Unexpected module content execution');
    });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'owasp' }, { linkNow: false }, { viewDetails: true },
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
      expect(read()).toEqual(originalState());
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
        expect(output()).toContain(content.slice(0, 80));
      }
      expect(output()).toContain('linked');
      expect(output()).toContain('unlinked');
      expect(fs.readFileSync(path.join(project, '.augment', 'user-rules.md'), 'utf8')).toBe('# Preserve this file\n');
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSyncSpy.mockRestore();
    }
  });
});
