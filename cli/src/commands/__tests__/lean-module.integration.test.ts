import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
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
const id = 'coding-standards/lean';
const qsharpId = 'coding-standards/q';
const typescriptId = 'coding-standards/typescript';
const modulePath = path.join(repository, 'augment-extensions', id);
const qsharpLink = { name: qsharpId, version: '1.0.0', pinnedAt: 'keep-qsharp', custom: 1 };
const typescriptLink = { name: typescriptId, version: '1.0.0', pinnedAt: 'keep-typescript', custom: 2 };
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

describe('Lean coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx lean standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: '1.0.0',
      modules: [qsharpLink, typescriptLink, unknownLink],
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
    expect(answers).toEqual([]);
    expect(errors).not.toHaveBeenCalled();
    return calls;
  }

  it('discovers the canonical module and validates synchronized metadata, inventories, and exact count', () => {
    const module = selectedModule();
    const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const count = calculateModuleCharacterCount(modulePath);

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'lean-standards',
      displayName: 'Lean Coding Standards',
      type: 'coding-standards',
      language: 'lean',
      augment: { category: 'coding-standards', priority: 'high', language: 'lean' },
    });
    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(metadata).toMatchObject({
      name: manifest.name,
      displayName: manifest.displayName,
      description: manifest.description,
      version: manifest.version,
      language: manifest.language,
      tags: manifest.tags,
      characterCount: count,
    });
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.files.rules.map((file: string) => `rules/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('rules/')).sort());
    expect(metadata.files.examples.map((file: string) => `examples/${file}`).sort())
      .toEqual(manifest.files.filter((file: string) => file.startsWith('examples/')).sort());
  });

  it('searches Lean aliases once without returning Q# and keeps Q# search independent', async () => {
    for (const query of ['Lean', 'Lean 4', 'LEAN4', 'lean-standards', id]) {
      const before = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(before).flat().join('\n');
      expect(result.match(new RegExp(`Module: ${id}`, 'g'))).toHaveLength(1);
      expect(result).not.toContain(qsharpId);
    }

    const before = log.mock.calls.length;
    await searchCommand('Q#', {});
    const qsharpResult = log.mock.calls.slice(before).flat().join('\n');
    expect(qsharpResult).toContain(`Module: ${qsharpId}`);
    expect(qsharpResult).not.toContain(`Module: ${id}`);
  });

  it('rejects malformed Lean metadata and missing declared example assets', () => {
    const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, type: 'unknown-type' }).valid).toBe(false);

    const damaged = fs.mkdtempSync(path.join(os.tmpdir(), 'augx lean missing asset '));
    try {
      const copy = path.join(damaged, 'module');
      fs.cpSync(modulePath, copy, { recursive: true });
      fs.rmSync(path.join(copy, 'examples/LeanStandards.lean'));
      const validation = validateModuleStructure(copy);
      expect(validation.valid).toBe(false);
      expect(validation.errors).toContain('Declared file is missing or resolves outside the module: examples/LeanStandards.lean');
    } finally {
      fs.rmSync(damaged, { recursive: true, force: true });
    }
  });

  it('shows module documentation and includes it in maintained catalogs and the coding index', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    expect(output()).toContain('# Lean Coding Standards');

    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const codingIndex = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const terminalSpecPaths = [
      path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md'),
      path.join(repository, 'openspec', 'changes', 'add-lean-coding-standards', 'specs', 'terminal-manager', 'spec.md'),
      path.join(repository, 'openspec', 'archive', 'add-lean-coding-standards', 'specs', 'terminal-manager', 'spec.md'),
    ].filter(file => fs.existsSync(file));
    const terminalSpec = terminalSpecPaths.map(file => fs.readFileSync(file, 'utf8')).join('\n');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(codingIndex).toContain('[Lean Coding Standards](./lean/spec.md)');
    expect(terminalSpec).toContain(`\`${id}\``);
  });

  it('browses Lean documentation, rules, and examples as static GUI content', async () => {
    const module = selectedModule();
    const assets = getGuiModuleAssets(module);
    const answers: unknown[] = [
      { action: 'browse-coding-standards' }, { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/07-trust-soundness-and-placeholders.md' },
      { asset: 'examples/README.md' },
      { asset: 'examples/LeanStandards.lean' },
      { asset: 'back' },
      { action: 'search' }, { searchTerm: 'Lean 4' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ];
    const calls = await runGui(answers);
    const moduleQuestion = calls.flat().find(question => (question as { name?: string })?.name === 'moduleId') as {
      choices?: Array<{ value: string; name: string }>;
    };

    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/07-trust-soundness-and-placeholders.md', 'examples/README.md', 'examples/LeanStandards.lean',
    ]));
    expect(moduleQuestion.choices?.map(choice => choice.value)).toContain(id);
    expect(moduleQuestion.choices?.find(choice => choice.value === id)?.name).toContain('Lean Coding Standards');
    for (const text of [
      'Manifest name: lean-standards', '# Lean Coding Standards', '# Trust, soundness, and placeholders',
      'def sumTo', 'leanprover/lean4:v4.37.1',
    ]) expect(output()).toContain(text);
    expect(read().modules).toEqual([qsharpLink, typescriptLink, unknownLink]);
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('cancels, links, and unlinks while preserving pinned, unknown, and custom configuration', async () => {
    const initial = read();
    await runGui([
      { action: 'search' }, { searchTerm: 'lean-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);

    await runGui([
      { action: 'search' }, { searchTerm: 'lean4' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([qsharpId, typescriptId, unknownLink.name, id]);
    expect(read().modules.find((record: any) => record.name === qsharpId)).toEqual(qsharpLink);
    expect(read().modules.find((record: any) => record.name === typescriptId)).toEqual(typescriptLink);
    expect(read().modules.find((record: any) => record.name === unknownLink.name)).toEqual(unknownLink);
    expect(read().settings).toEqual({ custom: true });
    expect(read().customRoot).toEqual({ preserve: 'this value' });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read()).toEqual(initial);
  });
});
