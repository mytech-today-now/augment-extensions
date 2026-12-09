import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import { refreshContextForHost } from '../../lib/context-refresh';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  resolveContainedPath,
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
const id = 'coding-standards/fsharp';
const csharpId = 'coding-standards/csharp';
const qsharpId = 'coding-standards/q';
const fortranId = 'coding-standards/fortran';
const modulePath = path.join(repository, 'augment-extensions', id);
const csharpLink = { name: csharpId, version: '1.2.0', pinnedAt: 'keep-csharp', custom: 1 };
const qsharpLink = { name: qsharpId, version: '1.0.0', pinnedAt: 'keep-qsharp', custom: 2 };
const fortranLink = { name: fortranId, version: '1.0.0', keep: true };
const unknownLink = { name: 'custom/sibling', version: '0.4.0', custom: 'preserve' };

function selectedModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('F# coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx fsharp standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: '1.0.0',
      modules: [csharpLink, qsharpLink, fortranLink, unknownLink],
      settings: { custom: true },
      customRoot: { preserve: 'this value' },
    }, null, 2));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  function makePrompt(answers: unknown[], calls: unknown[][]): InteractivePrompt {
    return {
      prompt: jest.fn(async (questions: readonly unknown[]) => {
        calls.push(questions as unknown[]);
        const answer = answers.shift();
        if (answer === undefined) throw new Error('No scripted GUI answer remains');
        return answer as any;
      }),
    };
  }

  async function runGui(answers: unknown[]) {
    const calls: unknown[][] = [];
    await guiCommand({ project }, makePrompt(answers, calls));
    return calls;
  }

  it('discovers the canonical module and validates synchronized inventories and documentation', () => {
    const module = selectedModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const count = calculateModuleCharacterCount(modulePath);

    expect(module.fullName).toBe(id);
    expect(module.metadata).toMatchObject({
      name: 'fsharp-standards',
      displayName: 'F# Coding Standards',
      type: 'coding-standards',
      language: 'fsharp',
      augment: { category: 'coding-standards', priority: 'high', language: 'fsharp' },
    });
    expect(manifest.tags).toEqual(expect.arrayContaining(['f#', 'fsharp', 'f sharp', 'f-sharp']));
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(metadata.characterCount).toBe(count);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      language: manifest.language,
      tags: manifest.tags,
    });
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(module.examples.slice().sort());
  });

  it('searches every F# spelling once without returning C#, Q#, or Fortran', async () => {
    for (const query of ['F#', 'FSHARP', ' f ShArP ', 'F-SHARP']) {
      const before = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(before).flat().join('\n');
      expect(result.match(new RegExp(`Module: ${id}`, 'g'))).toHaveLength(1);
      for (const unrelated of [csharpId, qsharpId, fortranId]) expect(result).not.toContain(unrelated);
    }
  });

  it('shows module documentation and includes it in both maintained catalogs', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    expect(output()).toContain('# F# Coding Standards');

    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const codingIndex = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const terminalSpec = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'), 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(codingIndex).toContain('[F# Coding Standards](./fsharp/spec.md)');
    expect(terminalSpec).toContain(`\`${id}\``);
  });

  it('rejects malformed metadata, missing declared assets, and paths outside the module', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, type: 'unknown-type' }).valid).toBe(false);

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx fsharp missing asset '));
    try {
      fs.cpSync(modulePath, path.join(damaged, 'module'), { recursive: true });
      fs.rmSync(path.join(damaged, 'module', 'examples', 'Program.fs'));
      const validation = validateModuleStructure(path.join(damaged, 'module'));
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Declared file is missing or resolves outside the module: examples/Program.fs');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }

    expect(resolveContainedPath(modulePath, '../README.md')).toBeNull();
  });

  it('browses README, rules, and source examples as static GUI assets', async () => {
    const module = selectedModule();
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(expect.arrayContaining([
      'README.md',
      'rules/05-async-tasks-and-concurrency.md',
      'examples/README.md',
      'examples/Program.fs',
      'examples/FSharpExamples.fsproj',
    ]));

    const calls = await runGui([
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/05-async-tasks-and-concurrency.md' },
      { asset: 'examples/Program.fs' },
      { asset: 'back' }, { action: 'exit' },
    ]);
    expect(output()).toContain('Manifest name: fsharp-standards');
    expect(output()).toContain('# F# Coding Standards');
    expect(output()).toContain('# Async, Tasks, and Concurrency');
    expect(output()).toContain('let countWordsAsync');
    const assetQuestion = calls.flat().find(question => (question as { name?: string })?.name === 'asset') as { choices?: Array<{ value: string }> };
    expect(assetQuestion.choices?.map(choice => choice.value)).toEqual(expect.arrayContaining([
      'README.md', 'rules/05-async-tasks-and-concurrency.md', 'examples/Program.fs',
    ]));
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(fs.existsSync(path.join(project, '.augx-decision'))).toBe(false);
    expect(errors).not.toHaveBeenCalled();
  });

  it('links and unlinks through filtered GUI search while preserving pinned and unknown configuration', async () => {
    const initial = read();
    await runGui([
      { action: 'search' }, { searchTerm: 'F#' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);

    await runGui([
      { action: 'search' }, { searchTerm: 'fsharp' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([
      csharpId, qsharpId, fortranId, unknownLink.name, id,
    ]);
    expect(read().modules.find((record: any) => record.name === csharpId)).toEqual(csharpLink);
    expect(read().modules.find((record: any) => record.name === qsharpId)).toEqual(qsharpLink);
    expect(read().modules.find((record: any) => record.name === fortranId)).toEqual(fortranLink);
    expect(read().modules.find((record: any) => record.name === unknownLink.name)).toEqual(unknownLink);
    expect(read().settings).toEqual({ custom: true });
    expect(read().customRoot).toEqual({ preserve: 'this value' });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await runGui([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules).toEqual(initial.modules);
    expect(read().settings).toEqual(initial.settings);
    expect(read().customRoot).toEqual(initial.customRoot);

    await linkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read()).toEqual(initial);
  });

  it('leaves invalid consuming configuration unchanged when linking fails', async () => {
    const before = '{ invalid json';
    fs.writeFileSync(configPath, before);
    await expect(linkModule(id, {}, project)).rejects.toThrow();
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('refreshes linked F# guidance for source, signature, script, and project files only', () => {
    const contextProject = fs.mkdtempSync(path.join(os.tmpdir(), 'augx fsharp context '));
    try {
      fs.mkdirSync(path.join(contextProject, '.augment'));
      fs.writeFileSync(path.join(contextProject, '.augment', 'extensions.json'), JSON.stringify({
        modules: [{ name: id, version: '1.0.0' }],
      }));
      const stateDirectory = path.join(contextProject, 'state');
      for (const extension of ['.fs', '.fsi', '.fsx', '.fsproj']) {
        const result = refreshContextForHost('codex', {
          session_id: `fsharp-${extension}`,
          cwd: contextProject,
          hook_event_name: 'UserPromptSubmit',
          prompt: `Review src/Sample${extension} for F# behavior.`,
        }, { stateDirectory });
        expect(result.modules.map(module => module.id)).toContain(id);
      }

      const unsupported = refreshContextForHost('codex', {
        session_id: 'fsharp-unsupported',
        cwd: contextProject,
        hook_event_name: 'UserPromptSubmit',
        prompt: 'Review src/Sample.fsharp for behavior.',
      }, { stateDirectory });
      expect(unsupported.modules.map(module => module.id)).not.toContain(id);
    } finally {
      fs.rmSync(contextProject, { recursive: true, force: true });
    }
  });
});
