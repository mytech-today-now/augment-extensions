import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { spawnSync } from 'child_process';
import * as yaml from 'js-yaml';
import {
  calculateModuleCharacterCount,
  discoverModules,
  findModule,
  listModuleFiles,
  loadModule,
  moduleMatchesSearch,
  resolveModuleFilePath,
  validateModuleCategory,
  validateModuleMetadata,
  validateModuleStructure
} from '../cli/src/utils/module-system';
import { validateModuleDocumentation } from '../cli/src/utils/documentation-validator';
import { generateModulesCatalog } from '../cli/src/utils/modules-catalog';
import { guiCommand } from '../cli/src/commands/gui';
import { getGuiModuleAssets } from '../cli/src/commands/gui-module-manager';
import type { InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const repository = path.resolve(__dirname, '..');
const cli = path.join(repository, 'cli/dist/cli.js');
const moduleId = 'domain-rules/kubernetes';
const pinned = { name: 'coding-standards/python', version: '1.1.0', pinnedAt: 'preserved', custom: 7 };
let consumer: string;
const configPath = () => path.join(consumer, '.augment/extensions.json');
const readConfig = () => JSON.parse(fs.readFileSync(configPath(), 'utf8'));

function command(args: string[], expected = 0) {
  const result = spawnSync(process.execPath, [cli, ...args], {
    cwd: consumer,
    encoding: 'utf8',
    timeout: 30000,
    windowsHide: true,
    env: { ...process.env, TYPESAFE_API_KEY: '', NO_COLOR: '1' }
  });
  expect(result.status, `${args.join(' ')}\n${result.stdout}\n${result.stderr}`).toBe(expected);
  return result.stdout;
}

function scripted(answers: Record<string, unknown>[], inspect?: (questions: any[]) => void): InteractivePrompt {
  return {
    prompt: vi.fn(async (questions: any) => {
      inspect?.(questions);
      if (!answers.length) throw new Error('Unexpected prompt');
      const answer = answers.shift()!;
      const names = questions.map((question: any) => question.name);
      if (!names.some((name: string) => Object.prototype.hasOwnProperty.call(answer, name))) {
        throw new Error(`Unexpected scripted response ${JSON.stringify(answer)}; expected one of: ${names.join(', ')}`);
      }
      return answer;
    }) as InteractivePrompt['prompt']
  };
}

beforeEach(() => {
  consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'augx kubernetes consumer '));
  fs.mkdirSync(path.join(consumer, '.augment'));
  fs.mkdirSync(path.join(consumer, '.git'));
  fs.writeFileSync(configPath(), JSON.stringify({ version: 'legacy', modules: [pinned], settings: { custom: true } }));
});

afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(consumer, { recursive: true, force: true });
});

describe('canonical Kubernetes guidance contract', () => {
  it('has synchronized manifests, exact inventories and counts, official references, and complete guidance', () => {
    const module = findModule(moduleId)!;
    expect(module).toBeTruthy();
    expect(discoverModules().filter(candidate => candidate.fullName === moduleId)).toHaveLength(1);

    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    for (const field of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[field]).toEqual(manifest[field]);
    }
    expect(manifest.name).toBe('kubernetes');
    expect(manifest.displayName).toBe('Kubernetes Guidance');
    expect(manifest.type).toBe('domain-rules');
    expect(manifest.augment.category).toBe('domain-rules');
    expect(manifest.augment.autoLoad).toBe(false);
    expect(manifest.dependencies).toEqual([]);
    expect(validateModuleMetadata(manifest).errors).toEqual([]);
    expect(validateModuleStructure(module.path).errors).toEqual([]);
    expect(validateModuleCategory(module).errors).toEqual([]);
    expect(validateModuleDocumentation(module).errors).toEqual([]);

    const files = listModuleFiles(module.path).map(file => file.relativePath.replace(/\\/g, '/'));
    expect([...manifest.files].sort()).toEqual([...files].sort());
    expect([...metadata.files.rules].sort()).toEqual([...module.rules].sort());
    expect([...metadata.files.examples].sort()).toEqual([...module.examples].sort());
    expect(module.rules).toHaveLength(9);

    const actual = calculateModuleCharacterCount(module.path);
    expect(manifest.augment.characterCount).toBe(actual);
    expect(metadata.characterCount).toBe(actual);
    expect(actual).toBeLessThan(50000);

    let allContent = '';
    for (const file of files) {
      const resolved = resolveModuleFilePath(module.path, file).path;
      expect(resolved).toBeTruthy();
      const content = fs.readFileSync(path.join(module.path, file), 'utf8');
      allContent += `\n${content}`;
      expect(content).not.toContain(String.fromCharCode(0x2014));
      if (file.startsWith('rules/')) expect(content.length, file).toBeGreaterThan(700);
      if (file.endsWith('.md')) {
        const prose = content.replace(/```[\s\S]*?```/g, '');
        for (const match of prose.matchAll(/\[[^\]\n]+\]\(([^)\n]+)\)/g)) {
          if (/^https?:|^#/.test(match[1])) continue;
          expect(
            fs.existsSync(path.resolve(module.path, path.dirname(file), match[1].split('#')[0])),
            `${file}: ${match[1]}`
          ).toBe(true);
        }
      }
    }

    for (const topic of [
      /apps\/v1/i,
      /namespace/i,
      /labels and selectors/i,
      /StatefulSet/i,
      /startupProbe/i,
      /readiness/i,
      /liveness/i,
      /PodDisruptionBudget/i,
      /requests/i,
      /limits/i,
      /topology spread/i,
      /HorizontalPodAutoscaler/i,
      /NetworkPolicy/i,
      /RBAC/i,
      /ServiceAccount/i,
      /Secret.*base64|base64.*Secret/i,
      /Pod Security Standards/i,
      /PersistentVolumeClaim/i,
      /Kustomize/i,
      /Helm/i,
      /2026-12-16/
    ]) expect(allContent).toMatch(topic);

    const application = yaml.loadAll(fs.readFileSync(path.join(module.path, 'examples/application.yaml'), 'utf8')) as any[];
    const networkPolicy = yaml.load(fs.readFileSync(path.join(module.path, 'examples/network-policy.yaml'), 'utf8')) as any;
    expect(application.map(document => document.kind)).toEqual([
      'Namespace', 'ServiceAccount', 'Deployment', 'Service', 'PodDisruptionBudget'
    ]);

    const namespace = application[0];
    const serviceAccount = application[1];
    const deployment = application[2];
    const service = application[3];
    const budget = application[4];
    const selector = deployment.spec.selector.matchLabels;
    const container = deployment.spec.template.spec.containers[0];
    expect(application.map(document => document.apiVersion)).toEqual([
      'v1', 'v1', 'apps/v1', 'v1', 'policy/v1'
    ]);
    expect(networkPolicy.apiVersion).toBe('networking.k8s.io/v1');
    expect(namespace.metadata.name).toBe('demo');
    expect(serviceAccount.automountServiceAccountToken).toBe(false);
    expect(deployment.spec.template.metadata.labels).toEqual(expect.objectContaining(selector));
    expect(deployment.spec.template.spec.serviceAccountName).toBe(serviceAccount.metadata.name);
    expect(container.image).toBe('registry.k8s.io/e2e-test-images/agnhost:2.66.1');
    expect(container.args).toEqual(['netexec', '--http-port=8080']);
    expect(container.resources.requests).toBeTruthy();
    expect(container.resources.limits).toBeTruthy();
    expect(container.securityContext.allowPrivilegeEscalation).toBe(false);
    expect(container.startupProbe.httpGet.path).toBe('/healthz');
    expect(container.livenessProbe.httpGet.path).toBe('/healthz');
    expect(container.readinessProbe.httpGet.path).toBe('/readyz');
    expect(service.spec.selector).toEqual(selector);
    expect(service.spec.ports[0].targetPort).toBe(container.ports[0].name);
    expect(service.spec.ports[0].port).toBe(80);
    expect(budget.spec.selector.matchLabels).toEqual(selector);
    expect(networkPolicy.spec.podSelector.matchLabels).toEqual(selector);
    expect(networkPolicy.spec.ingress[0].from[0].namespaceSelector.matchLabels)
      .toEqual({ 'networking.example.net/name': namespace.metadata.labels['networking.example.net/name'] });
    expect(networkPolicy.spec.ingress[0].ports[0].port).toBe(container.ports[0].containerPort);
    expect(() => yaml.loadAll('apiVersion: [')).toThrow();
  });

  it('uses metadata for aliases, discovery, catalogs, CLI, and contained GUI assets', () => {
    const module = findModule(moduleId)!;
    expect(findModule('kubernetes')?.fullName).toBe(moduleId);
    for (const catalogPath of [path.join(repository, 'modules.md'), path.join(repository, 'cli/MODULES.md')]) {
      expect(fs.readFileSync(catalogPath, 'utf8').split(`- **Module**: \`${moduleId}\``)).toHaveLength(2);
    }
    expect(generateModulesCatalog().split(`- **Module**: \`${moduleId}\``)).toHaveLength(2);

    for (const term of [
      moduleId, 'Kubernetes', 'KUBERNETES', 'k8s', 'K8', 'kubectl', 'kubernetes yaml',
      'Deployment', 'NetworkPolicy', 'RBAC', 'Helm', 'Kustomize', 'persistent volumes'
    ]) expect(moduleMatchesSearch(module, term), term).toBe(true);
    expect(moduleMatchesSearch(module, 'no-such-kubernetes-query')).toBe(false);

    expect(getGuiModuleAssets(module)).toEqual(expect.arrayContaining([
      'README.md',
      'rules/01-api-and-manifest-baselines.md',
      'rules/09-validation-observability-and-operations.md',
      'examples/README.md',
      'examples/application.yaml',
      'examples/network-policy.yaml'
    ]));
    expect(resolveModuleFilePath(module.path, '../security/module.json').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '..\\security\\module.json').path).toBeNull();
    expect(getGuiModuleAssets(module).some(asset => asset.startsWith('../') || asset.includes('..\\'))).toBe(false);

    const before = fs.readFileSync(configPath(), 'utf8');
    expect(JSON.parse(command(['list', '--json'])).filter((candidate: any) => candidate.name === moduleId)).toHaveLength(1);
    for (const query of ['Kubernetes', 'K8S', 'kubectl', 'NetworkPolicy', 'Helm', 'Kustomize', 'RBAC']) {
      const output = command(['search', query]);
      expect(output).toContain(`Module: ${moduleId}`);
      expect(output.split(`Module: ${moduleId}`).length - 1).toBe(1);
    }
    expect(command(['search', 'no-such-kubernetes-guidance-query'])).toContain('No modules found');
    expect(command(['show', moduleId, 'README.md', '--format', 'text'])).toContain('# Kubernetes Guidance');
    expect(command(['show', moduleId, 'examples/application.yaml', '--format', 'text']))
      .toContain('registry.k8s.io/e2e-test-images/agnhost:2.66.1');
    expect(command(['validate', moduleId])).toContain('Character count matches declaration');
    expect(command(['list', '--linked', '--json'])).not.toContain(moduleId);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
  }, 60000);

  it('rejects malformed metadata, missing declared assets, escaped files, and invalid YAML', () => {
    const module = findModule(moduleId)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, tags: 'kubernetes' }).errors).toContain('tags must be an array');

    const malformed = path.join(consumer, 'malformed-module');
    fs.mkdirSync(malformed);
    fs.writeFileSync(path.join(malformed, 'module.json'), '{');
    expect(validateModuleStructure(malformed).valid).toBe(false);
    expect(loadModule(malformed)).toBeNull();

    const missing = path.join(consumer, 'missing-module');
    fs.mkdirSync(path.join(missing, 'rules'), { recursive: true });
    fs.writeFileSync(path.join(missing, 'README.md'), '# Fixture\n');
    fs.writeFileSync(path.join(missing, 'rules', 'present.md'), '# Present\n');
    fs.writeFileSync(path.join(missing, 'module.json'), JSON.stringify({
      ...manifest,
      files: ['README.md', 'module.json', 'rules/missing.md']
    }));
    expect(validateModuleStructure(missing).errors).toContain(
      'Declared file is missing or resolves outside the module: rules/missing.md'
    );
    expect(resolveModuleFilePath(module.path, 'examples/missing.yaml').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '../outside.txt').path).toBeNull();
    expect(() => yaml.loadAll('kind: [not valid')).toThrow();
  });
});

describe('isolated Kubernetes consumer and GUI workflows', () => {
  it('browses static guidance, links repeatedly, and unlinks without changing sibling links', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answers = [
      { action: 'search' }, { searchTerm: 'K8S' }, { linkNow: false }, { viewDetails: true },
      { moduleId }, { asset: 'README.md' }, { asset: 'rules/02-workload-controllers-and-rollouts.md' },
      { asset: 'rules/09-validation-observability-and-operations.md' }, { asset: 'examples/README.md' },
      { asset: 'examples/application.yaml' }, { asset: 'examples/network-policy.yaml' },
      { asset: 'manage' }, { selectedModules: [moduleId] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
    ];
    let choiceCount = 0;
    await guiCommand({ project: consumer }, scripted(answers, questions => {
      const selector = questions.find(question => question.name === 'selectedModules');
      if (selector) choiceCount = selector.choices.filter((choice: any) => choice.value === moduleId).length;
    }));
    expect(answers).toHaveLength(0);
    expect(choiceCount).toBe(1);
    const output = log.mock.calls.flat().join('\n');
    for (const text of [
      `ID: ${moduleId}`, '# Kubernetes Guidance', '# Workload Controllers and Rollouts',
      '# Validation, Observability, and Operations', '# Kubernetes guidance examples',
      'PodDisruptionBudget', 'agnhost:2.66.1', 'NetworkPolicy'
    ]) expect(output).toContain(text);
    expect(readConfig().modules[0]).toEqual(pinned);
    expect(readConfig().modules.filter((record: any) => record.name === moduleId)).toHaveLength(1);
    expect(readConfig().settings.custom).toBe(true);
    expect(errors).not.toHaveBeenCalled();

    const beforeCancelledUnlink = fs.readFileSync(configPath(), 'utf8');
    await guiCommand({ project: consumer }, scripted([
      { action: 'browse-modules' }, { moduleId }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
    ]));
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(beforeCancelledUnlink);

    await guiCommand({ project: consumer }, scripted([
      { action: 'browse-modules' }, { moduleId }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
    ]));
    expect(readConfig().modules).toEqual([pinned]);
    expect(readConfig().settings.custom).toBe(true);

    command(['link', moduleId]);
    command(['link', moduleId]);
    expect(readConfig().modules.filter((record: any) => record.name === moduleId)).toHaveLength(1);
    command(['unlink', moduleId]);
    command(['unlink', moduleId]);
    expect(readConfig().modules).toEqual([pinned]);
    expect(readConfig().settings.custom).toBe(true);
  }, 60000);

  it('cancels unknown searches and invalid selections without mutating consumer configuration', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const original = fs.readFileSync(configPath(), 'utf8');

    await guiCommand({ project: consumer }, scripted([
      { action: 'search' }, { searchTerm: 'no-such-kubernetes-guidance-query' }, { action: 'exit' }
    ]));
    expect(log.mock.calls.flat().join('\n')).toContain('No modules found');
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(original);

    await guiCommand({ project: consumer }, scripted([
      { action: 'link-modules' }, { selectedModules: ['../outside'] }, { action: 'exit' }
    ]));
    expect(errors.mock.calls.flat().join('\n')).toContain('Invalid module selection');
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(original);

    fs.writeFileSync(configPath(), '{malformed-config');
    const prompt = scripted([]);
    await guiCommand({ project: consumer }, prompt);
    expect(prompt.prompt).not.toHaveBeenCalled();
    expect(fs.readFileSync(configPath(), 'utf8')).toBe('{malformed-config');
    expect(errors.mock.calls.flat().join('\n')).toContain('invalid JSON in .augment/extensions.json');
  });
});
