import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { filterModulesForGui, getGuiModuleAssets } from '../gui-module-manager';
import { linkCommand } from '../link';
import { unlinkCommand } from '../unlink';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleStructure,
} from '../../utils/module-system';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'workflows/ai-content-pipeline';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('AI Content Pipeline workflow module integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx ai content pipeline '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'fixture', modules: [sibling], settings: { preserve: true }, custom: { source: 'fixture' },
    }));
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

  it('discovers exactly one workflow with complete metadata, inventory, assets, and count', () => {
    const discovered = discoverModules().filter(module => module.fullName === id);
    expect(discovered).toHaveLength(1);
    const module = discovered[0];
    expect(filterModulesForGui(discoverModules()).filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'ai-content-pipeline',
      displayName: 'AI Content Pipeline Workflow',
      type: 'workflows',
      augment: { category: 'workflows' },
      dependencies: [],
    });
    expect(validateModuleStructure(modulePath)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleCategory(module)).toMatchObject({ valid: true, errors: [] });
    expect(validateModuleDocumentation(module)).toMatchObject({ valid: true, errors: [] });
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);
    expect(getGuiModuleAssets(module)).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.guiAssets).toEqual(expect.arrayContaining([
      'README.md', 'sources.md', 'rules/01-workflow-map.md', 'rules/06-approval-privacy-and-recovery.md',
      'examples/README.md', 'examples/approved-run/final-handoff.json',
      'examples/review-escalation/review-decision.json', 'schemas/brief.schema.json',
      'schemas/pipeline-state.schema.json', 'templates/brief.json', 'templates/final-handoff.json',
    ]));
    expect(manifest.guiAssets).not.toContain('module.json');
    expect(manifest.guiAssets).toContain('scripts/validate.cjs');
    expect(manifest.augment.characterCount).toBe(calculateModuleCharacterCount(modulePath));
  });

  it.each([
    [id],
    ['AI Content Pipeline Workflow'],
    ['evidence-backed content workflow'],
    ['source-provenance'],
    ['human-approval'],
  ])('searches module metadata for %s', query => {
    const module = discoverModules().find(candidate => candidate.fullName === id)!;
    expect(moduleMatchesSearch(module, query)).toBe(true);
  });

  it('browses every declared content asset through the generic workflow GUI as static text', async () => {
    const module = discoverModules().find(candidate => candidate.fullName === id)!;
    const assets = getGuiModuleAssets(module);
    await session([
      { action: 'browse-modules' }, { moduleId: id }, ...assets.map(asset => ({ asset })),
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const actionQuestion = questions.find(question => question.name === 'action');
      if (actionQuestion) expect(actionQuestion.choices.some((choice: any) => choice.value === 'link-workflows')).toBe(true);
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) expect(moduleQuestion.choices.some((choice: any) => choice.value === id)).toBe(true);
      const assetQuestion = questions.find(question => question.name === 'asset');
      if (assetQuestion) for (const asset of assets) {
        expect(assetQuestion.choices.some((choice: any) => choice.value === asset)).toBe(true);
      }
    });
    expect(output()).toContain('ID: ' + id);
    expect(output()).toContain('Category: workflows');
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(log.mock.calls.some(([line]) => line === content)).toBe(true);
    }
    expect(fs.existsSync(path.join(project, '.augx-decision'))).toBe(false);
    expect(read().modules).toEqual([sibling]);
  });

  it('links and unlinks through the CLI while preserving unrelated project state', async () => {
    const originalDirectory = process.cwd();
    try {
      process.chdir(project);
      await linkCommand(id, {});
      expect(read().modules).toEqual([
        sibling,
        expect.objectContaining({ name: id, version: manifest.version, type: 'workflows' }),
      ]);
      await unlinkCommand(id);
    } finally {
      process.chdir(originalDirectory);
    }
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ preserve: true });
    expect(read().custom).toEqual({ source: 'fixture' });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
