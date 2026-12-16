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
const id = 'domain-rules/docker';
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
  consumer = fs.mkdtempSync(path.join(os.tmpdir(), 'augx docker unicodé consumer '));
  fs.mkdirSync(path.join(consumer, '.augment'));
  fs.mkdirSync(path.join(consumer, '.git'));
  fs.writeFileSync(configPath(), JSON.stringify({ version: 'legacy', modules: [pinned], settings: { custom: true } }));
});

afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
  fs.rmSync(consumer, { recursive: true, force: true });
});

describe('canonical Docker guidance contract', () => {
  it('has synchronized manifests, a complete file inventory, exact counts, and substantive guidance', () => {
    const module = findModule(id)!;
    expect(module).toBeTruthy();
    expect(discoverModules().filter(candidate => candidate.fullName === id)).toHaveLength(1);

    const manifestPath = path.join(module.path, 'module.json');
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    const metadata = JSON.parse(fs.readFileSync(path.join(module.path, 'metadata.json'), 'utf8'));
    for (const field of ['name', 'version', 'displayName', 'description', 'type', 'tags']) {
      expect(metadata[field]).toEqual(manifest[field]);
    }
    expect(manifest.name).toBe('docker');
    expect(manifest.displayName).toBe('Docker and Compose Guidance');
    expect(manifest.type).toBe('domain-rules');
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
    expect(module.rules).toHaveLength(6);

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
      if (file.startsWith('rules/')) expect(content.length, file).toBeGreaterThan(1800);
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
      /Containerfile/i,
      /\.dockerignore/,
      /multi-stage/i,
      /cache/i,
      /digest/i,
      /BuildKit secret/i,
      /non-root/i,
      /capabilit/i,
      /health.?check/i,
      /termination signal/i,
      /service_healthy/,
      /profiles/i,
      /persistent .*volume/i,
      /resource/i,
      /Kubernetes/i
    ]) expect(allContent).toMatch(topic);

    const dockerfile = fs.readFileSync(path.join(module.path, 'examples/Dockerfile'), 'utf8');
    expect(dockerfile.match(/^FROM .* AS /gm)).toHaveLength(2);
    expect(dockerfile).toContain('USER node');
    expect(dockerfile).toContain('ENTRYPOINT ["node", "dist/server.js"]');

    const ignore = fs.readFileSync(path.join(module.path, 'examples/dockerignore.example'), 'utf8');
    for (const entry of ['node_modules', '.env', 'secrets/']) expect(ignore).toContain(entry);

    const compose = yaml.load(fs.readFileSync(path.join(module.path, 'examples/compose.yaml'), 'utf8')) as any;
    const development = yaml.load(fs.readFileSync(path.join(module.path, 'examples/compose.dev.yaml'), 'utf8')) as any;
    expect(compose.services.app.build.target).toBe('runtime');
    expect(compose.services.app.depends_on.db.condition).toBe('service_healthy');
    expect(compose.services.db.volumes).toContain('db_data:/var/lib/postgresql/data');
    expect(compose.services.db.environment.POSTGRES_PASSWORD_FILE).toBe('/run/secrets/db_password');
    expect(compose.secrets.db_password.file).toBe('./secrets/postgres_password');
    expect(development.services.app.build.target).toBe('build');
    expect(development.services.app.volumes.some((volume: any) => volume.target === '/app/node_modules')).toBe(true);
  });

  it('uses manifest metadata for aliases, CLI discovery, catalog output, and contained GUI assets', () => {
    const module = findModule(id)!;
    expect(findModule('docker')?.fullName).toBe(id);
    expect(generateModulesCatalog().split(`- **Module**: \`${id}\``)).toHaveLength(2);
    for (const catalogPath of [path.join(repository, 'modules.md'), path.join(repository, 'cli/MODULES.md')]) {
      expect(fs.readFileSync(catalogPath, 'utf8').split(`- **Module**: \`${id}\``)).toHaveLength(2);
    }
    for (const term of [
      id, 'docker', 'DOCKER', 'Dockerfile', 'Containerfile', 'containers',
      'Docker Compose', 'docker-compose', 'compose.yaml', 'compose.yml'
    ]) expect(moduleMatchesSearch(module, term), term).toBe(true);
    expect(moduleMatchesSearch(module, 'no-such-container-module')).toBe(false);
    expect(moduleMatchesSearch(module, '')).toBe(true);
    expect(moduleMatchesSearch(module, '   ')).toBe(true);

    expect(getGuiModuleAssets(module)).toEqual(expect.arrayContaining([
      'README.md',
      'rules/01-baselines-and-dockerfiles.md',
      'rules/05-compose-configuration-and-state.md',
      'examples/Dockerfile',
      'examples/dockerignore.example',
      'examples/compose.yaml'
    ]));
    expect(resolveModuleFilePath(module.path, '../security/module.json').path).toBeNull();
    expect(resolveModuleFilePath(module.path, '..\\security\\module.json').path).toBeNull();
    expect(getGuiModuleAssets(module).some(asset => asset.startsWith('../') || asset.includes('..\\'))).toBe(false);

    const before = fs.readFileSync(configPath(), 'utf8');
    expect(JSON.parse(command(['list', '--json'])).some((candidate: any) => candidate.name === id)).toBe(true);
    for (const query of ['Docker', 'Dockerfile', 'Containerfile', 'containers', 'Docker Compose', 'docker-compose', 'compose.yaml']) {
      const output = command(['search', query]);
      expect(output).toContain(`Module: ${id}`);
      expect(output.split(`Module: ${id}`).length - 1).toBe(1);
    }
    expect(command(['search', 'no-such-docker-guidance-query'])).toContain('No modules found');
    expect(command(['show', id, 'README.md', '--format', 'text'])).toContain('# Docker and Compose Guidance');
    expect(command(['show', id, 'examples/Dockerfile', '--format', 'text'])).toContain('ENTRYPOINT ["node", "dist/server.js"]');
    expect(command(['validate', id])).toContain('Character count matches declaration');
    expect(command(['list', '--linked', '--json'])).not.toContain(id);
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(before);
  }, 60000);

  it('rejects malformed metadata, missing declarations, and out-of-module asset paths in fixtures', () => {
    const module = findModule(id)!;
    const manifest = JSON.parse(fs.readFileSync(path.join(module.path, 'module.json'), 'utf8'));
    expect(validateModuleMetadata({ ...manifest, tags: 'docker' }).errors).toContain('tags must be an array');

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
  });
});

describe('isolated Docker consumer and GUI workflows', () => {
  it('browses Docker guidance and examples, links repeatedly, and unlinks without changing sibling links', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const answers = [
      { action: 'search' }, { searchTerm: 'Containerfile' }, { linkNow: false }, { viewDetails: true },
      { moduleId: id }, { asset: 'README.md' }, { asset: 'rules/04-process-runtime-and-health.md' },
      { asset: 'examples/Dockerfile' }, { asset: 'examples/dockerignore.example' }, { asset: 'examples/compose.yaml' },
      { asset: 'manage' }, { selectedModules: [id] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
    ];
    let sawCanonicalChoice = false;
    await guiCommand({ project: consumer }, scripted(answers, questions => {
      const selector = questions.find(question => question.name === 'selectedModules');
      if (selector) {
        const choices = selector.choices.filter((choice: any) => choice.value === id);
        expect(choices).toHaveLength(1);
        expect(choices[0].name).toContain('Docker and Compose Guidance');
        sawCanonicalChoice = true;
      }
    }));
    expect(answers).toHaveLength(0);
    expect(sawCanonicalChoice).toBe(true);
    expect(log.mock.calls.flat().join('\n')).toContain('ID: domain-rules/docker');
    expect(log.mock.calls.flat().join('\n')).toContain('ENTRYPOINT ["node", "dist/server.js"]');
    expect(log.mock.calls.flat().join('\n')).toContain('**/node_modules');
    expect(log.mock.calls.flat().join('\n')).toContain('service_healthy');
    expect(readConfig().modules[0]).toEqual(pinned);
    expect(readConfig().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(errors).not.toHaveBeenCalled();

    const linkAgain = [
      { action: 'search' }, { searchTerm: 'docker-compose' }, { linkNow: true },
      { selectedModules: [id] }, { action: 'exit' }
    ];
    await guiCommand({ project: consumer }, scripted(linkAgain));
    expect(linkAgain).toHaveLength(0);
    expect(readConfig().modules.filter((record: any) => record.name === id)).toHaveLength(1);
    expect(readConfig().modules[0]).toEqual(pinned);

    const beforeCancelledUnlink = fs.readFileSync(configPath(), 'utf8');
    await guiCommand({ project: consumer }, scripted([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: false }, { asset: 'back' }, { action: 'exit' }
    ]));
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(beforeCancelledUnlink);

    await guiCommand({ project: consumer }, scripted([
      { action: 'browse-modules' }, { moduleId: id }, { asset: 'manage' },
      { selectedModules: [] }, { confirm: true }, { asset: 'back' }, { action: 'exit' }
    ]));
    expect(readConfig().modules).toEqual([pinned]);
    expect(readConfig().settings.custom).toBe(true);

    command(['unlink', id]);
    command(['unlink', id]);
    expect(readConfig().modules).toEqual([pinned]);
    expect(errors).not.toHaveBeenCalled();
  }, 60000);

  it('cancels empty search, rejects invalid selections, and leaves malformed consumer configuration untouched', async () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const errors = vi.spyOn(console, 'error').mockImplementation(() => {});
    const original = fs.readFileSync(configPath(), 'utf8');

    await guiCommand({ project: consumer }, scripted([
      { action: 'search' }, { searchTerm: '   ' }, { action: 'exit' }
    ]));
    expect(log.mock.calls.flat().join('\n')).toContain('Cancelled.');
    expect(fs.readFileSync(configPath(), 'utf8')).toBe(original);

    await guiCommand({ project: consumer }, scripted([
      { action: 'search' }, { searchTerm: 'no-such-docker-guidance-query' }, { action: 'exit' }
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
