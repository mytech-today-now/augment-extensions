import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
} from '../../utils/module-system';
import { validateModuleDocumentation } from '../../utils/documentation-validator';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'domain-rules/ai-development';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/typescript', version: '2.1.0', pinnedAt: 'keep-pin', custom: { keep: true } };
const unavailable = { name: 'domain-rules/private-extension', version: '4.2.0', ownerField: 'keep-unknown' };

function aiDevelopmentModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('AI Development domain rules integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');
  const originalConfig = () => ({
    version: 'legacy-format',
    modules: [sibling, unavailable],
    settings: { preserve: true, unrelated: ['leave', 'alone'] },
    customRootField: { preserve: 'exactly' },
  });

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx ai development '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalConfig()));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(
    answers: Record<string, unknown>[],
    inspect?: (questions: any[]) => void,
    allowErrors = false,
  ) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers the canonical domain module with synchronized metadata, assets, and exact counts', () => {
    const module = aiDevelopmentModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'ai-development', displayName: 'AI Development', version: '1.0.0', type: 'domain-rules',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(manifest.language).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.installation).toEqual({ required: false, dependencies: [] });
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(new Set(manifest.tags).size).toBe(manifest.tags.length);
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual([
      'README.md', 'rag-reference/README.md', 'rag-reference/data/evaluation.jsonl',
      'rag-reference/data/knowledge.jsonl', 'rag-reference/rag_reference.py',
      'rag-reference/requirements.txt', 'rag-reference/test_rag_reference.py',
    ].sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);
    const readme = fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8');
    for (const framework of ['LangChain', 'LlamaIndex', 'Haystack', 'Semantic Kernel']) {
      expect(readme).toContain(framework);
    }
    expect(readme).toContain('LangChain, LlamaIndex, Haystack, and Semantic Kernel are optional');
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect(content).not.toContain('\u2014');
      expect([...content].every(character => {
        const code = character.charCodeAt(0);
        return [9, 10, 13].includes(code) || (code >= 32 && code <= 126);
      })).toBe(true);
    }
    expect(module.rules).toHaveLength(8);
  });

  it('lists the canonical ID and resolves each requested alias case-insensitively', async () => {
    const aliases = [
      'ai-development', 'ai development', 'rag', 'retrieval-augmented-generation',
      'huggingface', 'hugging face', 'transformers', 'embeddings', 'vector-store', 'llm',
      '  HuGgInG FaCe  ',
    ];
    const module = aiDevelopmentModule();
    await listCommand({});
    expect(output()).toContain(id);
    for (const alias of aliases) {
      log.mockClear();
      expect(moduleMatchesSearch(module, alias)).toBe(true);
      await searchCommand(alias, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('AI Development');
    }
  });

  it('shows guidance, validates the canonical ID, and retains a single discoverable module', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'domain-rules' });
    expect(shown.rules).toContain('04-huggingface-ecosystem.md');
    expect(shown.rules).toContain('08-project-organization-testing-and-observability.md');
    await showModuleCommand(id, 'rules/03-retrieval-prompting-and-grounded-generation.md', { format: 'text' } as any);
    expect(output()).toContain('Tell the model to answer only from supplied evidence');
    await showModuleCommand(id, 'examples/rag-reference/rag_reference.py', { format: 'text' } as any);
    expect(output()).toContain('class ToyHashEmbedder');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
    expect(resolveModuleFilePath(modulePath, '../security/README.md').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'examples/rag-reference/missing.py').path).toBeNull();
  });

  it('exposes all rule and example assets through GUI search and details, then persists link state across a restart', async () => {
    const assets = getGuiModuleAssets(aiDevelopmentModule());
    const expectedAssets = manifest.files.filter((file: string) => file === 'README.md'
      || /^(rules|examples|templates|schemas|scripts)\//.test(file)
      || file === 'runtime/contracts.d.ts').sort();
    expect(assets).toEqual(expectedAssets);
    expect(assets).toContain('rules/08-project-organization-testing-and-observability.md');
    expect(assets).toContain('examples/rag-reference/rag_reference.py');
    expect(assets).toContain('examples/rag-reference/data/evaluation.jsonl');

    await session([
      { action: 'search' }, { searchTerm: 'Hugging Face' }, { linkNow: true },
      { selectedModules: ['coding-standards/python'] },
      { action: 'search' }, { searchTerm: 'Hugging Face' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true },
      { action: 'browse-modules' }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/04-huggingface-ecosystem.md' },
      { asset: 'examples/README.md' }, { asset: 'examples/rag-reference/README.md' },
      { asset: 'examples/rag-reference/rag_reference.py' }, { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const menu = questions.find(question => question.name === 'action');
      if (menu) expect(menu.choices.map((choice: any) => choice.name)).toEqual(expect.arrayContaining([
        'Link / Unlink Modules', 'Search Modules', 'Browse Module Details and Usage',
      ]));
      const selection = questions.find(question => question.name === 'selectedModules');
      if (selection && selection.choices.some((choice: any) => choice.value === id)) {
        expect(selection.choices.map((choice: any) => choice.value)).toEqual([id]);
      }
    }, true);

    const afterLink = read();
    expect(afterLink.modules.find((record: any) => record.name === id)).toMatchObject({
      name: id, version: '1.0.0', type: 'domain-rules', description: manifest.description,
    });
    expect(afterLink.modules).toContainEqual(sibling);
    expect(afterLink.modules).toContainEqual(unavailable);
    expect(afterLink.settings).toEqual(originalConfig().settings);
    expect(afterLink.customRootField).toEqual(originalConfig().customRootField);
    expect(output()).toContain('Manifest name: ai-development');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain('Characters: ');
    expect(output()).toContain('Tags: ai-development, ai development');
    expect(output()).toContain('# AI Development');
    expect(output()).toContain('class ToyHashEmbedder');
    expect(errors.mock.calls.flat().join('\n')).toContain('Invalid module selection');

    log.mockClear();
    errors.mockClear();
    await session([
      { action: 'search' }, { searchTerm: 'ai development' }, { linkNow: false },
      { viewDetails: true }, { moduleId: id }, { asset: 'README.md' },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ]);
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('No changes made.');
    expect(output()).toContain('Cancelled.');
    expect(read().modules).toEqual([sibling, unavailable]);
    expect(read().settings).toEqual(originalConfig().settings);
    expect(read().customRootField).toEqual(originalConfig().customRootField);
  });

  it('keeps the GUI recoverable when an unlink is blocked by a dependent module', async () => {
    const dependent = { name: 'domain-rules/private-dependent', version: '1.0.0', dependencies: [id] };
    fs.writeFileSync(configPath, JSON.stringify({
      ...originalConfig(), modules: [sibling, unavailable, { name: id, version: '1.0.0' }, dependent],
    }));
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: 'rag' }, { linkNow: false },
      { viewDetails: true }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ], undefined, true);
    expect(output()).toContain('0 succeeded, 1 failed');
    expect(errors.mock.calls.flat().join('\n')).toContain('dependent modules are still linked');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('fails closed on malformed project configuration without overwriting it', async () => {
    const malformed = '{invalid-json';
    fs.writeFileSync(configPath, malformed);
    const previousExitCode = process.exitCode;
    try {
      await guiCommand({ project }, { prompt: jest.fn() });
      expect(process.exitCode).toBe(1);
      expect(errors.mock.calls.flat().join('\n')).toContain('Invalid extensions configuration');
      expect(fs.readFileSync(configPath, 'utf8')).toBe(malformed);
    } finally {
      process.exitCode = previousExitCode;
    }
  });
});
