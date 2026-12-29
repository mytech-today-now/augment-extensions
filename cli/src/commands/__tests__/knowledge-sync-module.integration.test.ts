import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
  type Module,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import { generateModulesCatalog } from '../../utils/modules-catalog';

const childProcess = require('child_process') as typeof import('child_process');
const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/knowledge-sync';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.8.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Knowledge Sync workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx knowledge sync '));
    fs.mkdirSync(path.join(project, '.augment'));
    fs.mkdirSync(path.join(project, '.git'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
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

  it('discovers one canonical module and validates its inventory, content, and catalogs', () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    const discovered = discoverModules().filter(candidate => candidate.fullName === id);
    const sameName = discoverModules().filter(candidate => candidate.metadata.name === manifest.name);
    if (!module) throw new Error(`Missing module: ${id}`);

    expect(discovered).toHaveLength(1);
    expect(sameName).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'knowledge-sync', displayName: 'Knowledge Sync Workflow', version: '1.0.0', type: 'workflows',
    });
    expect(moduleMatchesSearch(module, id)).toBe(true);
    expect(moduleMatchesSearch(module, 'knowledge management')).toBe(true);
    expect(moduleMatchesSearch(module, 'change impact')).toBe(true);

    expect(validateModuleMetadata(manifest)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });

    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets.every((asset: string) => manifest.files.includes(asset))).toBe(true);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));

    const unsafeModule = {
      ...module,
      metadata: {
        ...module.metadata,
        guiAssets: [...manifest.guiAssets, '../README.md', 'rules/missing.md', 'not-listed.md', manifest.guiAssets[0]],
        files: [...manifest.files, '../README.md'],
      },
    } as Module;
    expect(getGuiModuleAssets(unsafeModule)).toEqual(manifest.guiAssets.slice().sort());

    expect(generateModulesCatalog()).toContain(`- **Module**: \`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8')).toBe(generateModulesCatalog());
    expect(fs.readFileSync(path.join(repository, 'modules.md'), 'utf8')).toContain(`\`${id}\``);
    expect(fs.readFileSync(path.join(repository, 'README.md'), 'utf8'))
      .toContain('[Knowledge Sync Workflow](augment-extensions/workflows/knowledge-sync/README.md)');
    expect(fs.readFileSync(path.join(repository, 'docs', 'marketing', 'names.txt'), 'utf8'))
      .toContain('knowledge-sync');

    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toMatch(/[\u2013\u2014]/);
    }
  });

  it('lists, searches, shows, and validates the module through the built CLI', () => {
    const cli = path.join(repository, 'cli', 'dist', 'cli.js');
    const run = (...args: string[]) => childProcess.execFileSync(process.execPath, [cli, ...args], {
      cwd: project,
      encoding: 'utf8',
    });

    const listed = run('list');
    expect(listed).toContain(id);
    expect(listed.split(id).length - 1).toBe(1);

    const searched = run('search', 'change impact');
    expect(searched).toContain(`Module: ${id}`);
    expect(searched.split(`Module: ${id}`).length - 1).toBe(1);

    expect(run('show', id, 'README.md', '--format', 'text')).toContain('# Knowledge Sync Workflow');
    expect(run('validate', id, '--verbose')).toContain('Character count matches declaration');
  });

  it('browses declared GUI assets and links or unlinks without changing sibling state', async () => {
    const module = discoverModules().find(candidate => candidate.fullName === id);
    if (!module) throw new Error(`Missing module: ${id}`);
    const assets = getGuiModuleAssets(module);
    expect(assets).toEqual(manifest.guiAssets.slice().sort());

    const spawn = jest.spyOn(childProcess, 'spawn').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const spawnSync = jest.spyOn(childProcess, 'spawnSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    const execFileSync = jest.spyOn(childProcess, 'execFileSync').mockImplementation(() => { throw new Error('Unexpected content execution'); });
    try {
      await session([
        { action: 'search' }, { searchTerm: 'knowledge sync' }, { linkNow: false }, { viewDetails: true },
        { moduleId: id }, ...assets.map(asset => ({ asset })),
        { asset: 'back' }, { action: 'exit' },
      ], questions => {
        const moduleQuestion = questions.find(question => question.name === 'moduleId');
        if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
        const assetQuestion = questions.find(question => question.name === 'asset');
        if (assetQuestion) {
          for (const asset of assets) expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
        }
      });

      expect(output()).toContain(`ID: ${id}`);
      expect(output()).toContain(`Purpose: ${manifest.description}`);
      for (const asset of assets) {
        const content = fs.readFileSync(path.join(module.path, asset), 'utf8');
        expect(log.mock.calls.some(([line]) => line === content)).toBe(true);
      }

      const authoredFile = path.join(project, 'project-notes.md');
      fs.writeFileSync(authoredFile, 'Keep this locally authored note.\n');
      await session([
        { action: 'link-modules' }, { selectedModules: [id, sibling.name] }, { confirm: true }, { action: 'exit' },
      ]);
      expect(read().modules).toEqual([sibling, expect.objectContaining({ name: id, version: '1.0.0', type: 'workflows' })]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.readFileSync(authoredFile, 'utf8')).toBe('Keep this locally authored note.\n');

      await session([
        { action: 'link-modules' }, { selectedModules: [sibling.name] }, { confirm: true }, { action: 'exit' },
      ]);
      expect(read().modules).toEqual([sibling]);
      expect(read().settings).toEqual({ preserve: true });
      expect(read().custom).toEqual({ source: 'fixture' });
      expect(fs.readFileSync(authoredFile, 'utf8')).toBe('Keep this locally authored note.\n');
      expect(spawn).not.toHaveBeenCalled();
      expect(spawnSync).not.toHaveBeenCalled();
      expect(execFileSync).not.toHaveBeenCalled();
    } finally {
      spawn.mockRestore();
      spawnSync.mockRestore();
      execFileSync.mockRestore();
    }
  });
});
