import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { listCommand } from '../list';
import { searchCommand } from '../search';
import { showModuleCommand } from '../show';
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
  validateProjectAgnostic,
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
const id = 'coding-standards/ansible';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/python', version: '1.0.0', pinnedAt: 'preserved', custom: 7 };

function ansibleModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Ansible coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx ansible '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment/extensions.json');
    fs.writeFileSync(configPath, JSON.stringify({ version: 'legacy', modules: [sibling], custom: { preserve: true } }));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(answers: Record<string, unknown>[], allowErrors = false) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => {
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with synchronized metadata, complete assets, and an exact recursive count', () => {
    const module = ansibleModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.metadata).toMatchObject({
      name: 'ansible-standards', displayName: 'Ansible Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.tags).toEqual(expect.arrayContaining(['ansible', 'ansible-core', 'ansible-standards', 'ansible roles']));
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
    expect(metadata.files.examples.slice().sort()).toEqual(manifest.files
      .filter((file: string) => file.startsWith('examples/')).map((file: string) => file.slice('examples/'.length)).sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md', 'sources.md']);
    expect(manifest.guiAssets).toEqual(['sources.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`## Character Count: ${count.toLocaleString('en-US')} characters`);
    for (const file of manifest.files) expect(fs.statSync(path.join(modulePath, file)).isFile()).toBe(true);
  });

  it('lists and searches Ansible aliases without matching unrelated standards', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Project-agnostic Ansible automation guidance');

    for (const query of ['Ansible', 'ansible-core', 'ansible-standards', 'ansible playbooks', 'ansible roles', id, ' ANSIBLE ']) {
      expect(moduleMatchesSearch(ansibleModule(), query)).toBe(true);
      log.mockClear();
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('Ansible Coding Standards');
      expect(output().split(`Module: ${id}`).length - 1).toBe(1);
    }

    for (const query of ['Terraform', 'Python', 'Kubernetes', 'cloud provider', 'ansible-unrelated-no-match']) {
      expect(moduleMatchesSearch(ansibleModule(), query)).toBe(false);
      log.mockClear();
      await searchCommand(query, {});
      expect(output()).not.toContain(`Module: ${id}`);
    }
  });

  it('shows README, rules, sources, examples, and successful CLI validation', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Ansible Coding Standards');
    await showModuleCommand(id, 'rules/06-secrets-security-and-provenance.md', { format: 'text' } as any);
    expect(output()).toContain('Ansible Vault');
    await showModuleCommand(id, 'sources.md', { format: 'text' } as any);
    expect(output()).toContain('Official Ansible documentation was checked on 2026-12-20');
    await showModuleCommand(id, 'examples/roles/service_config/tasks/main.yml', { format: 'text' } as any);
    expect(output()).toContain('ansible.builtin.template');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, missing declared assets, and traversal paths', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'sources.md'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('sources.md');
    expect(resolveModuleFilePath(modulePath, '../python/module.json').path).toBeNull();
  });

  it('keeps static examples free of credentials and live targets', () => {
    const exampleFiles = filesUnder(path.join(modulePath, 'examples'));
    const examples = exampleFiles.map(file => fs.readFileSync(path.join(modulePath, 'examples', file), 'utf8')).join('\n');
    expect(examples).toContain('192.0.2.10');
    expect(examples).toContain('api.example.invalid');
    expect(examples).toContain('no_log: true');
    expect(examples).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    expect(examples).not.toMatch(/\b(?:AKIA|ASIA)[A-Z0-9]{16}\b/);
    expect(examples).not.toMatch(/\b(?:password|token|secret):\s*["']?(?!\{)[A-Za-z0-9/_+=-]{12,}/i);
    expect(exampleFiles.some(file => /(?:vault-password|\.vault-pass|known_hosts)/i.test(file))).toBe(false);
  });

  it('browses every declared asset as static text and preserves project state through link, cancel, and unlink', async () => {
    const assets = getGuiModuleAssets(ansibleModule());
    const expectedAssets = manifest.files.filter((file: string) => file === 'README.md' || file === 'sources.md' || /^(rules|examples)\//.test(file)).sort();
    expect(assets).toEqual(expectedAssets);
    expect(assets).toContain('sources.md');
    expect(assets).toContain('examples/roles/service_config/tasks/main.yml');

    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'ansible-standards' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers);

    expect(output()).toContain('Manifest name: ansible-standards');
    expect(output()).toContain('# Ansible Coding Standards');
    expect(output()).toContain('Official Ansible documentation was checked on 2026-12-20');
    expect(output()).toContain('ansible.builtin.template');
    expect(output()).toContain('vault_api_token');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('Cancelled.');
    expect(read()).toEqual({ version: 'legacy', modules: [sibling], custom: { preserve: true } });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('fails closed for invalid selections and unavailable GUI assets without writing project configuration', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: 'unrelated-ansible-module' },
      { action: 'search' }, { searchTerm: 'Ansible' }, { linkNow: true }, { selectedModules: ['coding-standards/python'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../python/README.md' },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/missing.yml' },
      { action: 'browse-modules' }, { moduleId: 'unknown/canonical-id' },
      { action: 'exit' },
    ], true);
    const failureText = errors.mock.calls.flat().join('\n');
    expect(output()).toContain('No modules found matching');
    expect(failureText).toContain('Invalid module selection');
    expect(failureText).toContain('Asset is unavailable');
    expect(failureText).toContain('Module not found');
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
