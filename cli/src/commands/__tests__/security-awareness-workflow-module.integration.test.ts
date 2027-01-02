import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, beforeEach, describe, expect, it, jest } from '@jest/globals';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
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
import { extractCharacterCountFromReadme, validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/security-awareness';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function securityAwarenessModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => path.posix.join(entry.name, file))
    : [entry.name]);
}

describe('Security Awareness workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpiedFunction<typeof console.log>;
  let errors: jest.SpiedFunction<typeof console.error>;
  const initialState = () => ({
    version: 'fixture', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx security awareness '));
    fs.mkdirSync(path.join(project, '.augment', 'rules'), { recursive: true });
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(initialState()));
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

  it('discovers one canonical module with valid metadata, inventory, content, links, and count', () => {
    const module = securityAwarenessModule();
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameManifestName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    const actualFiles = filesUnder(modulePath).sort();
    const markdownFiles = manifest.files.filter((file: string) => file.endsWith('.md')) as string[];
    const contents = markdownFiles.map(file => fs.readFileSync(path.join(modulePath, file), 'utf8'));

    expect(discovered).toHaveLength(1);
    expect(sameManifestName).toHaveLength(1);
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'security-awareness',
      displayName: 'Security Awareness Workflow',
      version: '1.0.0',
      type: 'workflows',
      author: 'Augment Extensions',
      license: 'MIT',
      augment: { category: 'workflows', characterCount: manifest.augment.characterCount },
      dependencies: [],
    });

    for (const term of [id, 'security awareness', 'security-awareness', 'phishing simulation', 'developer security learning']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(discoverModules().filter(candidate => moduleMatchesSearch(candidate, term))
        .filter(candidate => candidate.fullName === id)).toHaveLength(1);
    }
    expect(moduleMatchesSearch(module, 'unrelated imaginary module query')).toBe(false);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [], warnings: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(actualFiles);
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(new Set(manifest.guiAssets).size).toBe(manifest.guiAssets.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => asset.endsWith('.md'))).toBe(true);
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(actualFiles.filter(file => file.endsWith('.md')).sort()).toEqual(manifest.guiAssets.slice().sort());

    for (const asset of manifest.guiAssets as string[]) {
      const contained = resolveContainedPath(modulePath, asset);
      expect(contained).toBeTruthy();
      expect(fs.statSync(contained as string).isFile()).toBe(true);
      expect(fs.readFileSync(contained as string, 'utf8').trim().length).toBeGreaterThan(0);
    }
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
    expect(extractCharacterCountFromReadme(modulePath)).toBe(manifest.augment.characterCount);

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
      'developers and operators', 'accessible', 'explicit authorization', 'stop conditions',
      'passwords', 'mfa codes', 'session tokens', 'privacy', 'public shaming',
      'click rate', 'reporting', 'tabletop', 'does not send', 'does not prove',
    ]) expect(guidance).toContain(requirement);

    const example = fs.readFileSync(path.join(modulePath, 'examples/synthetic-no-send-discussion.md'), 'utf8');
    expect(example.toLowerCase()).toContain('fictional');
    expect(example.toLowerCase()).toContain('no-send');
    expect(example.toLowerCase()).toContain('no one opens a link');
    expect(example).not.toMatch(/https?:\/\//i);
    expect(example).not.toMatch(/\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i);
    expect(example).not.toMatch(/BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY/);
    expect(example).not.toMatch(/(?:api[_-]?key|password|secret)\s*[:=]\s*['"][^'"]+['"]/i);

    const generatedCatalog = generateModulesCatalog();
    expect(generatedCatalog.split('- **Module**: `' + id + '`').length - 1).toBe(1);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8')).toBe(generatedCatalog);
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8').split('`' + id + '`').length - 1).toBe(1);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8')).toContain(id);
    expect(discoverModules().filter(candidate => candidate.fullName === 'workflows/security-review')).toHaveLength(1);
  });

  it('lists, searches, displays, and validates through canonical CLI commands', async () => {
    await listCommand({});
    expect(output().split(id).length - 1).toBe(1);
    log.mockClear();

    for (const query of [id, 'security awareness', 'phishing simulation']) {
      await searchCommand(query, {});
      expect(output()).toContain('Module: ' + id);
      expect(output().split('Module: ' + id).length - 1).toBe(1);
      log.mockClear();
    }
    await searchCommand('unrelated imaginary module query', {});
    expect(output()).not.toContain('Module: ' + id);
    log.mockClear();

    await showCommand(id, { json: true });
    const jsonLine = log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0];
    expect(JSON.parse(String(jsonLine))).toMatchObject({ name: id, version: '1.0.0', type: 'workflows' });
    log.mockClear();

    for (const asset of manifest.guiAssets as string[]) {
      await showModuleCommand(id, asset, { format: 'text' } as any);
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8').trim();
      expect(output()).toContain(content.slice(0, 40));
      log.mockClear();
    }

    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata and missing or outside GUI assets without hiding other modules', () => {
    const module = securityAwarenessModule();
    expect(validateModuleMetadata({ ...manifest, displayName: '' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['Missing required field: displayName']),
    });
    expect(validateModuleMetadata({ ...manifest, files: 'README.md' })).toMatchObject({
      valid: false, errors: expect.arrayContaining(['files must be an array']),
    });
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['../README.md'] }).valid).toBe(false);
    expect(validateModuleMetadata({ ...manifest, guiAssets: ['rules/missing.md'] }).valid).toBe(false);

    const malformed = {
      ...module,
      metadata: { ...manifest, guiAssets: 'README.md' },
    } as unknown as typeof module;
    expect(filterModulesForGui([malformed])).toEqual([]);

    const withInvalidAssets = {
      ...module,
      metadata: {
        ...manifest,
        files: [...manifest.files, '../README.md', 'rules/missing.md'],
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'unlisted.md'],
      },
    } as typeof module;
    expect(getGuiModuleAssets(withInvalidAssets)).toEqual(manifest.guiAssets.slice().sort());
    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();

    const incompleteModule = fs.mkdtempSync(path.join(os.tmpdir(), 'augx security awareness missing asset '));
    try {
      fs.mkdirSync(path.join(incompleteModule, 'rules'));
      fs.writeFileSync(path.join(incompleteModule, 'README.md'), '# Fixture\n');
      fs.writeFileSync(path.join(incompleteModule, 'module.json'), JSON.stringify({
        ...manifest,
        files: ['README.md', 'module.json', 'rules/missing.md'],
        guiAssets: ['README.md', 'rules/missing.md'],
      }));
      expect(validateModuleStructure(incompleteModule).errors)
        .toContain('Declared file is missing or resolves outside the module: rules/missing.md');
    } finally {
      fs.rmSync(incompleteModule, { recursive: true, force: true });
    }

    expect(discoverModules().some(candidate => candidate.fullName === 'workflows/security-review')).toBe(true);
  });

  it('browses every declared asset in the GUI and preserves consumer files when linked and unlinked', async () => {
    const assets = getGuiModuleAssets(securityAwarenessModule());
    await session([
      { action: 'search' }, { searchTerm: 'security awareness' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, ...assets.map((asset: string) => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.filter((choice: any) => choice.value === id)).toHaveLength(1);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === 'module.json')).toBe(false);
        for (const asset of assets) expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
    });

    const displayed = output();
    expect(displayed).toContain('Found ');
    expect(displayed).toContain('ID: ' + id);
    expect(displayed).toContain('Purpose: ' + manifest.description);
    expect(displayed).toContain('Linking module: ' + id);
    expect(displayed).toContain('Unlinking module: ' + id);
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      const firstLine = content.split(/\r?\n/).find(line => line.trim())?.trim();
      expect(firstLine).toBeTruthy();
      expect(displayed).toContain(firstLine?.slice(0, 80));
    }
    expect(read()).toEqual(initialState());
    expect(fs.readFileSync(path.join(project, '.augment', 'rules', 'handwritten.md'), 'utf8')).toBe('# Keep this file\n');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
