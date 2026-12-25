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
const id = 'coding-standards/azure';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function azureModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('Azure coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx azure '));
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

  it('discovers the canonical cross-language module with synchronized inventories and exact counts', () => {
    const module = azureModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'azure-standards', displayName: 'Azure Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(module.metadata.augment?.language).toBeUndefined();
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
      'README.md', 'arm/secure-storage-account.json', 'authorization/workload-blob-reader.role.json',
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

  it('lists the canonical Azure module through the normal CLI command', async () => {
    await listCommand({});
    expect(output()).toContain(id);
    expect(output()).toContain('Cross-language Azure guidance');
  });

  it.each([
    'Azure', 'Microsoft Azure', 'azure-standards', id, 'Azure SDK', 'Azure RBAC', 'Azure security',
    'Microsoft Entra', 'managed identities', 'Key Vault', 'Bicep', 'ARM templates', 'Azure Monitor',
    'well-architected', 'cloud resilience', 'cost management',
  ])('finds the canonical module through CLI search for %s', async query => {
    expect(moduleMatchesSearch(azureModule(), query)).toBe(true);
    await searchCommand(query, {});
    expect(output()).toContain(`Module: ${id}`);
    expect(output()).toContain('Azure Coding Standards');
  });

  it('does not match an undeclared search term', async () => {
    expect(moduleMatchesSearch(azureModule(), 'no-such-azure-capability')).toBe(false);
    await searchCommand('no-such-azure-capability', {});
    expect(output()).toContain('No modules found matching your search.');
  });

  it('shows canonical metadata, rules, examples, and successful validation', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('02-managed-identities-and-sdk-reliability.md');
    await showModuleCommand(id, 'examples/authorization/workload-blob-reader.role.json', { format: 'text' } as any);
    expect(output()).toContain('Microsoft.Storage/storageAccounts/blobServices/containers/blobs/read');
    await showModuleCommand(id, 'examples/arm/secure-storage-account.json', { format: 'text' } as any);
    expect(output()).toContain('allowSharedKeyAccess');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata and a missing module manifest', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx azure missing '));
    try {
      expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('keeps the role and ARM examples static, parseable, placeholder-only, and secure by default', () => {
    const role = JSON.parse(fs.readFileSync(path.join(modulePath, 'examples/authorization/workload-blob-reader.role.json'), 'utf8'));
    expect(role).toMatchObject({
      IsCustom: true,
      Actions: [],
      NotActions: [],
      DataActions: ['Microsoft.Storage/storageAccounts/blobServices/containers/blobs/read'],
      NotDataActions: [],
      AssignableScopes: ['/subscriptions/<SUBSCRIPTION_ID>/resourceGroups/<RESOURCE_GROUP>'],
    });
    expect(role.Id).toBe('<ROLE_DEFINITION_GUID>');
    const template = JSON.parse(fs.readFileSync(path.join(modulePath, 'examples/arm/secure-storage-account.json'), 'utf8'));
    const account = template.resources[0];
    expect(account).toMatchObject({
      type: 'Microsoft.Storage/storageAccounts',
      apiVersion: '2026-09-01',
      kind: 'StorageV2',
      sku: { name: 'Standard_LRS' },
      properties: {
        allowBlobPublicAccess: false,
        allowSharedKeyAccess: false,
        minimumTlsVersion: 'TLS1_2',
        publicNetworkAccess: 'Disabled',
        supportsHttpsTrafficOnly: true,
        networkAcls: { bypass: 'None', defaultAction: 'Deny', ipRules: [], virtualNetworkRules: [] },
      },
    });
    expect(account.name).toBe("[parameters('storageAccountName')]");
    expect(account.location).toBe("[parameters('location')]");
    expect(template.parameters.storageAccountName.defaultValue).toBeUndefined();
    expect(template.parameters.location.defaultValue).toBeUndefined();
    const content = JSON.stringify([role, template]);
    expect(content).toContain('<SUBSCRIPTION_ID>');
    expect(content).not.toMatch(/\b\d{12}\b/);
    expect(content).not.toMatch(/\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i);
    expect(content).not.toMatch(/https?:\/\/(?!schema\.management\.azure\.com)[^\s"']+/i);
  });

  it('browses static Azure guidance and independently manages links through the real prompt seam', async () => {
    const assets = getGuiModuleAssets(azureModule());
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/01-identity-and-authorization.md',
      'rules/02-managed-identities-and-sdk-reliability.md', 'rules/06-observability-cost-and-verification.md',
      'examples/authorization/workload-blob-reader.role.json', 'examples/arm/secure-storage-account.json',
    ]));

    await session([
      { action: 'search' }, { searchTerm: 'Azure' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false },
      { action: 'search' }, { searchTerm: 'Microsoft Azure' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/01-identity-and-authorization.md' },
      { asset: 'rules/02-managed-identities-and-sdk-reliability.md' },
      { asset: 'examples/authorization/workload-blob-reader.role.json' },
      { asset: 'examples/arm/secure-storage-account.json' },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const selection = questions.find(question => question.name === 'moduleId');
      if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
    });

    expect(output()).toContain('Manifest name: azure-standards');
    expect(output()).toContain('Tags: azure, microsoft azure');
    expect(output()).toContain('# Azure Coding Standards');
    expect(output()).toContain('Microsoft Entra');
    expect(output()).toContain('DataActions');
    expect(output()).toContain('allowSharedKeyAccess');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(fs.existsSync(path.join(project, '.azure'))).toBe(false);
  });
});
