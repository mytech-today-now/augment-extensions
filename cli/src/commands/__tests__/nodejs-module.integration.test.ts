import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/nodejs';
const javascriptId = 'coding-standards/js';
const typescriptId = 'coding-standards/typescript';
const jestId = 'coding-standards/jest';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const javascriptLink = { name: javascriptId, version: '1.0.0', pinnedAt: 'keep-javascript', custom: 1 };
const typescriptLink = { name: typescriptId, version: '2.1.0', pinnedAt: 'keep-typescript', custom: 2 };
const jestLink = { name: jestId, version: '1.0.0', pinnedAt: 'keep-jest', custom: 3 };
const unrelatedLink = { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' };

function selectedModule(canonicalId: string) {
  const module = discoverModules().find(candidate => candidate.fullName === canonicalId);
  if (!module) throw new Error(`Missing module: ${canonicalId}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Node.js coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nodejs standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [javascriptLink, typescriptLink, jestLink, unrelatedLink],
      settings: { keep: true },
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
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
  }

  it('keeps identity, runtime policy, inventories, documentation, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(module.metadata).toMatchObject({
      name: 'nodejs-standards',
      displayName: 'Node.js Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      runtime: 'nodejs',
      augment: { category: 'coding-standards', runtime: 'nodejs', autoLoad: false },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      runtime: 'nodejs',
      compatibility: manifest.compatibility,
    });
    expect(metadata.tags).toEqual(manifest.tags);
    expect(metadata.dependencies).toEqual([]);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([
      ...metadata.files.rules.map((file: string) => `rules/${file}`),
      ...metadata.files.examples.map((file: string) => `examples/${file}`),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }

    const projectAgnostic = validateProjectAgnostic(modulePath);
    expect(projectAgnostic).toMatchObject({ valid: true, errors: [] });
    expect(projectAgnostic.warnings).toEqual(expect.arrayContaining([
      'Potential project-specific URL in README.md: https://nodejs.org',
      'Potential project-specific URL in 01-runtime-baselines.md: https://nodejs.org',
      'Potential project-specific URL in 02-modules-and-package-interfaces.md: https://nodejs.org',
      'Potential project-specific URL in sources.md: https://nodejs.org',
    ]));
    expect(projectAgnostic.warnings).toHaveLength(4);
  });

  it('finds Node.js aliases exactly once and keeps JavaScript, TypeScript, and Jest independent', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();
    expect([javascriptId, typescriptId, jestId].every(candidate =>
      discovered.some(entry => entry.fullName === candidate))).toBe(true);

    for (const term of [
      'nodejs', 'node-js', 'nodejs-standards', 'node-runtime',
      'nodejs-runtime', 'server-side-js', id,
    ]) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).not.toContain(`Module: ${javascriptId}`);
      expect(output()).not.toContain(`Module: ${typescriptId}`);
      expect(output()).not.toContain(`Module: ${jestId}`);
      log.mockClear();
    }

    for (const term of ['Node.js', 'CommonJS', 'ecmascript-modules']) {
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)))
        .toEqual(expect.arrayContaining([expect.objectContaining({ fullName: id })]));
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output().split(`Module: ${id}`)).toHaveLength(2);
      log.mockClear();
    }

    expect(discovered.filter(candidate => moduleMatchesSearch(candidate, ''))).toHaveLength(discovered.length);
    await searchCommand('', {});
    expect(output().split(`Module: ${id}`)).toHaveLength(2);
    log.mockClear();
    await searchCommand('nodej', {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).not.toContain(`Module: ${javascriptId}`);
    expect(output()).not.toContain(`Module: ${typescriptId}`);
    expect(output()).not.toContain(`Module: ${jestId}`);
    log.mockClear();

    for (const unrelated of ['typescript', 'jest', 'nextjs']) {
      expect(moduleMatchesSearch(module, unrelated)).toBe(false);
      await searchCommand(unrelated, {});
      expect(output()).not.toContain(`Module: ${id}`);
      log.mockClear();
    }

    await listCommand({ json: true });
    expect(output()).toContain(id);
    expect(discovered.filter(candidate => candidate.fullName === id)).toHaveLength(1);
  });

  it('rejects malformed manifests and missing assets without changing project links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors)
      .toEqual(expect.arrayContaining(['Missing required field: name', 'files must be an array']));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nodejs invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nodejs missing asset '));
    try {
      fs.cpSync(modulePath, path.join(damaged, 'module'), { recursive: true });
      fs.rmSync(path.join(damaged, 'module', 'examples/safe-child-process.cjs'));
      const validation = validateModuleStructure(path.join(damaged, 'module'));
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain(
        'Declared file is missing or resolves outside the module: examples/safe-child-process.cjs',
      );
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    expect(read()).toEqual(initial);
  });

  it('browses module details and static rules and examples through the GUI', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    let categoryChoices: string[] = [];
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/02-modules-and-package-interfaces.md',
      'rules/05-filesystem-streams-and-process-boundaries.md',
      'examples/README.md',
      'examples/modules/package.json',
      'examples/safe-child-process.cjs',
    ]));

    await session([
      { action: 'browse-coding-standards' }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/02-modules-and-package-interfaces.md' },
      { asset: 'examples/README.md' }, { asset: 'examples/safe-child-process.cjs' },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toEqual(expect.arrayContaining([id, javascriptId, typescriptId, jestId]));
    expect(output()).toContain(`ID: ${id}`);
    expect(output()).toContain('Manifest name: nodejs-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain(`Purpose: ${manifest.description}`);
    expect(output()).toContain('# Node.js Coding Standards');
    expect(output()).toContain('Keep the `exports` condition order deliberate');
    expect(output()).toContain('no package dependencies');
    expect(output()).toContain('shell: false');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('cancels and repeats GUI link and unlink operations without disturbing other links', async () => {
    const initial = read();

    await session([
      { action: 'search' }, { searchTerm: 'nodejs-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'search' }, { searchTerm: 'nodejs' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([
      javascriptId, typescriptId, jestId, unrelatedLink.name, id,
    ]);
    expect(read().modules.find((record: any) => record.name === javascriptId)).toEqual(javascriptLink);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === jestId)).toEqual(jestLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    expect(output()).toContain('Node.js Coding Standards');

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([
      javascriptId, typescriptId, jestId, unrelatedLink.name,
    ]);
    expect(read().modules.find((record: any) => record.name === javascriptId)).toEqual(javascriptLink);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === jestId)).toEqual(jestLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual([javascriptLink, typescriptLink, jestLink, unrelatedLink]);
  });

  it('keeps generated catalogs and canonical specifications aligned with discovery', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const guiSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'), 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(index).toContain('[Node.js Coding Standards](./nodejs/spec.md)');
    expect(guiSpec).toContain(`\`${id}\``);
  });
});
