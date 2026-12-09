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
const id = 'coding-standards/assembly';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const pythonId = 'coding-standards/python';
const kotlinId = 'coding-standards/kotlin';
const pythonLink = { name: pythonId, version: '1.0.0', pinnedAt: 'keep-python', custom: 1 };
const kotlinLink = { name: kotlinId, version: '1.0.0', pinnedAt: 'keep-kotlin', custom: 2 };
const unrelatedLink = { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' };

function selectedModule(canonicalId: string) {
  const module = discoverModules().find(candidate => candidate.fullName === canonicalId);
  if (!module) throw new Error('Missing module: ' + canonicalId);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Assembly coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx assembly standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [pythonLink, kotlinLink, unrelatedLink], settings: { keep: true },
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

  it('keeps metadata, inventory, version, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'assembly-standards',
      displayName: 'Assembly Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
      language: 'assembly',
      augment: { category: 'coding-standards', priority: 'high' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      type: manifest.type,
      language: 'assembly',
      tags: manifest.tags,
      compatibility: manifest.compatibility,
      characterCount: manifest.augment.characterCount,
    });
    expect(manifest.compatibility).toMatchObject({
      architecture: 'x86-64 in 64-bit long mode',
      assemblerDialect: 'NASM Intel syntax',
      objectFormat: 'ELF64',
      operatingSystem: 'Linux user space for examples',
      abi: 'System V AMD64 psABI for C examples',
    });
    expect(metadata.files.rules.map((file: string) => 'rules/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => 'examples/' + file).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
    expect([
      ...metadata.files.rules.map((file: string) => 'rules/' + file),
      ...metadata.files.examples.map((file: string) => 'examples/' + file),
      ...metadata.files.documentation,
      ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(filesUnder(modulePath).sort()).toEqual(expectedFiles);
    expect(metadata.characterCount).toBe(manifest.augment.characterCount);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);
    expect(manifest.augment.characterCount).toBeLessThan(50_000);

    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(check).toMatchObject({ valid: true, errors: [], warnings: [] });
    }
  });

  it('discovers one canonical module and searches case and punctuation-aware aliases', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();

    for (const term of [id, 'Assembly', 'ASSEMBLY', 'asm', 'NASM', 'x86-64', 'AMD64', 'ELF64', 'System V ABI']) {
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName))
        .toEqual([id]);
      await searchCommand(term, {});
      expect(output().split('Module: ' + id)).toHaveLength(2);
      log.mockClear();
    }
    expect(moduleMatchesSearch(module, 'MASM')).toBe(false);

    await listCommand({ json: true });
    const listed = JSON.parse(output());
    expect(listed.filter((candidate: any) => candidate.name === id)).toHaveLength(1);
    expect(listed.some((candidate: any) => candidate.name === pythonId)).toBe(true);
    expect(listed.some((candidate: any) => candidate.name === kotlinId)).toBe(true);
  });

  it('rejects malformed metadata, unsafe paths, missing files, and unknown modules without changing links', async () => {
    const initial = read();
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name',
      'files must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');

    const empty = fs.mkdtempSync(path.join(os.tmpdir(), 'augx assembly invalid '));
    try {
      expect(validateModuleStructure(empty).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(empty, { recursive: true, force: true });
    }

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx assembly missing asset '));
    try {
      const copy = path.join(damaged, 'module');
      fs.cpSync(modulePath, copy, { recursive: true });
      fs.rmSync(path.join(copy, 'examples/bounded_sum.asm'));
      expect(validateModuleStructure(copy).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/bounded_sum.asm');

      const moduleJson = path.join(copy, 'module.json');
      const brokenManifest = JSON.parse(fs.readFileSync(moduleJson, 'utf8'));
      brokenManifest.files = ['rules'];
      fs.writeFileSync(moduleJson, JSON.stringify(brokenManifest));
      expect(validateModuleStructure(copy).errors).toContain('Declared path is not a file: rules');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    await expect(linkModule('coding-standards/not-a-real-module', {}, project)).rejects.toThrow('Module not found');
    expect(read()).toEqual(initial);
  });

  it('shows details and exposes only declared README, rule, and example assets in the GUI', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    const declaredAssets = manifest.files.filter((file: string) => file === 'README.md' || /^(rules|examples)\//.test(file)).sort();
    let categoryChoices: string[] = [];
    expect(assets).toEqual(declaredAssets);
    expect(assets).not.toContain('module.json');
    expect(assets).not.toContain('../README.md');

    await showModuleCommand(id, 'README.md', { format: 'text', secure: false, noCache: true });
    expect(output()).toContain('# Assembly Coding Standards');
    log.mockClear();

    const answers: Record<string, unknown>[] = [
      { action: 'browse-coding-standards' }, { moduleId: id },
      ...assets.map((asset: string) => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers, questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toContain(id);
    expect(output()).toContain('NASM Intel syntax');
    expect(output()).toContain('System V AMD64 ABI');
    expect(output()).toContain('bounded_sum.asm');
    expect(output()).toContain('copy_bytes.asm');
    expect(output()).toContain('verify.c');
  });

  it('searches, selects, links, repeats link safely, and unlinks without disturbing other modules', async () => {
    const initial = read();
    await session([
      { action: 'search' }, { searchTerm: 'NASM' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);

    for (const moduleId of [pythonId, id, kotlinId]) {
      expect(read().modules.filter((record: any) => record.name === moduleId)).toHaveLength(1);
    }
    expect(read().modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(read().modules.find((record: any) => record.name === kotlinId)).toEqual(kotlinLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await session([
      { action: 'browse-coding-standards' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.some((record: any) => record.name === id)).toBe(false);
    expect(read().modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(read().modules.find((record: any) => record.name === kotlinId)).toEqual(kotlinLink);
    expect(read().modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules.map((record: any) => record.name)).toEqual([pythonId, kotlinId, unrelatedLink.name]);
    expect(initial.modules).toEqual([pythonLink, kotlinLink, unrelatedLink]);
  });

  it('keeps generated and maintained catalogs and specifications synchronized', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const assemblySpec = path.join(repository, 'openspec', 'specs', 'coding-standards', 'assembly', 'spec.md');
    const assemblyDelta = path.join(repository, 'openspec', 'changes', 'add-assembly-coding-standards', 'specs', 'coding-standards', 'assembly', 'spec.md');
    const terminalPath = path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md');
    const terminalDelta = path.join(repository, 'openspec', 'changes', 'add-assembly-coding-standards', 'specs', 'terminal-manager', 'spec.md');
    const index = fs.existsSync(assemblySpec) ? fs.readFileSync(assemblySpec, 'utf8') : fs.readFileSync(assemblyDelta, 'utf8');
    const terminal = fs.readFileSync(terminalPath, 'utf8');
    const terminalChanges = fs.existsSync(terminalDelta) ? fs.readFileSync(terminalDelta, 'utf8') : '';
    const tick = String.fromCharCode(96);

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(tick + id + tick);
    expect(curatedCatalog).toContain(tick + id + tick);
    expect(fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8'))
      .toContain('[Assembly Coding Standards](./assembly/spec.md)');
    expect(index).toContain('System V AMD64 ABI');
    expect(terminal + terminalChanges).toContain(tick + id + tick);
  });
});
