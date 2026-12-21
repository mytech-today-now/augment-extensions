import fs from 'fs';
import os from 'os';
import path from 'path';
import crypto from 'crypto';
import zlib from 'zlib';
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

function createGitFixture(options: { conflictingMetadata?: boolean } = {}): { root: string; remote: string; baseline: string; sources: string[] } {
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
  for (const [index, [contents, message]] of [
    ['first change\n', 'fix: handle the first source change'],
    ['second change\n', 'docs: clarify the second source change']
  ].entries()) {
    write(repo, 'source.txt', contents);
    const changedFiles = ['source.txt'];
    if (index === 1 && options.conflictingMetadata) {
      const packageJson = JSON.parse(fs.readFileSync(path.join(repo, 'package.json'), 'utf8'));
      packageJson.description = 'Source second source description';
      write(repo, 'package.json', `${JSON.stringify(packageJson, null, 2)}\n`);
      const changelogPath = path.join(repo, 'CHANGELOG.md');
      const changelog = fs.readFileSync(changelogPath, 'utf8').replace(
        '## [Unreleased]\n',
        '## [Unreleased]\n\n- Source second changelog update.\n'
      );
      fs.writeFileSync(changelogPath, changelog, 'utf8');
      changedFiles.push('package.json', 'CHANGELOG.md');
    }
    git(repo, ['add', ...changedFiles]);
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

function npmBaseline(fixture: ReturnType<typeof createGitFixture>, version = '1.0.0', gitHead = fixture.baseline) {
  return { version, gitHead };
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

function packageArchiveEntries(packagePath: string): string[] {
  const archive = zlib.gunzipSync(fs.readFileSync(packagePath));
  const entries: string[] = [];
  for (let offset = 0; offset + 512 <= archive.length;) {
    const header = archive.subarray(offset, offset + 512);
    const name = header.subarray(0, 100).toString('utf8').split('\0', 1)[0];
    if (!name) break;
    const prefix = header.subarray(345, 500).toString('utf8').split('\0', 1)[0];
    entries.push(prefix ? `${prefix}/${name}` : name);
    const sizeText = header.subarray(124, 136).toString('ascii').split('\0', 1)[0].trim();
    const size = Number.parseInt(sizeText || '0', 8);
    if (!Number.isFinite(size)) throw new Error(`Invalid tar entry size for ${name}.`);
    offset += 512 + Math.ceil(size / 512) * 512;
  }
  return entries;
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

  test('updates the legacy workspace summary and preserves npm history', () => {
    const readme = [
      '# Legacy fixture',
      '',
      '[![Version](https://img.shields.io/badge/version-3.10.3-blue.svg)](https://github.com/owner/repo)',
      '',
      '[Release notes](./CHANGELOG.md#3103-2026-12-12)',
      '',
      'Workspace version: **3.10.3**. npm\'s latest package is [3.10.2](https://www.npmjs.com/package/example). Version 3.10.3 is not published to npm.',
      ''
    ].join('\n');
    const updated = release.updateReadme(readme, {
      version: '3.10.4', date: '2026-12-04', sourceCommit: 'abcdef0123456', subject: 'Legacy release update'
    });

    expect(updated).toContain('badge/version-3.10.4-blue.svg');
    expect(updated).toContain('[Latest release](./CHANGELOG.md#3104---2026-12-04)');
    expect(updated).toContain('Current version: **3.10.4**. This release covers Legacy release update.');
    expect(updated).toContain('npm\'s latest package is [3.10.2]');
    expect(updated).toContain('Version 3.10.4 is not published to npm.');
  });

  test('preserves a curated README summary when the selected release version already matches', () => {
    const summary = 'Current version: **3.10.5**. This release covers the complete prepared change set. See the [3.10.5 release notes](CHANGELOG.md#3105---2026-12-14).';
    const readme = [
      '[![Version](https://img.shields.io/badge/version-3.10.5-blue.svg)](https://github.com/owner/repo)',
      '[Latest release](./CHANGELOG.md#3105---2026-12-14)',
      summary
    ].join('\n');
    const updated = release.updateReadme(readme, {
      version: '3.10.5', date: '2026-12-14', sourceCommit: 'abcdef0123456', subject: 'fix: newest source commit'
    });

    expect(updated).toContain(summary);
    expect(updated).not.toContain('This release covers fix');
  });

  test('keeps the prepared changelog date in README links when planning on a later UTC day', () => {
    const fixture = createGitFixture();
    const preparedDate = '2026-12-14';
    const readme = [
      '[![Version](https://img.shields.io/badge/version-1.0.1-blue.svg)](https://github.com/owner/repo)',
      '[Latest release](./CHANGELOG.md#101---2026-12-14)',
      'Current version: **1.0.1**. Prepared release summary. See the [1.0.1 release notes](CHANGELOG.md#101---2026-12-14).'
    ].join('\n');
    const changelog = [
      '# Changelog', '', '## [Unreleased]', '',
      `## [1.0.1] - ${preparedDate}`, '', '### Changed', '', '- Prepared release notes.', '',
      '## [1.0.0] - 2026-12-01', '', '### Changed', '', '- Initial release.', ''
    ].join('\n');
    write(fixture.root, 'README.md', readme);
    write(fixture.root, 'CHANGELOG.md', changelog);

    release.stageReleaseFiles(fixture.root, {
      version: '1.0.1', sourceCommit: fixture.sources[0], date: '2026-12-15',
      repository: 'owner/repo', subject: 'fix: latest source commit'
    });

    const candidateReadme = fs.readFileSync(path.join(fixture.root, 'README.md'), 'utf8');
    expect(candidateReadme).toContain('./CHANGELOG.md#101---2026-12-14');
    expect(candidateReadme).not.toContain('#101---2026-12-15');
    expect(fs.readFileSync(path.join(fixture.root, 'CHANGELOG.md'), 'utf8')).toContain(`## [1.0.1] - ${preparedDate}`);
  });

  test('reads and validates stable npm publication metadata', async () => {
    const gitHead = 'a'.repeat(40);
    const fetchImpl = jest.fn(async (input: RequestInfo | URL) => {
      expect(String(input)).toBe('https://registry.npmjs.org/%40example%2Frelease-fixture/latest');
      return apiResponse({ version: '1.2.3', gitHead });
    }) as unknown as typeof fetch;

    await expect(release.latestNpmPublication({ fetchImpl, packageName: '@example/release-fixture' }))
      .resolves.toEqual({ version: '1.2.3', gitHead });
    expect(() => release.validateNpmPublication({ version: '1.2.3-rc.1', gitHead })).toThrow(/canonical stable semantic version/);
    expect(() => release.validateNpmPublication({ version: '1.2.3', gitHead: 'short' })).toThrow(/full gitHead commit SHA/);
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
  test('plans one candidate for the full unreleased range at its newest source commit', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root,
      repository: 'owner/repo',
      token: 'synthetic-token',
      apiBase: 'https://api.example.test',
      fetchImpl: baselineReleaseFetch(),
      npmPublication: npmBaseline(fixture),
      date: '2026-12-04'
    });
    expect(plan.latestPublishedVersion).toBe('1.0.0');
    expect(plan.sourceCommits).toEqual(fixture.sources);
    expect(plan.items.map((item: any) => item.version)).toEqual(['1.0.1']);
    expect(plan.items.map((item: any) => item.sourceCommit)).toEqual([fixture.sources[1]]);
    expect(gitShow(fixture.root, `${plan.items[0].candidateCommit}:source.txt`)).toBe('second change\n');
    expect(gitShow(fixture.root, `${plan.items[0].candidateCommit}:VERSION`).trim()).toBe('1.0.1');
  });

  test('creates a release identity commit when source metadata is already synchronized', async () => {
    const fixture = createGitFixture();
    release.stageReleaseFiles(fixture.root, {
      version: '1.0.1',
      sourceCommit: fixture.sources[1],
      date: '2026-12-04',
      repository: 'owner/repo',
      subject: 'docs: clarify the second source change'
    });
    git(fixture.root, ['add', 'VERSION', 'package.json', 'package-lock.json', 'CHANGELOG.md', 'README.md']);
    git(fixture.root, ['commit', '-m', 'chore: pre-synchronize v1.0.1 release metadata']);
    const preparedSource = git(fixture.root, ['rev-parse', 'HEAD']);
    git(fixture.root, ['push', 'origin', 'main']);

    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root,
      repository: 'owner/repo',
      token: 'synthetic-token',
      apiBase: 'https://api.example.test',
      fetchImpl: baselineReleaseFetch(),
      npmPublication: npmBaseline(fixture),
      date: '2026-12-04'
    });

    expect(plan.items).toHaveLength(1);
    expect(plan.items[0]).toMatchObject({ sourceCommit: preparedSource, version: '1.0.1' });
    expect(git(fixture.root, ['rev-parse', `${preparedSource}^{tree}`])).toBe(
      git(fixture.root, ['rev-parse', `${plan.items[0].candidateCommit}^{tree}`])
    );
    const candidateMessage = git(fixture.root, ['show', '-s', '--format=%B', plan.items[0].candidateCommit]);
    expect(candidateMessage).toContain(`Augx-Release-Source: ${preparedSource}`);
    expect(candidateMessage).toContain('Augx-Release-Version: 1.0.1');
  });

  test('uses the npm gitHead when it is newer than the GitHub Release source', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['tag', '-a', 'v1.0.1', fixture.sources[0], '-m', 'npm-covered release version']);
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(),
      npmPublication: npmBaseline(fixture, '1.0.1', fixture.sources[0]), date: '2026-12-04'
    });

    expect(plan.graphBase).toBe(fixture.sources[0]);
    expect(plan.latestPublishedVersion).toBe('1.0.1');
    expect(plan.items).toHaveLength(1);
    expect(plan.items[0]).toMatchObject({ sourceCommit: fixture.sources[1], version: '1.0.2' });
  });

  test('resumes a tagged candidate when npm already contains the candidate commit', async () => {
    const fixture = createGitFixture();
    const first = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(),
      npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });
    git(fixture.root, ['push', 'origin', `${first.finalCandidate}:refs/heads/main`]);
    git(fixture.root, ['tag', '-a', 'v1.0.1', first.finalCandidate, '-m', 'Release 1.0.1']);

    const resumed = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(),
      npmPublication: { version: '1.0.1', gitHead: first.finalCandidate }, date: '2026-12-04'
    });

    expect(resumed.items).toHaveLength(1);
    expect(resumed.items[0]).toMatchObject({
      sourceCommit: first.items[0].sourceCommit,
      candidateCommit: first.finalCandidate,
      version: '1.0.1'
    });
  });

  test('uses the GitHub Release source when it is newer than npm gitHead', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['tag', '-a', 'v1.0.1', fixture.sources[0], '-m', 'Release 1.0.1']);
    const fetchImpl = jest.fn(async () => apiResponse([
      { tag_name: 'v1.0.0', draft: false, prerelease: false, body: 'Initial fixture.' },
      { tag_name: 'v1.0.1', draft: false, prerelease: false, body: 'Second release fixture.' }
    ])) as unknown as typeof fetch;
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl, npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });

    expect(plan.graphBase).toBe(fixture.sources[0]);
    expect(plan.latestPublishedVersion).toBe('1.0.1');
    expect(plan.items).toHaveLength(1);
    expect(plan.items[0]).toMatchObject({ sourceCommit: fixture.sources[1], version: '1.0.2' });
  });

  test('fails closed when the npm source is not on main', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['checkout', '--orphan', 'unpublished-npm-source']);
    write(fixture.root, 'alternate.txt', 'not on main\n');
    git(fixture.root, ['add', 'alternate.txt']);
    git(fixture.root, ['commit', '-m', 'chore: unrelated npm source']);
    const npmSource = git(fixture.root, ['rev-parse', 'HEAD']);

    await expect(release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(),
      npmPublication: { version: '1.0.1', gitHead: npmSource }, date: '2026-12-04'
    })).rejects.toThrow(/npm package source commit cannot be found on main/);
  });

  test('fails closed when the published source histories are incomparable', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['tag', '-a', 'v1.0.1', fixture.sources[0], '-m', 'Release 1.0.1']);
    git(fixture.root, ['checkout', '-b', 'npm-source', fixture.baseline]);
    write(fixture.root, 'npm-only.txt', 'npm branch source\n');
    git(fixture.root, ['add', 'npm-only.txt']);
    git(fixture.root, ['commit', '-m', 'chore: npm branch source']);
    const npmSource = git(fixture.root, ['rev-parse', 'HEAD']);
    git(fixture.root, ['checkout', 'main']);
    git(fixture.root, ['merge', '--no-ff', 'npm-source', '-m', 'merge published source histories']);
    git(fixture.root, ['push', 'origin', 'main']);
    const fetchImpl = jest.fn(async () => apiResponse([
      { tag_name: 'v1.0.0', draft: false, prerelease: false, body: 'Initial fixture.' },
      { tag_name: 'v1.0.1', draft: false, prerelease: false, body: 'Second release fixture.' }
    ])) as unknown as typeof fetch;

    await expect(release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl,
      npmPublication: { version: '1.0.1', gitHead: npmSource }, date: '2026-12-04'
    })).rejects.toThrow(/sources are not ordered on main/);
  });

  test('preserves source package changes and prior release notes through metadata conflicts', async () => {
    const fixture = createGitFixture({ conflictingMetadata: true });
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root,
      repository: 'owner/repo',
      token: 'synthetic-token',
      apiBase: 'https://api.example.test',
      fetchImpl: baselineReleaseFetch(),
      npmPublication: npmBaseline(fixture),
      date: '2026-12-04'
    });
    const secondCandidate = plan.items[0];
    const packageJson = JSON.parse(gitShow(fixture.root, `${secondCandidate.candidateCommit}:package.json`));
    const changelog = gitShow(fixture.root, `${secondCandidate.candidateCommit}:CHANGELOG.md`);

    expect(packageJson.description).toBe('Source second source description');
    expect(plan.items).toHaveLength(1);
    expect(packageJson.version).toBe('1.0.1');
    expect(changelog).toContain('- Source second changelog update.');
    expect(changelog).toContain('## [1.0.1] - 2026-12-04');
  });

  test('includes a report-only source in the single candidate for the unreleased range', async () => {
    const fixture = createGitFixture();
    const reportPath = 'docs/reports/maintenance-snapshot.md';
    const reportSubject = 'chore: refresh maintenance report';
    write(fixture.root, reportPath, '# Routine maintenance snapshot\n');
    git(fixture.root, ['add', reportPath]);
    git(fixture.root, ['commit', '-m', reportSubject]);
    const reportSource = git(fixture.root, ['rev-parse', 'HEAD']);
    git(fixture.root, ['push', 'origin', 'main']);

    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });
    const item = plan.items[0];
    expect(plan.items).toHaveLength(1);
    expect(plan.sourceCommits).toEqual([...fixture.sources, reportSource]);
    expect(item.sourceCommit).toBe(reportSource);
    expect(item.version).toBe('1.0.1');
    expect(gitShow(fixture.root, `${item.candidateCommit}:${reportPath}`)).toBe('# Routine maintenance snapshot\n');
    expect(gitShow(fixture.root, `${item.candidateCommit}:VERSION`).trim()).toBe(item.version);
    expect(JSON.parse(gitShow(fixture.root, `${item.candidateCommit}:package.json`)).version).toBe(item.version);
    expect(JSON.parse(gitShow(fixture.root, `${item.candidateCommit}:package-lock.json`)).packages[''].version).toBe(item.version);
    expect(gitShow(fixture.root, `${item.candidateCommit}:CHANGELOG.md`)).toContain(reportSubject);

    const policy = fs.readFileSync(path.join(repositoryRoot, 'docs', 'GITHUB_RELEASE_AUTOMATION.md'), 'utf8');
    expect(policy).toMatch(/entire unreleased range, including documentation-only, report-only, and routine maintenance commits/i);
    expect(policy).toMatch(/creates one candidate at the newest source commit/i);

    const candidateRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-report-candidate-'));
    fixtures.push(candidateRoot);
    for (const relativePath of ['VERSION', 'package.json', 'package-lock.json', 'CHANGELOG.md', 'README.md']) {
      write(candidateRoot, relativePath, gitShow(fixture.root, `${item.candidateCommit}:${relativePath}`));
    }
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-report-assets-'));
    fixtures.push(assetsRoot);
    const assetDirectory = path.join(assetsRoot, `release-assets-${item.version}`);
    const provenance = release.createAssetSet({
      repoRoot: candidateRoot, assetDirectory, version: item.version,
      sourceCommit: item.sourceCommit, candidateCommit: item.candidateCommit, workflowRunId: '123456789'
    });
    const entries = packageArchiveEntries(path.join(assetDirectory, 'package.tgz'));
    expect(entries).toContain('package/VERSION');
    expect(entries).toContain('package/README.md');
    expect(entries).not.toContain(`package/${reportPath}`);
    expect(provenance).toMatchObject({
      version: item.version,
      sourceCommit: reportSource,
      releaseCommit: item.candidateCommit,
      workflowRunId: '123456789'
    });
    expect(release.verifyAssetSet(fixture.root, assetDirectory, item, 'owner/repo')).toHaveLength(3);
  });

  test('resumes exact candidates already fast-forwarded to main after an interrupted publish', async () => {
    const fixture = createGitFixture();
    const first = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });
    git(fixture.root, ['push', 'origin', `${first.finalCandidate}:refs/heads/main`]);
    const resumed = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });
    expect(resumed.finalCandidate).toBe(first.finalCandidate);
    expect(resumed.items.map((item: any) => item.candidateCommit)).toEqual(first.items.map((item: any) => item.candidateCommit));
  });

  test('rejects an unpublished stable tag that has no automation source metadata', async () => {
    const fixture = createGitFixture();
    git(fixture.root, ['tag', 'v1.0.1', fixture.sources[0]]);
    await expect(release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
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

    const packagePath = path.join(directory, 'package.tgz');
    fs.writeFileSync(packagePath, Buffer.from(`synthetic tarball for ${item.version}`));
    const provenancePath = path.join(directory, 'provenance.json');
    const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'));
    provenance.releaseCommit = item.sourceCommit;
    fs.writeFileSync(provenancePath, `${JSON.stringify(provenance, null, 2)}\n`);
    expect(() => release.verifyAssetSet(fixture.root, directory, item, 'owner/repo'))
      .toThrow(/Release provenance does not match candidate/);
  });

  test('does not publish a candidate whose provenance names a different exact commit', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
    });
    const assetsRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-release-bad-provenance-'));
    fixtures.push(assetsRoot);
    for (const item of plan.items) makeAssetDirectory(fixture.root, assetsRoot, item);
    const first = plan.items[0];
    const provenancePath = path.join(assetsRoot, `release-assets-${first.version}`, 'provenance.json');
    const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'));
    provenance.releaseCommit = first.sourceCommit;
    fs.writeFileSync(provenancePath, `${JSON.stringify(provenance, null, 2)}\n`);

    const mainBefore = git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0];
    const fetchImpl = jest.fn();
    await expect(release.publishPlan({
      repoRoot: fixture.root, plan, assetsRoot, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl
    })).rejects.toThrow(/Release provenance does not match candidate/);
    expect(fetchImpl).not.toHaveBeenCalled();
    expect(git(fixture.root, ['ls-remote', 'origin', 'refs/heads/main']).split(/\s+/)[0]).toBe(mainBefore);
    expect(git(fixture.root, ['ls-remote', '--tags', 'origin'])).not.toContain('refs/tags/v1.0.1');
  });

  test('does not update main or call the release API when a validated artifact is missing', async () => {
    const fixture = createGitFixture();
    const plan = await release.buildReleasePlan({
      repoRoot: fixture.root, repository: 'owner/repo', token: 'synthetic-token',
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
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
      apiBase: 'https://api.example.test', fetchImpl: baselineReleaseFetch(), npmPublication: npmBaseline(fixture), date: '2026-12-04'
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
    expect(workflow.jobs.publish.needs).toContain('validate-release');
    expect(workflow.jobs['required-release'].needs).toContain('validate-release');
    expect(workflow.jobs['validate-release'].needs).toContain('prepare-release');
    expect(workflow.jobs.validate.strategy.matrix['node-version']).toEqual(['22.x', '24.x', '26.x']);
    expect(workflow.jobs['validate-release'].strategy.matrix['node-version']).toEqual(['22.x', '24.x', '26.x']);
    expect(workflow.jobs['validate-release'].strategy.matrix.os).toEqual(['ubuntu-latest', 'windows-latest']);
    expect(workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').shell).toBe('bash');
    expect(workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').run)
      .toContain('while IFS=$');
    const exactValidation = workflow.jobs['validate-release'].steps.find((step: any) => step.name === 'Validate each exact release candidate').run;
    expect(exactValidation).toContain('test "$(git rev-parse HEAD)" = "$candidate_commit"');
    expect(exactValidation).toContain("readFileSync('VERSION','utf8').trim()");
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
    const publishCommands = workflow.jobs.publish.steps.map((step: any) => step.run || '').join('\n');
    expect(publishCommands).not.toMatch(/\bnpm\s+publish\b/i);
    expect(publishCommands).not.toMatch(/\bdeploy\b/i);
  });
});
