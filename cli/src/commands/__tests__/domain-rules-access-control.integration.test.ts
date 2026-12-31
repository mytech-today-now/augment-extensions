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
import { generateModulesCatalog } from '../../utils/modules-catalog';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'domain-rules/access-control';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };
const compactText = (value: string) => value.replace(/[\s·]+/g, '');

function accessControlModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error('Missing module: ' + id);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => entry.name + '/' + file)
    : [entry.name]);
}

describe('Access Control domain guidance integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const originalConfig = () => ({
    version: 'legacy', modules: [sibling], settings: { custom: true }, custom: { preserve: true },
  });
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx access control '));
    fs.mkdirSync(path.join(project, '.augment'));
    configPath = path.join(project, '.augment', 'extensions.json');
    fs.writeFileSync(configPath, JSON.stringify(originalConfig()));
    log = jest.spyOn(console, 'log').mockImplementation(() => undefined);
    errors = jest.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  afterEach(() => {
    process.chdir(repository);
    log.mockRestore();
    errors.mockRestore();
    fs.rmSync(project, { recursive: true, force: true });
  });

  async function session(
    answers: Record<string, unknown>[],
    allowErrors = false,
    observe?: (questions: any[]) => void,
  ) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async questions => {
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      observe?.(questions as any[]);
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers one canonical module with synchronized metadata, full inventory, and exact count', () => {
    const module = accessControlModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);
    expect(module.fullName).toBe(id);
    expect(module.metadata).toMatchObject({
      name: 'access-control',
      displayName: 'Access Control and Authorization Guidance',
      version: '1.0.0',
      type: 'domain-rules',
      augment: { priority: 'high', category: 'domain-rules', autoLoad: false },
    });
    expect(manifest.compatibility).toEqual({ augmentMinVersion: '1.0.0' });
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.installation).toEqual({ required: false, dependencies: [] });
    expect(manifest.tags).toEqual(expect.arrayContaining([
      'access control', 'authorization', 'authorization threat modeling', 'RBAC', 'ABAC',
      'ReBAC', 'zero trust', 'session management', 'token binding', 'DPoP', 'mutual TLS',
    ]));

    const projectAgnostic = validateProjectAgnostic(modulePath);
    for (const check of [
      validateModuleMetadata(manifest),
      validateModuleStructure(modulePath),
      validateModuleCategory(module),
      validateModuleDocumentation(module),
      projectAgnostic,
    ]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags', 'dependencies', 'compatibility']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual(module.examples.slice().sort());
    expect(metadata.files.documentation.slice().sort()).toEqual(['CHANGELOG.md', 'README.md', 'sources.md'].sort());
    expect(metadata.guiAssets.slice().sort()).toEqual(manifest.guiAssets.slice().sort());
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    expect(new Set(manifest.files).size).toBe(manifest.files.length);

    const count = calculateModuleCharacterCount(modulePath);
    expect(count).toBeLessThan(50000);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'VERSION'), 'utf8').trim()).toBe(manifest.version);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain('The verified recursive character count is ' + count.toLocaleString('en-US') + ' characters.');

    const sources = fs.readFileSync(path.join(modulePath, 'sources.md'), 'utf8');
    expect(sources).toContain('checked on 2026-12-31');
    for (const source of [
      'https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html',
      'https://csrc.nist.gov/pubs/sp/800/162/upd2/final',
      'https://pages.nist.gov/800-63-4/sp800-63b/session/',
      'https://datatracker.ietf.org/doc/html/rfc9700',
      'https://datatracker.ietf.org/doc/html/rfc8705',
      'https://datatracker.ietf.org/doc/html/rfc9449',
    ]) expect(sources).toContain(source);
    for (const file of manifest.files) {
      expect(fs.readFileSync(path.join(modulePath, file), 'utf8')).not.toContain(String.fromCharCode(0x2014));
    }
    expect(fs.readFileSync(path.join(modulePath, 'examples/threat-model-tenant-notes.md'), 'utf8'))
      .toContain('Teaching example only');
    expect(fs.readFileSync(path.join(modulePath, 'examples/authorization-test-matrix.md'), 'utf8'))
      .toContain('Cross-tenant');
    const operationsRule = fs.readFileSync(path.join(modulePath, 'rules/06-enforcement-testing-and-operations.md'), 'utf8');
    for (const boundary of [
      'Missing, stale, conflicting, or client-controlled',
      'Expired, logged-out, invalidated, revoked',
      'Role assignment, role removal, ownership transfer',
      'Stale cached grants',
      'mismatched DPoP or certificate binding',
    ]) expect(operationsRule).toContain(boundary);
    const tokenRule = fs.readFileSync(path.join(modulePath, 'rules/05-token-security-and-binding.md'), 'utf8');
    for (const approach of ['Demonstrating Proof of Possession (DPoP)', 'Mutual-TLS certificate-bound access tokens', 'compromised client or key holder']) {
      expect(tokenRule).toContain(approach);
    }
  });

  it('finds focused authorization aliases without absorbing neighboring security or platform searches', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain(manifest.description);

    for (const query of [
      'Access Control', 'access-control', 'authorization', 'authorization design',
      'authorization threat modeling', 'RBAC', 'ABAC', 'ReBAC', 'zero trust',
      'session management', 'session binding', 'OAuth token binding', 'token binding',
      'DPoP', 'mutual TLS', id,
    ]) {
      expect(moduleMatchesSearch(accessControlModule(), query)).toBe(true);
      const start = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(start).flat().join('\n');
      expect(result.split('Module: ' + id).length - 1).toBe(1);
    }

    for (const [query, neighboringId] of [
      ['security', 'domain-rules/security'],
      ['API design', 'domain-rules/api-design'],
      ['database', 'domain-rules/database'],
      ['PostgreSQL', 'domain-rules/postgresql'],
      ['Supabase', 'domain-rules/supabase'],
    ]) {
      expect(moduleMatchesSearch(accessControlModule(), query)).toBe(false);
      const start = log.mock.calls.length;
      await searchCommand(query, {});
      const result = log.mock.calls.slice(start).flat().join('\n');
      expect(result).toContain('Module: ' + neighboringId);
      expect(result).not.toContain('Module: ' + id);
    }
  });

  it('shows the README, rules, examples, and successful CLI validation', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Access Control and Authorization Guidance');
    await showModuleCommand(id, 'rules/01-authorization-foundations-and-policy-design.md', { format: 'text' } as any);
    expect(output()).toContain('Deny by default');
    await showModuleCommand(id, 'examples/policy-decision-table.md', { format: 'text' } as any);
    expect(output()).toContain('Static example');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('keeps generated and maintained catalogs synchronized with this domain module', () => {
    const generated = generateModulesCatalog();
    const cliCatalog = fs.readFileSync(path.join(repository, 'cli/MODULES.md'), 'utf8').replace(/\r\n/g, '\n');
    const curatedCatalog = fs.readFileSync(path.join(repository, 'modules.md'), 'utf8');
    for (const catalog of [cliCatalog, generated, curatedCatalog]) {
      expect(catalog.split('- **Module**: `' + id + '`').length - 1).toBe(1);
      expect(catalog).toContain(id);
      expect(catalog).toContain(manifest.augment.characterCount.toLocaleString('en-US'));
    }
  });

  it('rejects malformed or mismatched metadata, missing files, undeclared files, and unsafe paths', () => {
    const malformed = validateModuleMetadata({ ...manifest, name: '', tags: 'authorization' });
    expect(malformed.valid).toBe(false);
    expect(malformed.errors.length).toBeGreaterThan(0);
    expect(validateModuleMetadata({ ...manifest, files: ['../outside.txt'] }).valid).toBe(false);
    expect(resolveModuleFilePath(modulePath, '../database/README.md').path).toBeNull();

    const module = accessControlModule();
    const categoryMismatch = {
      ...module,
      metadata: { ...module.metadata, type: 'coding-standards' },
    } as typeof module;
    expect(validateModuleCategory(categoryMismatch).valid).toBe(false);

    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    const missingFile = manifest.files.find((file: string) => file.startsWith('rules/'));
    fs.rmSync(path.join(fixture, missingFile));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain(missingFile);

    fs.writeFileSync(path.join(fixture, 'undeclared.txt'), 'synthetic fixture only');
    expect(filesUnder(fixture).sort()).not.toEqual(manifest.files.slice().sort());
  });

  it('browses every declared asset as static text and preserves links and settings through confirmed GUI management', async () => {
    const module = accessControlModule();
    const assets = getGuiModuleAssets(module);
    expect(assets.slice().sort()).toEqual(manifest.guiAssets.slice().sort());
    const before = fs.readFileSync(configPath, 'utf8');
    const configsSeen: any[] = [];
    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: id }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] },
      { asset: 'back' }, { action: 'exit' },
    ];
    let moduleChoiceCount = 0;
    await session(answers, false, questions => {
      const selector = questions.find(question => question.name === 'moduleId');
      if (selector) moduleChoiceCount = selector.choices.filter((choice: any) => choice.value === id).length;
      if (questions[0]?.name === 'asset') configsSeen.push(read());
    });

    const shown = compactText(output());
    expect(moduleChoiceCount).toBe(1);
    expect(output()).toContain('Manifest name: access-control');
    expect(output()).toContain('Purpose: ' + manifest.description);
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Cancelled.');
    expect(configsSeen.some(config => config.modules.some((record: any) => record.name === id))).toBe(true);
    for (const asset of assets) {
      const content = fs.readFileSync(path.join(modulePath, asset), 'utf8');
      expect(shown).toContain(compactText(content).slice(0, 80));
    }
    expect(read()).toEqual(JSON.parse(before));
    expect(read().modules).toEqual([sibling]);
    expect(read().settings).toEqual({ custom: true });
    expect(read().custom).toEqual({ preserve: true });
  });
});
