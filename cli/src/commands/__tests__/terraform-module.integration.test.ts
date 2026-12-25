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
const id = 'coding-standards/terraform';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function terraformModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Terraform coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx terraform '));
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

  it('discovers synchronized provider-neutral metadata, full inventories, and exact recursive counts', () => {
    const module = terraformModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'terraform-standards', displayName: 'Terraform Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(module.metadata.augment?.language).toBeUndefined();
    expect(manifest.language).toBeUndefined();
    expect(manifest.augment.language).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    expect(manifest.tags).toEqual(expect.arrayContaining(['terraform', 'hcl', 'terraform-standards']));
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
      'README.md', 'module-interface/main.tf', 'module-interface/variables.tf',
      'module-interface/outputs.tf', 'module-interface/example.tfvars',
    ].sort());
    expect(metadata.files.documentation).toEqual(['README.md', 'CHANGELOG.md', 'sources.md']);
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

  it('lists and searches canonical identity, HCL, HashiCorp, Terraform, and manifest aliases', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Provider-neutral Terraform and HCL guidance');

    for (const query of [
      'Terraform', 'HashiCorp Terraform', 'HCL', 'terraform-standards', 'Terraform Standards', id,
      ' tErRaFoRm ', 'hashicorp configuration language',
    ]) {
      expect(moduleMatchesSearch(terraformModule(), query)).toBe(true);
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('Terraform Coding Standards');
    }
  });

  it('shows canonical README, rules, examples, and successful CLI validation', async () => {
    await showModuleCommand(id, 'README.md', { format: 'text' } as any);
    expect(output()).toContain('# Terraform Coding Standards');
    await showModuleCommand(id, 'rules/04-state-secrets-and-environments.md', { format: 'text' } as any);
    expect(output()).toContain('Assign state ownership');
    await showModuleCommand(id, 'examples/module-interface/main.tf', { format: 'text' } as any);
    expect(output()).toContain('required_version');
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
    expect(resolveModuleFilePath(modulePath, '../aws/module.json').path).toBeNull();
  });

  it('keeps examples static, provider-neutral, and placeholder-only', () => {
    const examples = ['examples/module-interface/main.tf', 'examples/module-interface/variables.tf',
      'examples/module-interface/outputs.tf', 'examples/module-interface/example.tfvars']
      .map(file => fs.readFileSync(path.join(modulePath, file), 'utf8')).join('\n');
    expect(examples).not.toMatch(/^\s*provider\s+"/m);
    expect(examples).not.toMatch(/^\s*resource\s+"/m);
    expect(examples).not.toMatch(/^\s*backend\s+"/m);
    expect(examples).not.toMatch(/-----BEGIN [A-Z ]*PRIVATE KEY-----/);
    expect(examples).not.toMatch(/\b\d{12}\b/);
    expect(examples).not.toMatch(/https?:\/\/[^\s"']+/i);
    expect(filesUnder(path.join(modulePath, 'examples')).some(file => /\.tfstate(?:\.backup)?$|\.tfplan$/i.test(file))).toBe(false);
  });

  it('browses every declared README, rule, and example as static text and manages links without losing project data', async () => {
    const assets = getGuiModuleAssets(terraformModule());
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/01-hcl-and-module-organization.md', 'rules/06-validation-testing-and-operations.md',
      'examples/README.md', 'examples/module-interface/main.tf', 'examples/module-interface/example.tfvars',
    ]));
    expect(assets).not.toContain('../aws/module.json');

    const answers: Record<string, unknown>[] = [
      { action: 'search' }, { searchTerm: 'HCL' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      ...assets.map(asset => ({ asset })),
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ];
    await session(answers);

    expect(output()).toContain('Manifest name: terraform-standards');
    expect(output()).toContain('Tags: terraform, hashicorp terraform');
    expect(output()).toContain('# Terraform Coding Standards');
    expect(output()).toContain('Assign state ownership');
    expect(output()).toContain('required_version');
    expect(output()).toContain('service_name = "sample-service"');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('Cancelled.');
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(fs.readdirSync(project)).not.toContain('.terraform');
  });

  it('handles empty or unmatched searches and fails closed for invalid GUI selections and assets', async () => {
    const before = fs.readFileSync(configPath, 'utf8');
    await session([
      { action: 'search' }, { searchTerm: '   ' },
      { action: 'search' }, { searchTerm: 'no-such-terraform-module' },
      { action: 'search' }, { searchTerm: 'Terraform' }, { linkNow: true }, { selectedModules: ['coding-standards/java'] },
      { action: 'browse-modules' }, { moduleId: id }, { asset: '../aws/README.md' },
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'examples/module-interface/missing.tf' },
      { action: 'browse-modules' }, { moduleId: 'unknown/canonical-id' },
      { action: 'exit' },
    ], true);
    const failureText = errors.mock.calls.flat().join('\n');
    expect(output()).toContain('Cancelled.');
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
