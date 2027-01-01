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
import { validateModuleDocumentation, extractCharacterCountFromReadme } from '../../utils/documentation-validator';
import {
  calculateModuleCharacterCount,
  discoverModules,
  listModuleFiles,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
} from '../../utils/module-system';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'examples/owasp-vulnerable-fixed';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
const sibling = { name: 'coding-standards/react', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function owaspExamplesModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function fileInventory(root: string, current: string = root): string[] {
  return fs.readdirSync(current, { withFileTypes: true }).flatMap(entry => {
    const entryPath = path.join(current, entry.name);
    if (entry.isDirectory()) return fileInventory(root, entryPath);
    return [path.relative(root, entryPath).split(path.sep).join('/')];
  }).sort();
}

describe('OWASP vulnerable and fixed examples module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const readConfig = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx owasp examples '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'fixture',
      modules: [sibling],
      settings: { preserve: true },
      custom: { source: 'fixture' }
    }));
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

  it('discovers one examples module with aligned metadata, complete inventory, accurate count, and source-backed coverage', () => {
    const module = owaspExamplesModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const diskFiles = fileInventory(modulePath);
    const declaredFiles = listModuleFiles(modulePath)
      .map(file => file.relativePath.split(path.sep).join('/'))
      .sort();

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'owasp-vulnerable-fixed',
      displayName: 'OWASP Vulnerable and Fixed Examples',
      version: '1.0.0',
      type: 'examples',
      augment: { category: 'examples', priority: 'medium', characterCount: manifest.augment.characterCount },
      tags: manifest.tags,
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      category: manifest.augment.category,
      tags: manifest.tags,
      dependencies: manifest.dependencies,
      augment: manifest.augment,
      characterCount: manifest.augment.characterCount,
      guiAssets: manifest.guiAssets,
    });
    expect(metadata.files).toEqual({
      rules: [],
      examples: [
        'README.md',
        'broken-object-level-access.md',
        'command-injection.md',
        'cross-site-scripting.md',
        'sql-injection.md',
      ],
      documentation: ['CHANGELOG.md', 'README.md', 'sources.md'],
    });

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(diskFiles);
    expect(manifest.files.slice().sort()).toEqual(declaredFiles);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.guiAssets).toEqual(manifest.guiAssets.slice().sort());
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets).not.toContain('metadata.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);

    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toContain('\u2014');
      expect(path.extname(file)).not.toMatch(/^\.(?:cjs|js|mjs|py|sh|ps1)$/);
    }

    const sources = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
    expect(sources).toContain('OWASP source review date: 2026-12-31');
    expect(sources).toContain('A01:2025 Broken Access Control');
    expect(sources).toContain('A05:2025 Injection');
    expect(sources).toContain('https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/');
    expect(sources).toContain('https://top10.owasp.org/2025/A05_2025-Injection/');
    expect(sources).toContain('not an OWASP-published crosswalk');
    expect(sources).toContain('complete Top 10 implementation');

    const requiredSections = [
      '## Application context and trust boundary',
      '## Vulnerable code: unsafe educational snippet',
      '## Why it is vulnerable',
      '## Fixed code',
      '## Limits and conditions',
      '## Safe synthetic verification',
      '## Authoritative references',
    ];
    const examples = [
      ['examples/sql-injection.md', 'SQL Injection', 'A05:2025 Injection', '$1', 'parameter array'],
      ['examples/command-injection.md', 'OS Command Injection', 'A05:2025 Injection', 'shell=True', 'hashlib.sha256'],
      ['examples/broken-object-level-access.md', 'Broken Object-Level Access Control', 'A01:2025 Broken Access Control', 'tenant_id', 'owner_id'],
      ['examples/cross-site-scripting.md', 'Cross-Site Scripting', 'A05:2025 Injection', 'innerHTML', 'textContent'],
    ];
    for (const [file, title, category, vulnerableMarker, fixedMarker] of examples) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).toContain('# ' + title);
      expect(content).toContain(category);
      expect(content).toContain('UNSAFE, EDUCATIONAL ONLY. DO NOT RUN');
      for (const section of requiredSections) expect(content).toContain(section);
      expect(content).toContain(vulnerableMarker);
      expect(content).toContain(fixedMarker);
      expect(content).toContain('synthetic');
      expect(content).toMatch(/https:\/\/(?:top10\.owasp\.org|cheatsheetseries\.owasp\.org)\//);
    }

    for (const file of manifest.files.filter((entry: string) => entry.endsWith('.md'))) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      for (const match of content.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
        const destination = match[1].split('#')[0];
        if (!destination || /^(?:https?:|mailto:)/i.test(destination)) continue;
        const relative = path.posix.join(path.posix.dirname(file), destination);
        const absolute = path.resolve(modulePath, relative);
        expect(absolute.startsWith(modulePath + path.sep)).toBe(true);
        expect(fs.statSync(absolute).isFile()).toBe(true);
      }
    }

    for (const query of [id, 'owasp-vulnerable-fixed', 'sql-injection', 'command-injection', 'idor', 'cross-site-scripting']) {
      expect(moduleMatchesSearch(module, query)).toBe(true);
    }

    const maintainedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const readme = fs.readFileSync(path.join(repository, 'README.md'), 'utf8');
    expect(generateModulesCatalog()).toContain('`' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n'))
      .toBe(generateModulesCatalog());
    expect(maintainedCatalog).toContain('<code>' + id + '</code>');
    expect(readme).toContain('<code>' + id + '</code>');
  });

  it('lists, searches, shows, browses, and validates the module through CLI commands', async () => {
    const module = owaspExamplesModule();
    await listCommand({});
    expect(output()).toContain(id);
    log.mockClear();

    await searchCommand(id, {});
    expect(output()).toContain('Module: ' + id);
    expect(output().split('Module: ' + id)).toHaveLength(2);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'examples' });
    log.mockClear();

    for (const asset of manifest.guiAssets) {
      const expected = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      await showModuleCommand(id, asset, { format: 'text' } as any);
      expect(output()).toContain(expected);
      log.mockClear();
    }

    await validateCommand(id, {});
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('All validations passed');
    expect(module.fullName).toBe(id);
  });

  it('rejects malformed metadata and unsafe or undeclared GUI asset paths', () => {
    const unsafe = JSON.parse(JSON.stringify(manifest));
    unsafe.guiAssets.push('../README.md');
    expect(validateModuleMetadata(unsafe).valid).toBe(false);
    expect(validateModuleMetadata(unsafe).errors.join('\n')).toContain('must stay within the module');

    const undeclared = JSON.parse(JSON.stringify(manifest));
    undeclared.guiAssets.push('examples/not-listed.md');
    expect(validateModuleMetadata(undeclared).valid).toBe(false);
    expect(validateModuleMetadata(undeclared).errors.join('\n')).toContain('must be declared in files');

    const duplicate = JSON.parse(JSON.stringify(manifest));
    duplicate.files.push('README.md');
    expect(validateModuleMetadata(duplicate).valid).toBe(false);
    expect(validateModuleMetadata(duplicate).errors.join('\n')).toContain('files must not contain duplicates');
  });

  it('browses, links, and unlinks through the GUI while preserving sibling configuration and user files', async () => {
    const assets = getGuiModuleAssets(owaspExamplesModule());
    let selectionPromptCount = 0;
    await session([
      { action: 'search' },
      { searchTerm: id },
      { linkNow: false },
      { viewDetails: true },
      { moduleId: id },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' },
      { selectedModules: [id] },
      { confirm: true },
      { asset: 'manage' },
      { selectedModules: [] },
      { confirm: true },
      { asset: 'back' },
      { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
      const selectionQuestion = questions.find(question => question.name === 'selectedModules');
      if (selectionQuestion) {
        selectionPromptCount += 1;
        expect(selectionQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        if (selectionPromptCount === 1) expect(readConfig().modules.some((item: any) => item.name === id)).toBe(false);
        if (selectionPromptCount === 2) expect(readConfig().modules.some((item: any) => item.name === id)).toBe(true);
      }
    });

    expect(selectionPromptCount).toBe(2);
    expect(readConfig()).toEqual({
      version: 'fixture',
      modules: [sibling],
      settings: { preserve: true },
      custom: { source: 'fixture' },
    });
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8'))
      .toBe('# Keep this file\n');
    expect(output()).toContain('ID: ' + id);
    for (const asset of assets) expect(output()).toContain(fs.readFileSync(path.join(modulePath, asset), 'utf8'));
  });
});
