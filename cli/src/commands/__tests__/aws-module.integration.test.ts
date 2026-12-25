import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { parse as parseYaml } from 'yaml';
import { guiCommand } from '../gui';
import { getGuiModuleAssets } from '../gui-module-manager';
import { searchCommand } from '../search';
import { showCommand, showModuleCommand } from '../show';
import { validateCommand } from '../validate';
import type { InteractivePrompt } from '../../utils/interactive-prompt';
import { validateModuleDocumentation } from '../../utils/documentation-validator';
import {
  calculateModuleCharacterCount,
  discoverModules,
  moduleMatchesSearch,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure,
  validateProjectAgnostic,
} from '../../utils/module-system';

jest.mock('chalk', () => {
  const identity = (text: string) => text;
  return { __esModule: true, default: Object.assign(identity, {
    blue: identity, cyan: identity, gray: identity, green: identity,
    red: identity, yellow: identity, bold: Object.assign(identity, { cyan: identity }),
  }) };
});

const repository = path.resolve(__dirname, '../../../..');
const id = 'coding-standards/aws';
const modulePath = path.join(repository, 'augment-extensions', id);
const manifest = JSON.parse(fs.readFileSync(path.join(modulePath, 'module.json'), 'utf8'));
const sibling = { name: 'coding-standards/java', version: '0.4.0', pinnedAt: 'preserved', custom: 7 };

function awsModule() {
  const module = discoverModules().find(candidate => candidate.fullName === id);
  if (!module) throw new Error(`Missing module: ${id}`);
  return module;
}

function filesUnder(root: string): string[] {
  return fs.readdirSync(root, { withFileTypes: true }).flatMap(entry => entry.isDirectory()
    ? filesUnder(path.join(root, entry.name)).map(file => `${entry.name}/${file}`)
    : [entry.name]);
}

describe('AWS coding standards integration', () => {
  let project: string;
  let configPath: string;
  let log: jest.SpyInstance;
  let errors: jest.SpyInstance;
  const read = () => JSON.parse(fs.readFileSync(configPath, 'utf8'));
  const output = () => log.mock.calls.flat().join('\n');

  beforeEach(() => {
    project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx aws '));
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
    const module = awsModule();
    const metadata = JSON.parse(fs.readFileSync(path.join(modulePath, 'metadata.json'), 'utf8'));
    expect(module.metadata).toMatchObject({
      name: 'aws-standards', displayName: 'AWS Coding Standards', version: '1.0.0', type: 'coding-standards',
    });
    expect(module.metadata.language).toBeUndefined();
    expect(module.metadata.augment?.language).toBeUndefined();
    expect(manifest.dependencies).toEqual([]);
    for (const check of [validateModuleMetadata(manifest), validateModuleStructure(modulePath),
      validateModuleCategory(module), validateModuleDocumentation(module)]) {
      expect(check).toMatchObject({ valid: true, errors: [] });
    }
    const projectAgnostic = validateProjectAgnostic(modulePath);
    expect(projectAgnostic).toMatchObject({ valid: true, errors: [] });
    expect(projectAgnostic.warnings.every(warning => warning.includes('https://docs.aws.amazon.com'))).toBe(true);
    for (const key of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[key]).toEqual(manifest[key]);
    }
    expect(metadata.compatibility.augmentMinVersion).toBe('1.0.0');
    expect(metadata.files.rules.slice().sort()).toEqual(module.rules.slice().sort());
    expect(metadata.files.examples.slice().sort()).toEqual([
      'README.md', 'cloudformation/s3-ingest-bucket.yaml', 'iam/scoped-s3-read.json',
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
      expect(content).not.toContain('\u2014');
    }
  });

  it.each(['AWS', 'Amazon Web Services', 'aws-standards', id, 'IAM', 'well-architected'])(
    'finds the canonical module through CLI search for %s', async query => {
      expect(moduleMatchesSearch(awsModule(), query)).toBe(true);
      await searchCommand(query, {});
      expect(output()).toContain(`Module: ${id}`);
      expect(output()).toContain('AWS Coding Standards');
    }
  );

  it('does not match an undeclared search term', async () => {
    expect(moduleMatchesSearch(awsModule(), 'no-such-aws-capability')).toBe(false);
    await searchCommand('no-such-aws-capability', {});
    expect(output()).toContain('No modules found matching your search.');
  });

  it('shows canonical metadata and validates the real module', async () => {
    await showCommand(id, { json: true });
    const shown = JSON.parse(String(log.mock.calls.find(([value]) => typeof value === 'string' && value.startsWith('{'))?.[0]));
    expect(shown).toMatchObject({ name: id, version: '1.0.0', type: 'coding-standards' });
    expect(shown.rules).toContain('02-sdk-and-api-patterns.md');
    await showModuleCommand(id, 'examples/iam/scoped-s3-read.json', { format: 'text' } as any);
    expect(output()).toContain('s3:GetObject');
    await validateCommand(id);
    expect(output()).toContain('Character count matches declaration');
    expect(output()).toMatch(/All validations passed|Validation passed with warnings/);
  });

  it('rejects malformed metadata and a missing module manifest', () => {
    expect(validateModuleMetadata({ ...manifest, name: '' }).errors.length).toBeGreaterThan(0);
    const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'augx aws missing '));
    try {
      expect(validateModuleStructure(fixture).errors).toContain('Missing required file: module.json');
    } finally {
      fs.rmSync(fixture, { recursive: true, force: true });
    }
  });

  it('keeps the IAM and CloudFormation examples static, parseable, and narrowly scoped', () => {
    const policy = JSON.parse(fs.readFileSync(path.join(modulePath, 'examples/iam/scoped-s3-read.json'), 'utf8'));
    expect(policy.Statement).toEqual([{
      Sid: 'ReadObjectsFromOnePrefix', Effect: 'Allow', Action: ['s3:GetObject'],
      Resource: 'arn:aws:s3:::example-ingest-bucket/incoming/*',
    }]);
    const template = parseYaml(fs.readFileSync(path.join(modulePath, 'examples/cloudformation/s3-ingest-bucket.yaml'), 'utf8')) as any;
    expect(template.Resources.IngestBucket).toMatchObject({
      Type: 'AWS::S3::Bucket', DeletionPolicy: 'Retain', UpdateReplacePolicy: 'Retain',
      Properties: {
        PublicAccessBlockConfiguration: {
          BlockPublicAcls: true, BlockPublicPolicy: true, IgnorePublicAcls: true, RestrictPublicBuckets: true,
        },
        BucketEncryption: { ServerSideEncryptionConfiguration: [{ ServerSideEncryptionByDefault: { SSEAlgorithm: 'AES256' } }] },
        VersioningConfiguration: { Status: 'Enabled' },
      },
    });
    expect(JSON.stringify([policy, template])).not.toMatch(/\b\d{12}\b/);
  });

  it('browses static guidance and safely manages AWS links through the real prompt seam', async () => {
    const assets = getGuiModuleAssets(awsModule());
    expect(assets).toEqual(expect.arrayContaining([
      'README.md', 'rules/01-account-boundaries-and-identity.md',
      'rules/02-sdk-and-api-patterns.md', 'examples/iam/scoped-s3-read.json',
      'examples/cloudformation/s3-ingest-bucket.yaml',
    ]));

    await session([
      { action: 'search' }, { searchTerm: 'AWS' }, { linkNow: true },
      { selectedModules: [id] }, { confirm: false },
      { action: 'search' }, { searchTerm: 'Amazon Web Services' }, { linkNow: false }, { viewDetails: true }, { moduleId: id },
      { asset: 'README.md' }, { asset: 'rules/01-account-boundaries-and-identity.md' },
      { asset: 'examples/iam/scoped-s3-read.json' }, { asset: 'examples/cloudformation/s3-ingest-bucket.yaml' },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true },
      { asset: 'manage' }, { selectedModules: [id] },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: false },
      { asset: 'manage' }, { selectedModules: [] }, { confirm: true },
      { asset: 'back' }, { action: 'exit' },
    ], questions => {
      const selection = questions.find(question => question.name === 'moduleId');
      if (selection) expect(selection.choices.some((choice: any) => choice.value === id)).toBe(true);
    });

    expect(output()).toContain('Manifest name: aws-standards');
    expect(output()).toContain('Tags: aws, amazon web services');
    expect(output()).toContain('# AWS Coding Standards');
    expect(output()).toContain('short-lived credentials');
    expect(output()).toContain('s3:GetObject');
    expect(output()).toContain('BucketEncryption');
    expect(output()).toContain('Linked version: 1.0.0');
    expect(output()).toContain('Linked version: (not linked)');
    expect(output()).toContain('No changes made.');
    expect(read().modules).toEqual([sibling]);
    expect(read().custom).toEqual({ preserve: true });
    expect(fs.existsSync(path.join(project, 'node_modules'))).toBe(false);
    expect(fs.existsSync(path.join(project, '.aws'))).toBe(false);
  });
});
