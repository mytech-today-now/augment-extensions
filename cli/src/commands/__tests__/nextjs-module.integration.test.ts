import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import * as ts from 'typescript';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { linkModule } from '../link';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
import { unlinkModule } from '../unlink';
import { validateCommand } from '../validate';
import { refreshContextForHost } from '../../lib/context-refresh';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import {
  calculateModuleCharacterCount,
  discoverModules,
  findModule,
  moduleMatchesSearch,
  resolveModuleFilePath,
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
const id = 'coding-standards/nextjs';
const typescriptId = 'coding-standards/typescript';
const reactId = 'coding-standards/react';
const angularId = 'coding-standards/angular';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));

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

describe('Next.js coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nextjs standards '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    const typescript = selectedModule(typescriptId);
    const react = selectedModule(reactId);
    fs.writeFileSync(configPath, JSON.stringify({
      version: 'legacy',
      modules: [
        { name: typescriptId, version: typescript.metadata.version, pinnedAt: 'keep-typescript', custom: 1 },
        { name: reactId, version: react.metadata.version, pinnedAt: 'keep-react', custom: 2 },
        { name: 'domain-rules/security', version: '0.8.0', custom: 'preserve' },
      ],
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

  it('keeps canonical identity, compatibility, inventories, documentation, and recursive count synchronized', () => {
    const module = selectedModule(id);
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    const expectedFiles = [...manifest.files].sort();

    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(findModule(id)?.fullName).toBe(id);
    expect(module.metadata).toMatchObject({
      name: 'nextjs-standards', displayName: 'Next.js Coding Standards', version: '1.0.0',
      type: 'coding-standards', framework: 'nextjs',
      augment: { category: 'coding-standards', framework: 'nextjs' },
    });
    expect(metadata).toMatchObject({
      name: manifest.name, displayName: manifest.displayName, description: manifest.description,
      version: manifest.version, framework: 'nextjs', compatibility: manifest.compatibility,
    });
    expect(metadata.tags).toEqual(manifest.tags);
    expect(metadata.dependencies).toEqual(manifest.dependencies);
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
      ...metadata.files.documentation, ...metadata.files.metadata,
    ].sort()).toEqual(expectedFiles);
    expect(calculateModuleCharacterCount(modulePath)).toBe(manifest.augment.characterCount);

    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module), validateProjectAgnostic(modulePath)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
  });

  it('finds punctuation and case aliases exactly once without matching adjacent frameworks', async () => {
    const module = selectedModule(id);
    const discovered = discoverModules();
    expect([typescriptId, reactId, angularId].every(candidate => discovered.some(entry => entry.fullName === candidate))).toBe(true);

    for (const term of ['Next.js', 'NEXT.JS', 'NextJS', 'nextjs', 'next-js', 'nextjs-standards',
      'next.js-standards', 'app-router', 'pages-router']) {
      expect(moduleMatchesSearch(module, term)).toBe(true);
      expect(discovered.filter(candidate => moduleMatchesSearch(candidate, term)).map(candidate => candidate.fullName)).toEqual([id]);
      await searchCommand(term, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).not.toContain(`Module: ${typescriptId}`);
      expect(output()).not.toContain(`Module: ${reactId}`);
      expect(output()).not.toContain(`Module: ${angularId}`);
      log.mockClear();
    }

    expect(discovered.filter(candidate => moduleMatchesSearch(candidate, id)).map(candidate => candidate.fullName)).toEqual([id]);
    expect(moduleMatchesSearch(module, 'coding-standards/next')).toBe(false);
    await searchCommand(id, {});
    expect(output().match(/Module: coding-standards\/nextjs/g)).toHaveLength(1);
    expect(output()).not.toContain('Module: coding-standards/nextjs-');
    log.mockClear();
    await searchCommand('coding-standards/next', {});
    expect(output()).not.toContain(`Module: ${id}`);

    for (const unrelated of ['React', 'TypeScript', 'JavaScript', 'Angular']) {
      expect(moduleMatchesSearch(module, unrelated)).toBe(false);
      await searchCommand(unrelated, {});
      expect(output()).not.toContain(`Module: ${id}`);
      log.mockClear();
    }

    await listCommand({ json: true });
    expect(output()).toContain(id);
  });

  it('keeps blank searches safe and preserves the project configuration', async () => {
    const initial = read();

    await searchCommand('', {});
    expect(output()).toContain('Searching for: ""');
    expect(output()).toContain(`Module: ${id}`);
    log.mockClear();

    await searchCommand('   ', {});
    expect(output()).toContain('Searching for: "   "');
    expect(output()).toContain(`Module: ${id}`);
    expect(errors).not.toHaveBeenCalled();
    expect(read()).toEqual(initial);
  });

  it('rejects malformed, unsafe, and missing assets while allowing absent optional examples', () => {
    expect(validateModuleMetadata({ ...manifest, name: '', files: 'README.md' }).errors).toEqual(expect.arrayContaining([
      'Missing required field: name', 'files must be an array',
    ]));
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.md'] }).errors)
      .toContain('files[0] must stay within the module: ../outside.md');
    expect(resolveModuleFilePath(modulePath, '../react/module.json').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, '..\\..\\outside.json').path).toBeNull();
    expect(resolveModuleFilePath(modulePath, 'README.exe').path).toBeNull();

    const damagedRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nextjs damaged '));
    try {
      const damagedModule = path.join(damagedRoot, 'module');
      fs.cpSync(modulePath, damagedModule, { recursive: true });
      fs.rmSync(path.join(damagedModule, 'examples/validated-route.ts'));
      expect(validateModuleStructure(damagedModule).errors)
        .toContain('Declared file is missing or resolves outside the module: examples/validated-route.ts');

      fs.rmSync(damagedModule, { recursive: true, force: true });
      fs.cpSync(modulePath, damagedModule, { recursive: true });
      fs.writeFileSync(path.join(damagedModule, 'examples/undeclared.ts'), 'export {};\n');
      expect(filesUnder(damagedModule).sort()).not.toEqual([...manifest.files].sort());
      expect(getGuiModuleAssets({ ...selectedModule(id), path: damagedModule }))
        .not.toContain('examples/undeclared.ts');
    } finally {
      fs.rmSync(damagedRoot, { recursive: true, force: true });
    }

    const noExamplesRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nextjs no examples '));
    try {
      const noExamplesPath = path.join(noExamplesRoot, 'module');
      fs.cpSync(modulePath, noExamplesPath, { recursive: true });
      fs.rmSync(path.join(noExamplesPath, 'examples'), { recursive: true, force: true });
      const noExamplesManifest = JSON.parse(fs.readFileSync(path.join(noExamplesPath, 'module.json'), 'utf8'));
      noExamplesManifest.files = noExamplesManifest.files.filter((file: string) => !file.startsWith('examples/'));
      fs.writeFileSync(path.join(noExamplesPath, 'module.json'), JSON.stringify(noExamplesManifest));

      const noExamplesModule = { ...selectedModule(id), path: noExamplesPath };
      const assets = getGuiModuleAssets(noExamplesModule);
      expect(validateModuleStructure(noExamplesPath)).toMatchObject({ valid: true, errors: [] });
      expect(validateModuleStructure(noExamplesPath).warnings).toContain('Optional directory missing: examples/');
      expect(assets).toContain('README.md');
      expect(assets.some(asset => asset.startsWith('rules/'))).toBe(true);
      expect(assets.some(asset => asset.startsWith('examples/'))).toBe(false);
    } finally {
      fs.rmSync(noExamplesRoot, { recursive: true, force: true });
    }
  });

  it('parses all TypeScript and JSX examples without claiming Next.js compilation', () => {
    for (const file of manifest.files.filter((entry: string) => /^examples\/.*\.(tsx?|jsx?)$/.test(entry))) {
      const source = fs.readFileSync(path.join(modulePath, file), 'utf8');
      const result = ts.transpileModule(source, {
        fileName: file,
        reportDiagnostics: true,
        compilerOptions: {
          jsx: ts.JsxEmit.ReactJSX,
          module: ts.ModuleKind.ESNext,
          target: ts.ScriptTarget.ES2022,
        },
      });
      expect(result.diagnostics?.filter(diagnostic => diagnostic.category === ts.DiagnosticCategory.Error))
        .toEqual([]);
    }
  });

  it('shows canonical README, rule, and example assets and validates through the CLI command', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text', noCache: true });
    expect(output()).toContain('# Next.js Coding Standards');
    log.mockClear();

    await showModuleCommand(id, 'rules/04-routes-actions-and-errors.md', { format: 'text', noCache: true });
    expect(output()).toContain('Treat every route handler, API route, and Server Action as a request boundary.');
    log.mockClear();

    await showModuleCommand(id, 'examples/validated-route.ts', { format: 'text', noCache: true });
    expect(output()).toContain('export function GET(request: Request): Response');
    log.mockClear();

    await validateCommand(id);
    expect(output()).toContain('Validation passed with warnings');
    expect(output()).toContain('Character count matches declaration');
  });

  it('selects explicit Next.js guidance but not from generic JavaScript or TypeScript suffixes', () => {
    const contextProject = fs.mkdtempSync(path.join(os.tmpdir(), 'augx nextjs context '));
    try {
      fs.mkdirSync(path.join(contextProject, '.augment'));
      const linked = [id, reactId, typescriptId].map(canonicalId => ({
        name: canonicalId,
        version: selectedModule(canonicalId).metadata.version,
      }));
      fs.writeFileSync(path.join(contextProject, '.augment', 'extensions.json'), JSON.stringify({ modules: linked }));
      const stateDirectory = path.join(contextProject, 'state');

      const explicit = refreshContextForHost('codex', {
        session_id: 'nextjs-explicit-term',
        cwd: contextProject,
        hook_event_name: 'UserPromptSubmit',
        prompt: 'Review Next.js App Router server component routing behavior.',
      }, { stateDirectory });
      expect(explicit.modules.map(module => module.id)).toContain(id);

      const expectedExisting: Record<string, string[]> = {
        '.js': [],
        '.jsx': [reactId],
        '.ts': [typescriptId],
        '.tsx': [reactId, typescriptId],
      };
      for (const [extension, expected] of Object.entries(expectedExisting)) {
        const result = refreshContextForHost('codex', {
          session_id: `generic-source-${extension}`,
          cwd: contextProject,
          hook_event_name: 'UserPromptSubmit',
          prompt: `Review src/page${extension}`,
        }, { stateDirectory });
        const selectedIds = result.modules.map(module => module.id);
        expect(selectedIds).not.toContain(id);
        for (const existingId of expected) expect(selectedIds).toContain(existingId);
      }
    } finally {
      fs.rmSync(contextProject, { recursive: true, force: true });
    }
  });

  it('browses Next.js details, README, rules, and examples as static GUI content', async () => {
    const assets = getGuiModuleAssets(selectedModule(id));
    let categoryChoices: string[] = [];
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/03-rendering-data-and-caching.md', 'rules/05-security-and-trust-boundaries.md',
      'examples/README.md', 'examples/server-page.tsx', 'examples/bounded-filter.tsx',
      'examples/validated-route.ts', 'examples/loading.tsx', 'examples/error.tsx',
    ]));
    expect(assets.every(asset => manifest.files.includes(asset))).toBe(true);

    await session([
      { action: 'browse-coding-standards' }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/05-security-and-trust-boundaries.md' },
      { asset: 'examples/README.md' }, { asset: 'examples/validated-route.ts' },
      { asset: 'examples/loading.tsx' }, { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const moduleQuestion = questions.find(question => question.name === 'moduleId');
      if (moduleQuestion) categoryChoices = moduleQuestion.choices.map((choice: any) => choice.value);
    });

    expect(categoryChoices).toEqual(expect.arrayContaining([id, typescriptId, reactId, angularId]));
    expect(output()).toContain('ID: coding-standards/nextjs');
    expect(output()).toContain('Manifest name: nextjs-standards');
    expect(output()).toContain('Available version: 1.0.0');
    expect(output()).toContain(`Purpose: ${manifest.description}`);
    expect(output()).toContain('# Next.js Coding Standards');
    expect(output()).toContain('Treat the browser, request fields, route parameters, cookies, headers, form bodies, external responses, and user-generated content as untrusted.');
    expect(output()).toContain('export function GET(request: Request): Response');
    expect(output()).toContain('role="status"');
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('cancels, links, repeats, and unlinks through the GUI while preserving unrelated project state', async () => {
    const initial = read();

    await session([
      { action: 'search' }, { searchTerm: 'nextjs-standards' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false }, { action: 'exit' },
    ]);
    expect(read()).toEqual(initial);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'search' }, { searchTerm: 'Next.js' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: true }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([typescriptId, reactId, 'domain-rules/security', id]);
    expect(read().modules[0]).toEqual(initial.modules[0]);
    expect(read().modules[1]).toEqual(initial.modules[1]);
    expect(read().modules[2]).toEqual(initial.modules[2]);
    expect(read().settings).toEqual({ keep: true });
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);

    await linkModule(id, {}, project);
    expect(read().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    await showModuleCommand(id, 'examples/validated-route.ts', { format: 'text', noCache: true });
    expect(output()).toContain('Invalid query.');

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.some((record: any) => record.name === id)).toBe(true);
    expect(output()).toContain('Cancelled.');

    await session([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' },
    ]);
    expect(read().modules.map((record: any) => record.name)).toEqual([typescriptId, reactId, 'domain-rules/security']);
    expect(read().modules[0]).toEqual(initial.modules[0]);
    expect(read().modules[1]).toEqual(initial.modules[1]);
    expect(read().modules[2]).toEqual(initial.modules[2]);
    expect(read().settings).toEqual({ keep: true });

    await unlinkModule(id, {}, project);
    await unlinkModule(id, {}, project);
    expect(read().modules).toEqual(initial.modules);
  });

  it('keeps generated catalogs, curated catalogs, indexes, and specifications in sync', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli', 'MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    const index = fs.readFileSync(path.join(repository, 'openspec', 'specs', 'coding-standards', 'README.md'), 'utf8');
    const guiSpecPath = path.join(repository, 'openspec', 'specs', 'terminal-manager', 'spec.md');
    const guiDeltaPath = path.join(repository, 'openspec', 'changes', 'add-nextjs-coding-standards', 'specs', 'terminal-manager', 'spec.md');
    const contextSpecPath = path.join(repository, 'openspec', 'specs', 'automatic-module-context', 'spec.md');
    const contextDeltaPath = path.join(repository, 'openspec', 'changes', 'add-nextjs-coding-standards', 'specs', 'automatic-module-context', 'spec.md');
    const guiSpec = fs.readFileSync(guiSpecPath, 'utf8');
    const contextSpec = fs.readFileSync(contextSpecPath, 'utf8');
    const effectiveGuiSpec = guiSpec.includes(`\`${id}\``) ? guiSpec : fs.readFileSync(guiDeltaPath, 'utf8');
    const effectiveContextSpec = contextSpec.includes('selecting Next.js guidance') ? contextSpec : fs.readFileSync(contextDeltaPath, 'utf8');

    expect(cliCatalog).toBe(generated);
    expect(generated).toContain(`\`${id}\``);
    expect(curatedCatalog).toContain(`\`${id}\``);
    expect(index).toContain('[Next.js Coding Standards](./nextjs/spec.md)');
    expect(effectiveGuiSpec).toContain(`\`${id}\``);
    expect(effectiveContextSpec).toContain('selecting Next.js guidance');
  });
});
