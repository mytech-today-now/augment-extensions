import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import { spawnSync } from 'child_process';

const release = require('../../../../scripts/release-automation.cjs');
const repositoryRoot = path.resolve(__dirname, '../../../../');
const versionSyncSource = path.join(repositoryRoot, 'scripts', 'version-sync.cjs');
const fixtures: string[] = [];

function git(cwd: string, args: string[]): string {
  const result = spawnSync('git', args, { cwd, encoding: 'utf8', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(`git ${args.join(' ')} failed: ${result.stderr}`);
  return (result.stdout || '').trim();
}

function write(cwd: string, relativePath: string, content: string): void {
  const target = path.join(cwd, relativePath);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content, 'utf8');
}

function metadataFiles(cwd: string, version = '1.0.0'): void {
  const packageName = '@example/release-fixture';
  write(cwd, 'VERSION', `${version}\n`);
  write(cwd, 'package.json', `${JSON.stringify({ name: packageName, version, files: ['VERSION', 'README.md', 'CHANGELOG.md'] }, null, 2)}\n`);
  write(cwd, 'package-lock.json', `${JSON.stringify({
    name: packageName,
    version,
    lockfileVersion: 3,
    packages: { '': { name: packageName, version } }
  }, null, 2)}\n`);
  write(cwd, 'CHANGELOG.md', `# Changelog\n\n## [Unreleased]\n\n## [${version}] - 2026-12-04\n\n### Changed\n\n- Initial fixture.\n`);
  write(cwd, 'README.md', `# Fixture\n\n[![Version](https://img.shields.io/badge/version-${version}-blue.svg)](https://github.com/owner/repo)\n\n[Latest release](./CHANGELOG.md#100---2026-12-04)\n\nCurrent version: **${version}**. Initial fixture.\n`);
  fs.mkdirSync(path.join(cwd, 'scripts'), { recursive: true });
  fs.copyFileSync(versionSyncSource, path.join(cwd, 'scripts', 'version-sync.cjs'));
  fs.cpSync(path.join(repositoryRoot, 'node_modules', 'semver'), path.join(cwd, 'node_modules', 'semver'), { recursive: true });
}

function createGitFixture(): { root: string; remote: string; baseline: string; sources: string[] } {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-test-'));
  fixtures.push(root);
  const remote = path.join(root, 'remote.git');
  const repo = path.join(root, 'repo');
  fs.mkdirSync(repo, { recursive: true });
  git(root, ['init', '--bare', '--initial-branch=main', remote]);
  git(repo, ['init', '--initial-branch=main']);
  git(repo, ['config', 'user.name', 'Release Test']);
  git(repo, ['config', 'user.email', 'release-test@example.test']);
  metadataFiles(repo);
  write(repo, 'source.txt', 'baseline\n');
  git(repo, ['add', '.']);
  git(repo, ['commit', '-m', 'chore: release fixture baseline']);
  const baseline = git(repo, ['rev-parse', 'HEAD']);
  git(repo, ['tag', '-a', 'v1.0.0', '-m', 'Release v1.0.0']);
  git(repo, ['tag', 'v0.5.0', baseline]);
  git(repo, ['remote', 'add', 'origin', remote]);
  git(repo, ['push', 'origin', 'main']);
  git(repo, ['push', 'origin', '--tags']);

  const sources: string[] = [];
  for (const [contents, message] of [
    ['first change\n', 'fix: handle the first source change'],
    ['second change\n', 'docs: clarify the second source change']
  ]) {
    write(repo, 'source.txt', contents);
    git(repo, ['add', 'source.txt']);
    git(repo, ['commit', '-m', message]);
    sources.push(git(repo, ['rev-parse', 'HEAD']));
  }
  git(repo, ['push', 'origin', 'main']);
  return { root: repo, remote, baseline, sources };
}

function apiResponse(value: unknown, status = 200): Response {
  return new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json' } });
}

function baselineReleaseFetch(): typeof fetch {
  return jest.fn(async () => apiResponse([{
    tag_name: 'v1.0.0', draft: false, prerelease: false, body: 'Initial fixture.'
  }])) as unknown as typeof fetch;
}

function makeAssetDirectory(repoRoot: string, assetsRoot: string, item: any): string {
  const directory = path.join(assetsRoot, `release-assets-${item.version}`);
  fs.mkdirSync(directory, { recursive: true });
  const packageBytes = Buffer.from(`synthetic tarball for ${item.version}`);
  const digest = crypto.createHash('sha256').update(packageBytes).digest('hex');
  fs.writeFileSync(path.join(directory, 'package.tgz'), packageBytes);
  fs.writeFileSync(path.join(directory, 'package.tgz.sha256'), `${digest}  package.tgz\n`);
  fs.writeFileSync(path.join(directory, 'provenance.json'), `${JSON.stringify({
    schemaVersion: 1,
    packageName: '@example/release-fixture',
    version: item.version,
    tag: item.tag,
    sourceCommit: item.sourceCommit,
    releaseCommit: item.candidateCommit,
    sha256: digest,
    workflowRunId: '123456789'
  }, null, 2)}\n`);
  const notes = release.extractChangelogSection(gitShow(repoRoot, `${item.candidateCommit}:CHANGELOG.md`), item.version);
  fs.writeFileSync(path.join(directory, 'release-notes.md'), `${notes}\n`);
  return directory;
}

function gitShow(root: string, expression: string): string {
  const result = spawnSync('git', ['show', expression], { cwd: root, encoding: 'utf8', windowsHide: true });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(result.stderr);
  return result.stdout;
}

function makeCandidate(fixture: ReturnType<typeof createGitFixture>): any {
  const sourceCommit = fixture.sources[1];
  release.stageReleaseFiles(fixture.root, {
    version: '1.0.1',
    sourceCommit,
    date: '2026-12-04',
    repository: 'owner/repo',
    subject: 'docs: clarify the second source change'
  });
  git(fixture.root, ['add', 'VERSION', 'package.json', 'package-lock.json', 'CHANGELOG.md', 'README.md']);
  git(fixture.root, ['commit', '-m', 'chore(release): prepare v1.0.1', '-m', `Augx-Release-Source: ${sourceCommit}`, '-m', 'Augx-Release-Version: 1.0.1']);
  const candidateCommit = git(fixture.root, ['rev-parse', 'HEAD']);
  return { sourceCommit, candidateCommit, version: '1.0.1', tag: 'v1.0.1' };
}

afterEach(() => {
  for (const fixture of fixtures.splice(0)) fs.rmSync(fixture, { recursive: true, force: true });
});

describe('release version and metadata rules', () => {
  test('allocates a patch, rolls over SemVer fields, honors a higher source version, and skips reserved versions', () => {
    expect(release.allocateVersion('3.7.3', '3.7.9')).toBe('3.7.10');
    expect(release.allocateVersion('1.0.0', '1.0.9')).toBe('1.0.10');
    expect(release.allocateVersion('4.2.0', '3.9.9')).toBe('4.2.0');
    expect(release.allocateVersion('1.0.0', '1.0.0', ['1.0.1'])).toBe('1.0.2');
  });

  test.each(['', '01.0.0', '1.0', '1.0.0-rc.1', 'v1.0.0'])('rejects noncanonical or prerelease versions: %s', value => {
    expect(() => release.parseStableVersion(value)).toThrow(/canonical stable semantic version/);
  });

  test('creates source-linked changelog notes without unsafe punctuation or invalid dates', () => {
    const entry = release.createChangelogEntry({
      version: '1.2.3',
      date: '2026-12-04',
      sourceCommit: 'abcdef0123456789abcdef0123456789abcdef01',
      subject: 'Fix tests; improve safe release flow',
      repository: 'mytech-today-now/augment-extensions'
    });
    expect(entry).toContain('https://github.com/mytech-today-now/augment-extensions/commit/');
    expect(entry).not.toMatch(/[\u2012-\u2015]/);
    expect(() => release.createChangelogEntry({
      version: '1.2.3', date: '2026-02-30', sourceCommit: 'abcdef0123456', subject: 'Invalid date'
    })).toThrow(/YYYY-MM-DD/);
    expect(() => release.createChangelogEntry({
      version: '1.2.3', date: '2026-12-04', sourceCommit: 'abcdef0123456', subject: 'Invalid repo', repository: 'owner/repo/path'
    })).toThrow(/owner\/name/);
  });

  test('inserts release notes under Unreleased and makes duplicate insertion idempotent', () => {
    const original = '# Changelog\n\n## [Unreleased]\n\n## [1.0.0] - 2026-12-01\n\n### Changed\n\n- Existing.\n';
    const entry = '## [1.0.1] - 2026-12-04\n\n### Changed\n\n- New change.\n';
    const updated = release.insertChangelogEntry(original, '1.0.1', entry);
    expect(updated.indexOf('## [Unreleased]')).toBeLessThan(updated.indexOf('## [1.0.1]'));
    expect(release.insertChangelogEntry(updated, '1.0.1', entry)).toBe(updated);
    expect(release.extractChangelogSection(updated, '1.0.1')).toContain('- New change.');
  });

  test('synchronizes the version badge, latest notes link, and README summary', () => {
    const readme = fs.readFileSync(path.join(repositoryRoot, 'README.md'), 'utf8');
    const updated = release.updateReadme(readme, {
      version: '3.7.4', date: '2026-12-04', sourceCommit: 'abcdef0123456', subject: 'Release metadata automation'
    });
    expect(updated).toContain('badge/version-3.7.4-blue.svg');
    expect(updated).toContain('./CHANGELOG.md#374---2026-12-04');
    expect(updated).toContain('Current version: **3.7.4**. This release covers Release metadata automation.');
  });

  test('updates all canonical package versions through the existing sync script', () => {
    const fixture = createGitFixture();
    const result = release.stageReleaseFiles(fixture.root, {
      version: '1.0.1',
      sourceCommit: fixture.sources[0],
      date: '2026-12-04',
      repository: 'owner/repo',
      subject: 'fix: first source change'
    });
    expect(result.version).toBe('1.0.1');
    expect(JSON.parse(fs.readFileSync(path.join(fixture.root, 'package.json'), 'utf8')).version).toBe('1.0.1');
    const lock = JSON.parse(fs.readFileSync(path.join(fixture.root, 'package-lock.json'), 'utf8'));
    expect(lock.version).toBe('1.0.1');
    expect(lock.packages[''].version).toBe('1.0.1');
  });
});

describe('release candidate planning', () => {
  test('plans every commit in order with distinct versions and exact source trees', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root,
      repository: 'owner/repo',
      token: 'synthetic-token',
      apiBase: 'https://api.example.test',
      fetchImpl: baselineReleaseFetch(),
      date: '2026-12-04'
    });
    expect(plan.latestPublishedVersion).toBe('1.0.0');
    expect(plan.items.map((item: any) => item.version)).toEqual(['1.0.1', '1.0.2']);
    expect(plan.items.map((item: any) => item.sourceCommit)).toEqual(fixture.sources);
    expect(gitShow(fixture.root, `${plan.items[0].candidateCommit}:source.txt`)).toBe('first change\n');
    expect(gitShow(fixture.root, `${plan.items[1].candidateCommit}:source.txt`)).toBe('second change\n');
    expect(gitShow(fixture.root, `${plan.items[0].candidateCommit}:VERSION`).trim()).toBe('1.0.1');
    expect(gitShow(fixture.root, `${plan.items[1].candidateCommit}:VERSION`).trim()).toBe('1.0.2');
  });

  test('resumes exact candidates already fast-forwarded to main after an interrupted publish', async () => {
    const fixture = createGitFixture();
    const first = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), date: '2026-12-04'
    });
    git(fixture.root, ['push', 'origin', `${first.finalCandidate}:refs/heads/main`]);
    const resumed = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), date: '2026-12-04'
    });
    expect(resumed.finalCandidate).toBe(first.finalCandidate);
    expect(resumed.items.map((item: any) => item.candidateCommit)).toEqual(first.items.map((item: any) => item.candidateCommit));
  });

  test('rejects an unpublished stable tag that has no automation source metadata', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['tag', 'v1.0.1', fixture.sources[0]]);
    await expect(release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), date: '2026-12-04'
    })).rejects.toThrow(/no release source metadata/);
  });
});

describe('release publication safety', () => {
  test('does not publish or call GitHub when the release token is unavailable', async () => {
    const fixture = createGitFixture();
    const mainBefore = git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0];
    const fetchImpl = jest.fn();
    await expect(release.publishPlan({
      repoRoot: fixture.root,
      plan: { items: [{}] },
      assetsRoot: path.join(fixture.root, 'missing-assets'),
      repository: 'owner/repo',
      token: '',
      apiBase: 'https://api.example.test',
      fetchImpl
    })).rejects.toThrow(/GITHUB_TOKEN is required/);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0]).toBe(mainBefore);
    expect(git(fixture.root, ['ls-remote', '--tags', 'origin']).includes('refs/tags/v1.0.1')).toBe(false);
  });

  test('fails closed on GitHub API errors without exposing the token', async () => {
    const token = 'synthetic-release-secret';
    const fetchImpl = jest.fn(async () => apiResponse({ message: token }, 503));
    let caught: any;
    try {
      await release.listGitHubReleases({
        fetchImpl,
        apiBase: 'https://api.example.test',
        repository: 'owner/repo',
        token
      });
    } catch (error) {
      caught = error;
    }
    expect(caught).toBeInstanceOf(Error);
    expect(caught.message).toMatch(/GitHub API request failed with HTTP 503/);
    expect(caught.message).not.toContain(token);
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });

  test('packs one synchronized npm artifact and verifies its provenance from the candidate commit', () => {
    const fixture = createGitFixture();
    const item = makeCandidate(fixture);
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-pack-'));
    fixtures.push(assetsRoot);
    const assetDirectory = path.join(assetsRoot, `release-assets-${item.version}`);
    const provenance = release.createAssetSet({
      repoRoot: fixture.root,
      assetDirectory,
      version: item.version,
      sourceCommit: item.sourceCommit,
      candidateCommit: item.candidateCommit,
      workflowRunId: '123456789'
    });
    const assets = release.verifyAssetSet(fixture.root, assetDirectory, item, 'owner/repo');
    expect(provenance.version).toBe(item.version);
    expect(assets.map((asset: any) => asset.name)).toEqual(['package.tgz', 'package.tgz.sha256', 'provenance.json']);
  });

  test('verifies GitHub assets, retries partial uploads, and makes duplicate delivery a no-op', async () => {
    const fixture = createGitFixture();
    const item = makeCandidate(fixture);
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-assets-'));
    fixtures.push(assetsRoot);
    const directory = makeAssetDirectory(fixture.root, assetsRoot, item);
    const notes = fs.readFileSync(path.join(directory, 'release-notes.md'), 'utf8').trim();
    const releaseObject: any = { id: 12, tag_name: item.tag, upload_url: 'https://uploads.example.test/releases/12/assets{?name,label}', body: notes, draft: false, prerelease: false, assets: [] };
    let failOnSecondUpload = true;
    let uploads = 0;
    const fetchImpl = jest.fn(async (input: any, init: any = {}) => {
      const url = new URL(String(input));
      if (init.method === 'GET') return apiResponse(releaseObject);
      if (url.pathname === '/repos/owner/repo/releases') return apiResponse(releaseObject, 201);
      if (url.pathname === '/releases/12/assets') {
        uploads++;
        if (failOnSecondUpload && uploads === 2) throw new Error('simulated interrupted upload');
        const bytes = Buffer.from(init.body);
        const digest = crypto.createHash('sha256').update(bytes).digest('hex');
        releaseObject.assets.push({ name: url.searchParams.get('name'), digest: `sha256:${digest}` });
        return apiResponse({}, 201);
      }
      throw new Error(`Unexpected API request ${url}`);
    });
    const args = {
      repoRoot: fixture.root,
      fetchImpl: fetchImpl as unknown as typeof fetch,
      apiBase: 'https://api.example.test',
      token: 'synthetic-token',
      repository: 'owner/repo',
      item,
      assetDirectory: directory
    };

    await expect(release.ensureReleaseAssets(args)).rejects.toThrow(/interrupted upload/);
    expect(releaseObject.assets).toHaveLength(1);
    failOnSecondUpload = false;
    await release.ensureReleaseAssets(args);
    expect(releaseObject.assets).toHaveLength(3);
    const successfulUploads = uploads;
    await release.ensureReleaseAssets(args);
    expect(uploads).toBe(successfulUploads);
  });

  test('rejects corrupted package bytes and mismatched release provenance', () => {
    const fixture = createGitFixture();
    const item = makeCandidate(fixture);
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-corrupt-'));
    fixtures.push(assetsRoot);
    const directory = makeAssetDirectory(fixture.root, assetsRoot, item);
    fs.appendFileSync(path.join(directory, 'package.tgz'), 'tampered');
    expect(() => release.verifyAssetSet(fixture.root, directory, item, 'owner/repo')).toThrow(/checksum is invalid/);
  });

  test('does not update main or call the release API when a validated artifact is missing', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), date: '2026-12-04'
    });
    const before = git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0];
    const fetchImpl = jest.fn();
    const assetsRoot = path.join(fixture.root, 'missing-assets');
    await expect(release.publishPlan({
      repoRoot: fixture.root, plan, assetsRoot, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl
    })).rejects.toThrow(/Release asset is missing/);
    expect(git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0]).toBe(before);
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  test('stops before tag or release writes when origin main advances after planning', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), date: '2026-12-04'
    });
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-race-'));
    fixtures.push(assetsRoot);
    for (const item of plan.items) makeAssetDirectory(fixture.root, assetsRoot, item);

    git(fixture.root, ['checkout', '--detach', plan.mainHead]);
    write(fixture.root, 'concurrent.txt', 'concurrent main update\n');
    git(fixture.root, ['add', 'concurrent.txt']);
    git(fixture.root, ['commit', '-m', 'fix: concurrent main update']);
    git(fixture.root, ['push', 'origin', 'HEAD:refs/heads/main']);
    const advancedMain = git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0];
    const fetchImpl = jest.fn(async () => new Response('', { status: 404 }));

    await expect(release.publishPlan({
      repoRoot: fixture.root, plan, assetsRoot, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl
    })).rejects.toThrow(/main advanced after release planning/);
    expect(git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0]).toBe(advancedMain);
    expect(git(fixture.root, ['ls-remote', '--tags', 'origin']).includes('refs/tags/v1.0.1')).toBe(false);
    expect(fetchImpl.mock.calls.every((call: any[]) => call[1].method === 'GET')).toBe(true);
  });
});

describe('GitHub workflow release gate', () => {
  test('keeps release writes isolated behind required candidate checks and a pinned action set', () => {
    const yaml = require('yaml');
    const workflowPath = path.join(repositoryRoot, '.github', 'workflows', 'release-validation.yml');
    const workflow = yaml.parse(fs.readFileSync(workflowPath, 'utf8'));
    expect(workflow.on).toHaveProperty('pull_request');
    expect(workflow.on).toHaveProperty('push');
    expect(workflow.permissions).toEqual({ contents: 'read' });
    expect(workflow.jobs.publish.permissions).toEqual({ contents: 'write' });
    expect(workflow.jobs.publish.needs).toContain('required-release');
    expect(workflow.jobs['required-release'].needs).toContain('validate-release');
    expect(workflow.jobs['validate-release'].needs).toContain('prepare-release');
    expect(workflow.jobs.validate.strategy.matrix['node-version']).toEqual(['22.x', '24.x', '26.x']);
    expect(workflow.jobs['validate-release'].strategy.matrix['node-version']).toEqual(['22.x', '24.x', '26.x']);
    expect(workflow.jobs['validate-release'].strategy.matrix.os).toEqual(['ubuntu-latest', 'windows-latest']);
    expect(workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').shell).toBe('bash');
    expect(workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').run)
      .toContain('while IFS=$');
    expect(workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').run)
      .toContain("readFileSync('VERSION','utf8').trim()");
    expect(workflow.concurrency.queue).toBe('max');
    expect(workflow.concurrency['cancel-in-progress']).toBe(false);
    for (const step of [
      workflow.jobs['validate-release'].steps.find((item: any) => item.name === 'Read the planned main commit'),
      workflow.jobs.publish.steps.find((item: any) => item.name === 'Read the planned main commit')
    ]) {
      expect(step.run).toContain("fs.appendFileSync(process.env.GITHUB_OUTPUT,'main_head='+p.mainHead+String.fromCharCode(10))");
    }
    const uses = Object.values(workflow.jobs)
      .flatMap((job: any) => job.steps || [])
      .map((step: any) => step.uses)
      .filter(Boolean);
    expect(uses.every((reference: string) => /@[0-9a-f]{40}/.test(reference))).toBe(true);
    expect(uses).toContain('actions/upload-artifact@330a01c490aca151604b8cf639adc76d48f6c5d4');
    expect(uses).toContain('actions/download-artifact@634f93cb2916e3fdff6788551b99b062d0335ce0');
  });
});
