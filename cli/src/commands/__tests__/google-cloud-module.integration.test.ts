import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { guiCommand } from '../gui';
import { getGuiModuleAssets, manageModulesInteractive } from '../gui-module-manager';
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
const id = 'coding-standards/google-cloud';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function googleCloudModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Google Cloud coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx google cloud '));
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

  async function session(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void, allowErrors = false) {
    const prompt: InteractivePrompt = { prompt: jest.fn(async (questions: readonly unknown[]) => {
      inspect?.(questions as any[]);
      if (!answers.length) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }) };
    await guiCommand({ project }, prompt);
    expect(answers).toEqual([]);
    if (!allowErrors) expect(errors).not.toHaveBeenCalled();
  }

  it('discovers the cross-language module with synchronized inventories and exact counts', () => {
    const module = googleCloudModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'google-cloud-standards', displayName: 'Google Cloud Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(module.metadata.augment?.language).toBeUndefined();
    expect(manifest.language).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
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
    expect(metadata.files.examples.slice().sort()).toEqual([
      'README.md', 'iam/project-log-writer.tf', 'storage/private-object-ingest.tf',
    ].sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md']);
    expect(manifest.files.slice().sort()).toEqual(filesUnder(modulePath).sort());
    const count = calculateModuleCharacterCount(modulePath);
    expect(manifest.augment.characterCount).toBe(count);
    expect(metadata.characterCount).toBe(count);
    expect(fs.readFileSync(path.join(modulePath, 'README.md'), 'utf8'))
      .toContain(`The verified recursive character count is ${count.toLocaleString('en-US')} characters.`);
    for (const file of manifest.files) {
      const content = fs.readFileSync(path.join(modulePath, file), 'utf8');
      expect([...content].every(character => {
        const code = character.charCodeAt(0);
        return [9, 10, 13].includes(code) || (code >= 32 && code <= 126);
      })).toBe(true);
    }
  });

  it('lists and searches all requested aliases, mixed case, and surrounding whitespace', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Cross-language Google Cloud platform guidance');
  });

  it.each([
    'Google Cloud', 'Google Cloud Services', 'Google Cloud Platform', 'GCP', 'GCS', id,
    'google-cloud-standards', ' gOoGlE cLoUd SeRvIcEs ', '  gCs  ',
  ])('finds the same canonical module through CLI search for %s', async query => {
    expect(moduleMatchesSearch(googleCloudModule(), query)).toBe(true);
    await searchCommand(query, {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).toContain('Google Cloud Coding Standards');
  });

  it('handles empty and unmatched search terms without changing project state', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: '   ' },
      { action: 'search' }, { searchTerm: 'no-such-google-cloud-module' },
      { action: 'exit' },
    ]);
    expect(output()).toContain('Cancelled.');
    expect(output()).toContain('No modules found matching');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);
  });

  it('shows metadata, rules, examples, and successful validation through normal CLI commands', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('02-authentication-and-api-reliability.md');
    await showModuleCommand(id, 'rules/03-data-protection-and-network-boundaries.md', { format: 'text' } as any);
    expect(output()).toContain('VPC Service Controls');
    await showModuleCommand(id, 'examples/iam/project-log-writer.tf', { format: 'text' } as any);
    expect(output()).toContain('roles/logging.logWriter');
    await showModuleCommand(id, 'examples/storage/private-object-ingest.tf', { format: 'text' } as any);
    expect(output()).toContain('public_access_prevention');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata, a missing required README, and path traversal', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = path.join(project, 'fixture-module');
    fs.cpSync(modulePath, fixture, { recursive: true });
    fs.rmSync(path.join(fixture, 'README.md'));
    const missing = validateModuleStructure(fixture);
    expect(missing.valid).toBe(false);
    expect(missing.errors.join('\n')).toContain('README.md');
    expect(resolveModuleFilePath(modulePath, '../aws/module.json').path).toBeNull();
  });

  it('keeps Terraform examples static, placeholder-only, and scoped', () => {
    const logging = fs.readFileSync(path.join(modulePath, 'examples/iam/project-log-writer.tf'), 'utf8');
    expect(logging).toContain('google_project_iam_member');
    expect(logging).toContain('roles/logging.logWriter');
    expect(logging).not.toContain('google_project_iam_binding');
    const storage = fs.readFileSync(path.join(modulePath, 'examples/storage/private-object-ingest.tf'), 'utf8');
    expect(storage).toContain('uniform_bucket_level_access = true');
    expect(storage).toContain('public_access_prevention    = "enforced"');
    expect(storage).toContain('roles/storage.objectCreator');
    expect(storage).toContain('force_destroy               = false');
    expect(storage).toContain('prevent_destroy = true');
    const content = `${logging}\n${storage}`;
    expect(content).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    expect(content).not.toMatch(/\b\d{12}\b/);
    expect(content).not.toMatch(/https?:\/\/[^\s"']+/i);
  });

  it('browses static assets and independently manages links through the real GUI prompt seam', async () => {
    const assets = getGuiModuleAssets(googleCloudModule());
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/01-resource-hierarchy-and-iam.md',
      'rules/02-authentication-and-api-reliability.md', 'rules/06-operations-observability-and-cost.md',
      'examples/README.md', 'examples/iam/project-log-writer.tf', 'examples/storage/private-object-ingest.tf',
    ]));
    expect(assets).not.toContain('../aws/module.json');

    await session([
      { action: 'search' }, { searchTerm: 'GCS' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false },
      { action: 'search' }, { searchTerm: 'Google Cloud Services' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/01-resource-hierarchy-and-iam.md' },
      { asset: 'rules/02-authentication-and-api-reliability.md' },
      { asset: 'rules/03-data-protection-and-network-boundaries.md' },
      { asset: 'rules/04-resilience-and-recovery.md' }, { asset: 'rules/05-infrastructure-change-safety.md' },
      { asset: 'rules/06-operations-observability-and-cost.md' }, { asset: 'examples/README.md' },
      { asset: 'examples/iam/project-log-writer.tf' }, { asset: 'examples/storage/private-object-ingest.tf' },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const selection = questions.find(question => question.name === 'moduleId');
      if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
    });

    expect(output()).toContain('Manifest name: google-cloud-standards');
    expect(output()).toContain('Tags: google cloud, google cloud services');
    expect(output()).toContain('# Google Cloud Coding Standards');
    expect(output()).toContain('Application Default Credentials');
    expect(output()).toContain('roles/logging.logWriter');
    expect(output()).toContain('public_access_prevention');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
  });

  it('uses distinct canonical selections for duplicate display names', async () => {
    const module = googleCloudModule();
    const duplicate = { ...module, fullName: 'coding-standards/java', metadata: { ...module.metadata, name: 'java-standards' } };
    const answers: Record<string, unknown>[] = [{ selectedModules: [id, 'coding-standards/java'] }, { confirm: true }];
    const prompt: InteractivePrompt = { prompt: jest.fn(async () => answers.shift() as any) };
    await manageModulesInteractive([module, duplicate], project, prompt);
    expect(answers).toEqual([]);
    const questions = (prompt.prompt as jest.Mock).mock.calls[0][0] as any[];
    const checkbox = questions.find(question => question.name === 'selectedModules');
    expect(checkbox.choices.filter((choice: any) => choice.name.includes('Google Cloud Coding Standards'))
      .map((choice: any) => choice.value)).toEqual([id, 'coding-standards/java']);
    expect(read().modules.map((record: any) => record.name)).toEqual([sibling.name, id]);
    expect(errors).not.toHaveBeenCalled();
  });

  it('recovers from invalid selections, missing assets, traversal, and unlink dependency failure', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'gcs' }, { linkNow: true }, { selectedModules: ['coding-standards/typescript'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../aws/README.md' },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/storage/missing.tf' },
      { action: 'browse-modules' }, { moduleId: 'unknown/canonical-id' },
      { action: 'exit' },
    ];
    await guiCommand({ project }, { prompt: jest.fn(async () => answers.shift() as any) });
    expect(answers).toEqual([]);
    const failureText = errors.mock.calls.flat().join('\n');
    expect(failureText).toContain('Invalid module selection');
    expect(failureText).toContain('Asset is unavailable');
    expect(failureText).toContain('Module not found');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(before);

    const dependent = { ...sibling, dependencies: [id] };
    fs.writeFileSync(configPath, JSON.stringify({ modules: [dependent, { name: id, version: '1.0.0' }], custom: { preserve: true } }));
    const linkedBefore = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: 'gcs' }, { linkNow: true },
      { selectedModules: [] }, { confirm: true }, { action: 'exit' },
    ], undefined, true);
    expect(output()).toContain('0 succeeded, 1 failed');
    expect(errors.mock.calls.flat().join('\n')).toContain('dependent modules are still linked');
    expect(fs.readFileSync(configPath, 'utf8')).toBe(linkedBefore);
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
