import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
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
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/cloud-security-posture';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };
const unavailable = { name: 'external/unavailable', version: '9.0.0', custom: { keep: true } };

function cloudSecurityPostureModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('Cloud Security Posture workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalState = () => ({
    version: 'fixture', modules: [sibling, unavailable], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx cloud posture '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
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

  async function session(answers: Record<string, unknown>[]) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => {
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with valid metadata, complete assets, and safe synthetic guidance', () => {
    const module = cloudSecurityPostureModule();
    const modules = discoverModules();
    const discovered = modules.filter(candidate => candidate.fullName === id);
    const sameName = modules.filter(candidate => candidate.metadata.name === manifest.name);
    const actualFiles = filesUnder(modulePath).sort();
    const markdownFiles = actualFiles.filter(file => file.endsWith('.md'));

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(filterModulesForGui(modules).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'cloud-security-posture',
      displayName: 'Cloud Security Posture Management Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [id, 'cloud security posture', 'CSPM', 'excessive permissions', 'public exposure']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(modules.filter(candidate => moduleMatchesSearch(candidate, term))
        .filter(candidate => candidate.fullName === id)).toHaveLength(1);
    }
    expect(moduleMatchesSearch(module, 'unrelated imaginary module query')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(new Set(manifest.guiAssets).size).toBe(manifest.guiAssets.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(markdownFiles).toEqual(manifest.guiAssets.slice().sort());

    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

    const contents = markdownFiles.map(file => fs.readFileSync(path.join(modulePath, file), 'utf8'));
    expect(contents.join('\n')).not.toMatch(/[\u2013\u2014]/);
    for (const file of markdownFiles) {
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
    for (const requirement of [
      'authorized', 'read-only by default', 'policy', 'version', 'misconfigurations',
      'excessive permissions', 'public exposure', 'confidence', 'coverage', 'false-positive',
      'compensating controls', 'approval', 'blast radius', 'rollback', 'verification',
      'drift', 'audit', 'synthetic', 'does not connect to cloud providers', 'does not guarantee security',
    ]) expect(guidance).toContain(requirement);

    const example = fs.readFileSync(path.join(modulePath, 'examples/synthetic-cloud-posture-lifecycle.md'), 'utf8');
    expect(example.toLowerCase()).toContain('fabricated');
    expect(example.toLowerCase()).toContain('no credential was used');
    expect(example.toLowerCase()).toContain('no resource was changed');
    expect(example).not.toMatch(/\b(?:\d{1,3}\.){3}\d{1,3}\b/);
    expect(example).not.toMatch(/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/);
    expect(example).not.toMatch(/(?:api[_-]?key|password|secret)\s*[:=]\s*['"][^'"]+['"]/i);

    const generatedCatalog = generateModulesCatalog();
    expect(generatedCatalog.split('- **Module**: `' + id + '`').length - 1).toBe(1);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8')).toContain('`' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain('`' + id + '`');
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
  });

  it('lists, searches, shows, and validates through canonical CLI behavior', async () => {
    await listCommand({});
    expect(output().split(id).length - 1).toBe(1);
    log.mockClear();

    for (const query of [id, 'cloud security posture', 'cloud-security-posture', 'excessive permissions']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('unrelated imaginary module query', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    for (const asset of manifest.guiAssets as string[]) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
      expect(output()).toContain(content.slice(0, 40));
      log.mockClear();
    }

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toContain('Validation passed with warnings');
  });

  it('shows metadata and lets users read the README, rules, and examples in augx gui', async () => {
    await session([
      { action: 'browse-modules' },
      { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/00-index.md' },
      { asset: 'examples/synthetic-cloud-posture-lifecycle.md' },
      { asset: 'back' },
      { action: 'exit' },
    ]);

    const text = output();
    expect(text).toContain('Cloud Security Posture Management Workflow');
    expect(text).toContain('ID: ' + id);
    expect(text).toContain('Type: workflows');
    expect(text).toContain('Category: workflows');
    expect(text).toContain('Purpose: ' + manifest.description);
    expect(text).toContain('## Overview');
    expect(text).toContain('# Cloud Security Posture Workflow Index');
    expect(text).toContain('All names, resources, identities');
    expect(read()).toEqual(originalState());
  });

  it('rejects malformed metadata and excludes unsafe or missing GUI assets without hiding valid modules', () => {
    const module = cloudSecurityPostureModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, files: [...manifest.files, manifest.files[0]] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['examples/missing.md'] }).valid).toBe(false);

    const malformed = { ...module, metadata: { ...manifest, guiAssets: 'README.md' } } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...manifest,
        guiAssets: [...manifest.guiAssets, '../README.md', 'examples/missing.md', 'unlisted.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const incompleteModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx cloud posture missing asset '));
    try {
      fs.writeFileSync(path.join(incompleteModule, 'README.md'), '# Incomplete fixture\n');
      const missingAsset = {
        ...module,
        path: incompleteModule,
        metadata: {
          ...manifest,
          files: ['README.md', 'rules/00-index.md'],
          guiAssets: ['README.md', 'rules/00-index.md'],
        },
      } as typeof module;
      expect(getGuiModuleAssets(missingAsset)).toEqual(['README.md']);
    } finally {
      fs.rmSync(incompleteModule, { recursive: true, force: true });
    }

    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/security-review')).toBe(true);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
  });
});
