import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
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
const id = 'coding-standards/python-ml-ai';
const pythonId = 'coding-standards/python';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const pythonLink = { name: pythonId, version: '1.1.0', pinnedAt: 'preserved', custom: 7 };
const unrelatedLink = { name: 'coding-standards/java', version: '0.4.0', custom: 'keep' };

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

describe('Python ML and AI coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx python ml ai '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy', modules: [pythonLink, unrelatedLink], custom: { preserve: true },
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

  it('discovers both Python modules with synchronized inventories and recursive counts', () => {
    const module = selectedModule(id);
    const python = selectedModule(pythonId);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));

    expect(module.metadata).toMatchObject({
      name: 'python-ml-ai-standards',
      displayName: 'Python ML and AI Coding Standards',
      version: '1.0.0',
      type: 'coding-standards',
    });
    expect(python.fullName).toBe(pythonId);
    expect(module.fullName).toBe(id);
    expect(manifest.dependencies).toEqual([]);
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(validateProjectAgnostic(modulePath)).toMatchObject({ valid: true, errors: [] });
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(filesUnder(path.join(modulePath, 'examples')).sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);

    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);

    for (const file of filesUnder(modulePath)) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain('\u2014');
    }
  });

  it('lists and searches the general and specialized Python modules separately', async () => {
    await listCommand({});
    expect(output()).toContain(pythonId);
    expect(output()).toContain(id);
    expect(moduleMatchesSearch(selectedModule(id), 'Python ML')).toBe(true);
    expect(moduleMatchesSearch(selectedModule(id), id)).toBe(true);
    expect(moduleMatchesSearch(selectedModule(id), 'unlisted-python-capability')).toBe(false);

    log.mockClear();
    await searchCommand('Python', {});
    const results = output();
    expect(results).toContain(pythonId);
    expect(results).toContain(id);
    expect(results).toContain('Python Coding Standards');
    expect(results).toContain('Python ML and AI Coding Standards');
  });

  it('shows and validates canonical contents through normal CLI commands', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) =>
      typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('03-data-preparation-and-splitting.md');

    await showModuleCommand(id, 'examples/llm_boundary.py', { format: 'text' } as any);
    expect(output()).toContain('class CompletionClient(Protocol)');
    await showModuleCommand(id, 'rules/07-security-privacy-and-supply-chain.md', { format: 'text' } as any);
    expect(output()).toContain('Do not load untrusted Python pickle data');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('keeps the generated catalog, curated catalog, and coding standards index current', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(index).toContain('[Python ML and AI Coding Standards](./python-ml-ai/spec.md)');
  });

  it('rejects malformed metadata and exposes only static module assets in the GUI', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx python ml ai missing '));
    try {
      expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }

    expect(getGuiModuleAssets(selectedModule(id))).toEqual(expect.arrayContaining([
      'README.md',
      'rules/01-project-setup-and-reproducibility.md',
      'rules/05-llm-inference-and-retrieval.md',
      'examples/README.md',
      'examples/tabular_pipeline.py',
      'examples/llm_boundary.py',
    ]));
  });

  it.each([pythonId, id])('links %s independently and preserves other records', async moduleId => {
    fs.writeFileSync(configPath, JSON.stringify({ modules: [unrelatedLink], custom: { preserve: true } }));
    await linkModule(moduleId, {}, project);
    const linked = read();
    expect(linked.modules.map((record: any) => record.name)).toEqual([unrelatedLink.name, moduleId]);
    expect(linked.modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(linked.custom).toEqual({ preserve: true });
  });

  it('searches, browses, and links the specialized choice without changing Python or unrelated links', async () => {
    let pythonChoices: string[] = [];
    await session([
      { action: 'search' }, { searchTerm: 'Python' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id },
      { asset: 'README.md' },
      { asset: 'rules/03-data-preparation-and-splitting.md' },
      { asset: 'examples/tabular_pipeline.py' },
      { asset: 'examples/llm_boundary.py' },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const details = questions.find(question => question.name === 'moduleId');
      if (details) pythonChoices = details.choices.map((choice: any) => choice.value)
        .filter((value: string) => value === pythonId || value === id);
    });

    expect(pythonChoices).toEqual(expect.arrayContaining([pythonId, id]));
    expect(output()).toContain('ID: coding-standards/python-ml-ai');
    expect(output()).toContain('# Python ML and AI Coding Standards');
    expect(output()).toContain('Fit preprocessing inside the training boundary');
    expect(output()).toContain('estimator.fit(x_train, y_train)');
    expect(output()).toContain('class FakeCompletionClient');

    const beforeCancelledLink = read();
    await session([
      { action: 'search' }, { searchTerm: id }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(beforeCancelledLink);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'search' }, { searchTerm: id }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    const linked = read();
    expect(linked.modules.map((record: any) => record.name)).toEqual([pythonId, unrelatedLink.name, id]);
    expect(linked.modules.find((record: any) => record.name === pythonId)).toEqual(pythonLink);
    expect(linked.modules.find((record: any) => record.name === unrelatedLink.name)).toEqual(unrelatedLink);
    expect(linked.custom).toEqual({ preserve: true });
    expect(linked.modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });
});
