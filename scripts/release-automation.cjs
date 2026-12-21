#!/usr/bin/env node
'use strict';

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');
const { spawnSync } = require('child_process');
const semver = require('semver');

const RELEASE_SOURCE_TRAILER = 'Augx-Release-Source';
const RELEASE_VERSION_TRAILER = 'Augx-Release-Version';
const RELEASE_INTERNAL_TRAILER = 'Augx-Release-Internal';
const BOT_NAME = 'github-actions[bot]';
const BOT_EMAIL = '41898282+github-actions[bot]@users.noreply.github.com';
const API_VERSION = '2022-11-28';

function fail(message) {
  throw new Error(message);
}

function run(command, args, options = {}) {
  const result = spawnSync(command, args, {
    cwd: options.cwd,
    encoding: 'utf8',
    env: options.env || process.env,
    stdio: options.stdio || 'pipe',
    windowsHide: true
  });
  if (result.error) throw result.error;
  if (result.status !== 0) {
    const detail = (result.stderr || '').trim();
    fail(`${command} ${args.join(' ')} failed${detail ? `: ${detail}` : ''}`);
  }
  return (result.stdout || '').trim();
}

function parseStableVersion(value, label = 'version') {
  if (typeof value !== 'string' || semver.valid(value) !== value || semver.prerelease(value)) {
    fail(`${label} must be a canonical stable semantic version.`);
  }
  return value;
}

function tagVersion(tag) {
  const match = /^v(.+)$/.exec(tag);
  if (!match) return null;
  try {
    return parseStableVersion(match[1], `tag ${tag}`);
  } catch {
    return null;
  }
}

function maxVersion(values) {
  const stable = values.filter(Boolean).map(value => parseStableVersion(value));
  if (!stable.length) fail('No stable release version is available.');
  return stable.reduce((highest, value) => semver.gt(value, highest) ? value : highest);
}

function allocateVersion(sourceVersion, latestVersion, reservedVersions = []) {
  const current = parseStableVersion(sourceVersion, 'source VERSION');
  let highest = parseStableVersion(latestVersion, 'latest release version');
  const reserved = new Set(reservedVersions.map(value => parseStableVersion(value, 'reserved version')));
  if (semver.gt(current, highest) && !reserved.has(current)) return current;

  let next = semver.inc(highest, 'patch');
  if (!next) fail(`Could not increment ${highest} to the next patch version.`);
  while (reserved.has(next)) {
    highest = next;
    next = semver.inc(highest, 'patch');
    if (!next) fail(`Could not increment ${highest} to the next patch version.`);
  }
  return next;
}

function cleanSourceText(value) {
  return String(value || '')
    .replace(/[\u2012-\u2015]/g, '-')
    .replace(/[\u0000-\u001f\u007f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function escapeMarkdown(value) {
  return cleanSourceText(value).replace(/([\\`*_{}\[\]()#+.!|>])/g, '\\$1');
}

function changelogAnchor(version, date) {
  return `${version.replace(/\./g, '')}---${date}`;
}

function extractChangelogSection(changelog, version) {
  const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const heading = new RegExp(`^## \\[${escaped}\\] - \\d{4}-\\d{2}-\\d{2}\\s*$`, 'gm');
  const matches = [...changelog.matchAll(heading)];
  if (matches.length !== 1) fail(`CHANGELOG.md must contain exactly one section for ${version}.`);
  const start = matches[0].index;
  const nextHeading = /^## \[/gm;
  nextHeading.lastIndex = start + matches[0][0].length;
  const next = nextHeading.exec(changelog);
  const section = changelog.slice(start, next ? next.index : changelog.length).trim();
  if (section === matches[0][0]) fail(`CHANGELOG.md section for ${version} is empty.`);
  return section;
}

function existingChangelogReleaseDate(changelog, version) {
  const escaped = version.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const heading = new RegExp(`^## \\[${escaped}\\] - (\\d{4}-\\d{2}-\\d{2})\\s*$`, 'gm');
  const matches = [...changelog.matchAll(heading)];
  if (matches.length > 1) fail(`CHANGELOG.md contains duplicate sections for ${version}.`);
  return matches[0]?.[1] || null;
}

function createChangelogEntry({ version, date, sourceCommit, subject, repository }) {
  parseStableVersion(version);
  if (!/^[0-9a-f]{7,40}$/i.test(sourceCommit)) fail('Source commit must be a full or abbreviated hexadecimal commit ID.');
  const parsedDate = /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(`${date}T00:00:00Z`) : null;
  if (!parsedDate || Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== date) {
    fail('Release date must use YYYY-MM-DD format.');
  }
  const cleanSubject = escapeMarkdown(subject) || `Changes for source commit ${sourceCommit.slice(0, 7)}`;
  const repo = String(repository || '');
  if (repo && !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repo)) fail('Repository must use owner/name format.');
  const sourceLink = repo
    ? `https://github.com/${repo}/commit/${sourceCommit}`
    : null;
  const sourceLabel = sourceLink
    ? ` ([${sourceCommit.slice(0, 7)}](${sourceLink}))`
    : ` (${sourceCommit.slice(0, 7)})`;
  return `## [${version}] - ${date}\n\n### Changed\n\n- ${cleanSubject}${sourceLabel}\n`;
}

function insertChangelogEntry(changelog, version, entry) {
  const existing = [...changelog.matchAll(/^## \[([^\]]+)\] - \d{4}-\d{2}-\d{2}\s*$/gm)]
    .filter(match => match[1] === version);
  if (existing.length > 1) fail(`CHANGELOG.md contains duplicate sections for ${version}.`);
  if (existing.length === 1) {
    extractChangelogSection(changelog, version);
    return changelog;
  }

  const unreleased = /^## \[Unreleased\]\s*$/m.exec(changelog);
  if (!unreleased) fail('CHANGELOG.md is missing its ## [Unreleased] section.');
  const afterUnreleased = unreleased.index + unreleased[0].length;
  const nextHeading = /^## \[/gm;
  nextHeading.lastIndex = afterUnreleased;
  const next = nextHeading.exec(changelog);
  const insertAt = next ? next.index : changelog.length;
  const before = changelog.slice(0, insertAt).replace(/\s*$/, '\n\n');
  const after = changelog.slice(insertAt).replace(/^\s*/, '');
  return `${before}${entry.trim()}\n\n${after}`;
}

function carryReleaseChangelog(sourceChangelog, candidateChangelog) {
  const headings = [...candidateChangelog.matchAll(/^## \[([^\]]+)\] - \d{4}-\d{2}-\d{2}\s*$/gm)];
  let merged = sourceChangelog;
  for (let index = headings.length - 1; index >= 0; index--) {
    const heading = headings[index];
    const version = heading[1];
    try {
      parseStableVersion(version, 'changelog release version');
    } catch {
      continue;
    }
    const start = heading.index;
    const nextHeading = /^## \[/gm;
    nextHeading.lastIndex = start + heading[0].length;
    const next = nextHeading.exec(candidateChangelog);
    const section = candidateChangelog.slice(start, next ? next.index : candidateChangelog.length).trim();
    const alreadyPresent = merged.split(/\r?\n/).some(line => line.startsWith(`## [${version}] - `));
    if (!alreadyPresent) merged = insertChangelogEntry(merged, version, section);
  }
  return merged;
}

function updateReadme(readme, { version, date, sourceCommit, subject }) {
  parseStableVersion(version);
  const anchor = changelogAnchor(version, date);
  const summary = escapeMarkdown(subject) || `Changes for source commit ${sourceCommit.slice(0, 7)}`;
  let updated = readme;

  const badge = /(\[!\[Version\]\(https:\/\/img\.shields\.io\/badge\/version-)[^\s)]+(-blue\.svg\)\]\(https:\/\/github\.com\/[^)]+\))/;
  if (!badge.test(updated)) fail('README.md does not contain the expected version badge.');
  updated = updated.replace(badge, `$1${version}$2`);

  const latestLink = /\[(?:Latest release|Release notes)\]\(\.\/CHANGELOG\.md#[^)]+\)/;
  if (latestLink.test(updated)) {
    updated = updated.replace(latestLink, `[Latest release](./CHANGELOG.md#${anchor})`);
  }

  const currentLine = /^Current version:.*$/m;
  const newSummary = `Current version: **${version}**. This release covers ${summary}. See the [${version} release notes](CHANGELOG.md#${anchor}).`;
  if (currentLine.test(updated)) {
    const currentVersion = /^Current version: \*\*([^*]+)\*\*\./m.exec(updated)?.[1];
    if (currentVersion !== version) updated = updated.replace(currentLine, newSummary);
  } else {
    const workspaceLine = /^Workspace version: \*\*([^*]+)\*\*\.?(.*)$/m;
    const legacySummary = workspaceLine.exec(updated);
    if (!legacySummary) fail('README.md does not contain a supported version summary.');
    const retainedNpmSummary = legacySummary[2].trim();
    const replacement = `${newSummary}${retainedNpmSummary ? `\n\n${retainedNpmSummary}` : ''}`;
    updated = updated.replace(workspaceLine, replacement);
    updated = updated.replaceAll(
      `Version ${legacySummary[1]} is not published to npm.`,
      `Version ${version} is not published to npm.`
    );
  }
  return updated;
}

function runGit(args, repoRoot, options = {}) {
  return run('git', args, { cwd: repoRoot, env: options.env, stdio: options.stdio });
}

function resolveNpmCli() {
  const candidates = [];
  const addCommand = commandPath => {
    if (!commandPath || !fs.existsSync(commandPath)) return;
    candidates.push(commandPath);
    try { candidates.push(fs.realpathSync(commandPath)); } catch {}
    const directory = path.dirname(candidates[candidates.length - 1]);
    candidates.push(path.join(directory, 'node_modules', 'npm', 'bin', 'npm-cli.js'));
  };

  addCommand(process.env.npm_execpath);
  const nodeDirectory = path.dirname(process.execPath);
  candidates.push(path.join(nodeDirectory, 'node_modules', 'npm', 'bin', 'npm-cli.js'));
  candidates.push(path.resolve(nodeDirectory, '..', 'lib', 'node_modules', 'npm', 'bin', 'npm-cli.js'));
  for (const directory of (process.env.PATH || '').split(path.delimiter)) {
    addCommand(path.join(directory, process.platform === 'win32' ? 'npm.cmd' : 'npm'));
  }
  const found = candidates.find(candidate => path.basename(candidate).toLowerCase() === 'npm-cli.js' && fs.existsSync(candidate));
  if (!found) fail('Could not resolve npm CLI from this Node.js installation.');
  return fs.realpathSync(found);
}

function runNpm(args, options = {}) {
  if (process.platform === 'win32') return run(process.execPath, [resolveNpmCli(), ...args], options);
  return run('npm', args, options);
}

function gitShow(repoRoot, expression) {
  return runGit(['show', expression], repoRoot);
}

function commitTrailers(message) {
  const values = {};
  for (const line of message.split(/\r?\n/)) {
    const match = /^(Augx-Release-Source|Augx-Release-Version|Augx-Release-Internal):\s*(.+?)\s*$/.exec(line);
    if (match) values[match[1]] = match[2];
  }
  return values;
}

function commitMessage(repoRoot, sha) {
  return runGit(['show', '-s', '--format=%B', sha], repoRoot);
}

function commitVersion(repoRoot, sha) {
  const value = gitShow(repoRoot, `${sha}:VERSION`).trim();
  return parseStableVersion(value, `VERSION at ${sha}`);
}

function isAncestor(repoRoot, ancestor, descendant) {
  const result = spawnSync('git', ['merge-base', '--is-ancestor', ancestor, descendant], {
    cwd: repoRoot,
    encoding: 'utf8',
    windowsHide: true
  });
  if (result.error) throw result.error;
  if (result.status === 0) return true;
  if (result.status === 1) return false;
  fail(`Could not compare commit ancestry for ${ancestor} and ${descendant}.`);
}

function listTags(repoRoot) {
  return runGit(['tag', '--list'], repoRoot).split(/\r?\n/).filter(Boolean);
}

function readTagInfo(repoRoot, tag) {
  const version = tagVersion(tag);
  if (!version) return null;
  const commit = runGit(['rev-parse', `${tag}^{commit}`], repoRoot);
  const trailers = commitTrailers(commitMessage(repoRoot, commit));
  if (trailers[RELEASE_VERSION_TRAILER] && commitVersion(repoRoot, commit) !== version) {
    fail(`Release candidate tag ${tag} points to a commit with mismatched VERSION metadata.`);
  }
  if (trailers[RELEASE_VERSION_TRAILER] && trailers[RELEASE_VERSION_TRAILER] !== version) {
    fail(`Tag ${tag} conflicts with its candidate version trailer.`);
  }
  return { tag, version, commit, source: trailers[RELEASE_SOURCE_TRAILER] || null };
}

function scanMainCandidates(repoRoot, mainRef) {
  const output = runGit(['log', '--format=%H%x00%B%x00', mainRef], repoRoot);
  const fields = output.split('\0');
  const result = new Map();
  for (let index = 0; index + 1 < fields.length; index += 2) {
    const sha = fields[index].trim();
    if (!/^[0-9a-f]{40}$/i.test(sha)) continue;
    const trailers = commitTrailers(fields[index + 1]);
    const source = trailers[RELEASE_SOURCE_TRAILER];
    const version = trailers[RELEASE_VERSION_TRAILER];
    if (!source || !version) continue;
    if (!/^[0-9a-f]{40}$/i.test(source)) fail(`Release candidate ${sha} has an invalid source commit trailer.`);
    parseStableVersion(version, `candidate ${sha} version`);
    if (commitVersion(repoRoot, sha) !== version) fail(`Release candidate ${sha} has mismatched VERSION metadata.`);
    if (!result.has(source)) result.set(source, []);
    result.get(source).push({ sourceCommit: source, version, candidateCommit: sha, commit: sha, tag: `v${version}` });
  }
  return result;
}

function releaseListUrl(apiBase, repository, page) {
  return `${apiBase.replace(/\/$/, '')}/repos/${repository}/releases?per_page=100&page=${page}`;
}

async function requestGitHub(fetchImpl, { apiBase, token, method = 'GET', url, body, binary, allowNotFound = false }) {
  const headers = {
    Accept: 'application/vnd.github+json',
    Authorization: `Bearer ${token}`,
    'X-GitHub-Api-Version': API_VERSION
  };
  if (body !== undefined && !binary) headers['Content-Type'] = 'application/json';
  if (binary) headers['Content-Type'] = binary.contentType;
  const response = await fetchImpl(url.startsWith('http') ? url : `${apiBase.replace(/\/$/, '')}${url}`, {
    method,
    headers,
    body: body === undefined ? undefined : binary ? body : JSON.stringify(body),
    duplex: binary ? 'half' : undefined
  });
  if (allowNotFound && response.status === 404) return null;
  if (!response.ok) fail(`GitHub API request failed with HTTP ${response.status} for ${new URL(url, apiBase).pathname}.`);
  if (response.status === 204) return null;
  if (binary) return response;
  return response.json();
}

async function listGitHubReleases({ fetchImpl = fetch, apiBase, repository, token }) {
  if (!token) fail('GITHUB_TOKEN is required to inspect published releases.');
  const releases = [];
  for (let page = 1; page <= 100; page++) {
    const result = await requestGitHub(fetchImpl, {
      apiBase,
      repository,
      token,
      url: releaseListUrl(apiBase, repository, page)
    });
    if (!Array.isArray(result)) fail('GitHub releases endpoint returned an invalid response.');
    releases.push(...result);
    if (result.length < 100) return releases;
  }
  fail('GitHub releases exceed the supported pagination limit.');
}

function stablePublishedReleases(releases) {
  return releases
    .filter(release => release && typeof release.tag_name === 'string' && !release.draft && !release.prerelease)
    .map(release => ({ release, version: tagVersion(release.tag_name) }))
    .filter(entry => entry.version)
    .sort((left, right) => semver.compare(left.version, right.version));
}

function validateNpmPublication(publication) {
  if (!publication || typeof publication !== 'object') fail('Latest npm package metadata is invalid.');
  const version = parseStableVersion(publication.version, 'latest npm package version');
  if (typeof publication.gitHead !== 'string' || !/^[0-9a-f]{40}$/i.test(publication.gitHead)) {
    fail('Latest npm package metadata must include a full gitHead commit SHA.');
  }
  return { version, gitHead: publication.gitHead.toLowerCase() };
}

async function latestNpmPublication({ fetchImpl = fetch, packageName }) {
  if (typeof packageName !== 'string' || !/^@?[A-Za-z0-9._-]+(?:\/[A-Za-z0-9._-]+)?$/.test(packageName)) {
    fail('The package manifest must contain a valid npm package name.');
  }
  const url = `https://registry.npmjs.org/${encodeURIComponent(packageName)}/latest`;
  const response = await fetchImpl(url, { headers: { Accept: 'application/vnd.npm.install-v1+json' } });
  if (!response.ok) fail(`npm registry request failed with HTTP ${response.status}.`);
  let publication;
  try {
    publication = await response.json();
  } catch {
    fail('npm registry returned invalid latest package metadata.');
  }
  return validateNpmPublication(publication);
}

function stageReleaseFiles(repoRoot, { version, sourceCommit, date, repository, subject }) {
  const versionPath = path.join(repoRoot, 'VERSION');
  const changelogPath = path.join(repoRoot, 'CHANGELOG.md');
  const readmePath = path.join(repoRoot, 'README.md');
  const priorVersion = fs.readFileSync(versionPath, 'utf8').trim();
  parseStableVersion(priorVersion, 'VERSION before release synchronization');
  parseStableVersion(version, 'release version');

  fs.writeFileSync(versionPath, `${version}\n`, 'utf8');
  const sync = spawnSync(process.execPath, ['scripts/version-sync.cjs', '--force'], {
    cwd: repoRoot,
    encoding: 'utf8',
    env: process.env,
    windowsHide: true
  });
  if (sync.error) throw sync.error;
  if (sync.status !== 0) {
    const detail = (sync.stderr || sync.stdout || '').trim();
    fail(`Version metadata synchronization failed${detail ? `: ${detail}` : ''}`);
  }

  const changelog = fs.readFileSync(changelogPath, 'utf8');
  const releaseDate = existingChangelogReleaseDate(changelog, version) || date;
  const entry = createChangelogEntry({ version, date: releaseDate, sourceCommit, subject, repository });
  fs.writeFileSync(changelogPath, insertChangelogEntry(changelog, version, entry), 'utf8');
  const readme = fs.readFileSync(readmePath, 'utf8');
  fs.writeFileSync(readmePath, updateReadme(readme, { version, date: releaseDate, sourceCommit, subject }), 'utf8');

  const packageJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const packageLock = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package-lock.json'), 'utf8'));
  if (packageJson.version !== version || packageLock.version !== version || packageLock.packages?.['']?.version !== version) {
    fail('VERSION, package.json, and package-lock.json do not agree after synchronization.');
  }
  return { priorVersion, version, changelogEntry: extractChangelogSection(fs.readFileSync(changelogPath, 'utf8'), version) };
}

function selectVersionForSource(repoRoot, sourceCommit, currentHighestVersion, reservedVersions) {
  const sourceVersion = commitVersion(repoRoot, sourceCommit);
  return allocateVersion(sourceVersion, currentHighestVersion, reservedVersions);
}

function setReleaseIdentity(repoRoot) {
  runGit(['config', 'user.name', BOT_NAME], repoRoot);
  runGit(['config', 'user.email', BOT_EMAIL], repoRoot);
}

function checkoutDetached(repoRoot, sha) {
  runGit(['checkout', '--detach', sha], repoRoot);
}

function mergePreviousCandidate(repoRoot, sourceCommit, previousCandidate) {
  checkoutDetached(repoRoot, sourceCommit);
  if (!previousCandidate || isAncestor(repoRoot, previousCandidate, sourceCommit)) return;

  const merge = spawnSync('git', ['merge', '--no-commit', '--no-ff', '--no-edit', previousCandidate], {
    cwd: repoRoot,
    encoding: 'utf8',
    windowsHide: true
  });
  if (merge.error) throw merge.error;
  if (merge.status !== 0) {
    const conflicts = spawnSync('git', ['diff', '--name-only', '--diff-filter=U'], {
      cwd: repoRoot,
      encoding: 'utf8',
      windowsHide: true
    });
    const conflictPaths = (conflicts.stdout || '').trim().split(/\r?\n/).filter(Boolean);
    const releaseMetadataPaths = new Set(['VERSION', 'package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md']);
    const unsupportedConflicts = conflictPaths.filter(file => !releaseMetadataPaths.has(file));
    if (!conflictPaths.length || unsupportedConflicts.length) {
      spawnSync('git', ['merge', '--abort'], { cwd: repoRoot, encoding: 'utf8', windowsHide: true });
      const details = (unsupportedConflicts.length ? unsupportedConflicts : conflictPaths).join(', ');
      fail(`Could not carry prior release metadata into source ${sourceCommit}${details ? `; conflicts: ${details}` : ''}.`);
    }

    for (const file of conflictPaths) {
      if (file === 'CHANGELOG.md') {
        const sourceChangelog = gitShow(repoRoot, `${sourceCommit}:CHANGELOG.md`);
        const candidateChangelog = gitShow(repoRoot, `${previousCandidate}:CHANGELOG.md`);
        fs.writeFileSync(path.join(repoRoot, file), carryReleaseChangelog(sourceChangelog, candidateChangelog), 'utf8');
      } else {
        runGit(['checkout', '--ours', '--', file], repoRoot);
      }
      runGit(['add', '--', file], repoRoot);
    }
  }

  runGit(['commit', '--no-edit', '-m', 'Merge previous versioned release metadata', '-m', `${RELEASE_INTERNAL_TRAILER}: release-metadata-merge`], repoRoot);
}

function createCandidate(repoRoot, { sourceCommit, previousCandidate, highestVersion, reservedVersions, date, repository, mainHead }) {
  mergePreviousCandidate(repoRoot, sourceCommit, previousCandidate);

  const currentTreeVersion = fs.readFileSync(path.join(repoRoot, 'VERSION'), 'utf8').trim();
  parseStableVersion(currentTreeVersion, `VERSION before candidate for ${sourceCommit}`);
  const version = allocateVersion(currentTreeVersion, highestVersion, reservedVersions);
  const subject = runGit(['show', '-s', '--format=%s', sourceCommit], repoRoot);
  stageReleaseFiles(repoRoot, { version, sourceCommit, date, repository, subject });

  runGit(['add', '--', 'VERSION', 'package.json', 'package-lock.json', 'CHANGELOG.md', 'README.md'], repoRoot);
  runGit(['commit', '--allow-empty', '-m', `chore(release): prepare v${version}`,
    '-m', `${RELEASE_SOURCE_TRAILER}: ${sourceCommit}`,
    '-m', `${RELEASE_VERSION_TRAILER}: ${version}`], repoRoot);
  const candidateCommit = runGit(['rev-parse', 'HEAD'], repoRoot);
  if (!isAncestor(repoRoot, sourceCommit, candidateCommit)) {
    fail(`Generated candidate ${candidateCommit} does not contain its source commit ${sourceCommit}.`);
  }
  if (commitVersion(repoRoot, candidateCommit) !== version) {
    fail(`Generated candidate ${candidateCommit} does not contain VERSION ${version}.`);
  }
  return { sourceCommit, version, candidateCommit, tag: `v${version}`, subject };
}

function getMainCommitMessages(repoRoot, mainRef) {
  const output = runGit(['log', '--format=%H%x00%B%x00', mainRef], repoRoot);
  const fields = output.split('\0');
  const messages = new Map();
  for (let index = 0; index + 1 < fields.length; index += 2) {
    const sha = fields[index].trim();
    if (/^[0-9a-f]{40}$/i.test(sha)) messages.set(sha, fields[index + 1]);
  }
  return messages;
}

function makeReleaseWorklist(repoRoot, {
  mainHead, anchorCommit, anchorSource, existingCandidates, tagInfo, releasesByTag,
  latestVersion, latestGitHubVersion, npmVersion, npmGitHead
}) {
  let graphBase = anchorCommit;
  if (!isAncestor(repoRoot, graphBase, mainHead)) {
    if (!anchorSource || !isAncestor(repoRoot, anchorSource, mainHead)) {
      fail('The latest published release is not on main and its source commit cannot be found on main.');
    }
    graphBase = anchorSource;
  }

  const all = runGit(['rev-list', '--reverse', '--topo-order', `${graphBase}..${mainHead}`], repoRoot)
    .split(/\r?\n/).filter(Boolean);
  const messages = getMainCommitMessages(repoRoot, 'origin/main');
  const sources = all.filter(sha => {
    const trailers = commitTrailers(messages.get(sha) || commitMessage(repoRoot, sha));
    return !trailers[RELEASE_SOURCE_TRAILER] && !trailers[RELEASE_INTERNAL_TRAILER];
  });

  const pendingCandidates = [];
  for (const sourceCommit of sources) {
    const candidates = existingCandidates.get(sourceCommit) || [];
    if (candidates.length > 1) fail(`More than one versioned candidate exists for source commit ${sourceCommit}.`);
    for (const candidate of candidates) {
      if (releasesByTag.has(candidate.tag)) {
        const existingRelease = releasesByTag.get(candidate.tag);
        if (existingRelease.draft || existingRelease.prerelease) fail(`GitHub Release ${candidate.tag} exists as a draft or prerelease.`);
        continue;
      }
      if (semver.lte(candidate.version, latestVersion)) {
        fail(`Unpublished candidate ${candidate.tag} is at or below the latest published version.`);
      }
      pendingCandidates.push(candidate);
    }
  }

  for (const candidates of existingCandidates.values()) {
    const publishedNpmCandidate = candidates.find(candidate => candidate.version === npmVersion
      && candidate.candidateCommit === npmGitHead);
    if (publishedNpmCandidate && !releasesByTag.has(publishedNpmCandidate.tag)
      && semver.gt(publishedNpmCandidate.version, latestGitHubVersion)) {
      pendingCandidates.push(publishedNpmCandidate);
    }
  }

  for (const tag of tagInfo) {
    if (releasesByTag.has(tag.tag)) {
      const existingRelease = releasesByTag.get(tag.tag);
      if (existingRelease.draft || existingRelease.prerelease) fail(`GitHub Release ${tag.tag} exists as a draft or prerelease.`);
      continue;
    }
    if (semver.lte(tag.version, latestGitHubVersion)) continue;
    const taggedCandidate = tag.source
      ? (existingCandidates.get(tag.source) || []).find(candidate => candidate.tag === tag.tag && candidate.commit === tag.commit)
      : null;
    const npmCoveredTag = semver.lte(tag.version, npmVersion) && isAncestor(repoRoot, tag.commit, npmGitHead);
    const retryNpmCandidate = taggedCandidate && tag.version === npmVersion
      && isAncestor(repoRoot, taggedCandidate.commit, npmGitHead);
    if (npmCoveredTag && !retryNpmCandidate) continue;
    if (semver.lte(tag.version, latestVersion) && !retryNpmCandidate) {
      fail(`Unpublished candidate ${tag.tag} is at or below the latest published version.`);
    }
    if (!tag.source) fail(`Unpublished version tag ${tag.tag} has no release source metadata.`);
    if (!sources.includes(tag.source) && !retryNpmCandidate && !isAncestor(repoRoot, tag.source, graphBase)) {
      fail(`Unpublished candidate ${tag.tag} has a source outside the main release worklist.`);
    }
    if (!sources.includes(tag.source) && !retryNpmCandidate && taggedCandidate
      && !pendingCandidates.some(candidate => candidate.tag === taggedCandidate.tag)) {
      pendingCandidates.push(taggedCandidate);
    }
  }

  pendingCandidates.sort((left, right) => semver.compare(left.version, right.version));
  const pending = pendingCandidates.length
    ? [pendingCandidates[0]]
    : sources.length ? [{ sourceCommit: sources[sources.length - 1], newCandidate: true }] : [];
  return { graphBase, sources, pending };
}

async function buildReleasePlan({ repoRoot = process.cwd(), repository, token, apiBase, fetchImpl = fetch, date, npmPublication: suppliedNpmPublication }) {
  if (!repository || !/^[A-Za-z0-9_.-]+\/[A-Za-z0-9_.-]+$/.test(repository)) fail('GITHUB_REPOSITORY is required.');
  if (!token) fail('GITHUB_TOKEN is required to inspect published releases.');
  runGit(['fetch', '--tags', 'origin', 'main'], repoRoot);
  const mainHead = runGit(['rev-parse', 'origin/main'], repoRoot);
  const releases = await listGitHubReleases({ fetchImpl, apiBase, repository, token });
  const published = stablePublishedReleases(releases);
  if (!published.length) fail('No published stable GitHub Release is available as a version baseline.');
  const latestPublished = published[published.length - 1];
  const packageJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const npmPublication = validateNpmPublication(suppliedNpmPublication || await latestNpmPublication({
    fetchImpl,
    packageName: packageJson.name
  }));
  const latestVersion = maxVersion([latestPublished.version, npmPublication.version]);
  const releasesByTag = new Map(releases.map(release => [release.tag_name, release]));

  const tags = listTags(repoRoot).map(tag => readTagInfo(repoRoot, tag)).filter(Boolean);
  const baseline = tags.find(tag => tag.tag === latestPublished.release.tag_name);
  if (!baseline) fail(`Published release ${latestPublished.release.tag_name} has no local Git tag.`);

  const candidatesBySource = scanMainCandidates(repoRoot, 'origin/main');
  for (const tag of tags) {
    if (!tag.source) continue;
    if (!candidatesBySource.has(tag.source)) candidatesBySource.set(tag.source, []);
    const found = candidatesBySource.get(tag.source);
    if (!found.some(candidate => candidate.commit === tag.commit)) {
      found.push({ sourceCommit: tag.source, version: tag.version, candidateCommit: tag.commit, commit: tag.commit, tag: tag.tag });
    }
  }

  const githubReleaseSource = baseline.source || baseline.commit;
  if (!isAncestor(repoRoot, githubReleaseSource, mainHead)) {
    fail('The latest published release is not on main and its source commit cannot be found on main.');
  }
  if (!isAncestor(repoRoot, npmPublication.gitHead, mainHead)) {
    fail('The latest npm package source commit cannot be found on main.');
  }
  let graphBase;
  if (isAncestor(repoRoot, githubReleaseSource, npmPublication.gitHead)) {
    graphBase = npmPublication.gitHead;
  } else if (isAncestor(repoRoot, npmPublication.gitHead, githubReleaseSource)) {
    graphBase = githubReleaseSource;
  } else {
    fail('The latest GitHub Release and npm package sources are not ordered on main.');
  }
  const work = makeReleaseWorklist(repoRoot, {
    mainHead,
    anchorCommit: graphBase,
    anchorSource: graphBase,
    existingCandidates: candidatesBySource,
    tagInfo: tags,
    releasesByTag,
    latestVersion,
    latestGitHubVersion: latestPublished.version,
    npmVersion: npmPublication.version,
    npmGitHead: npmPublication.gitHead
  });

  const allStableVersions = tags.map(tag => tag.version);
  let highestVersion = allStableVersions.length ? maxVersion([...allStableVersions, latestVersion]) : latestVersion;
  let previousCandidate = work.graphBase;
  let finalCandidate = null;
  const items = [];
  const today = date || new Date().toISOString().slice(0, 10);
  setReleaseIdentity(repoRoot);

  for (const pending of work.pending) {
    if (!pending.newCandidate) {
      const candidate = pending;
      if (!isAncestor(repoRoot, candidate.sourceCommit, candidate.candidateCommit || candidate.commit)) {
        fail(`Existing candidate for ${candidate.sourceCommit} does not descend from its source commit.`);
      }
      const commit = candidate.candidateCommit || candidate.commit;
      if (!isAncestor(repoRoot, previousCandidate, commit) && previousCandidate !== commit) {
        fail(`Existing candidate ${candidate.tag} does not include the preceding versioned release.`);
      }
      const version = parseStableVersion(candidate.version);
      items.push({ sourceCommit: candidate.sourceCommit, version, candidateCommit: commit, tag: `v${version}` });
      previousCandidate = commit;
      if (semver.gt(version, highestVersion)) highestVersion = version;
      finalCandidate = commit;
      continue;
    }

    const reservedVersions = [...allStableVersions, ...items.map(item => item.version)];
    const candidate = createCandidate(repoRoot, {
      sourceCommit: pending.sourceCommit,
      previousCandidate,
      highestVersion,
      reservedVersions,
      date: today,
      repository,
      mainHead
    });
    items.push(candidate);
    previousCandidate = candidate.candidateCommit;
    highestVersion = candidate.version;
    finalCandidate = candidate.candidateCommit;
  }

  items.sort((left, right) => semver.compare(left.version, right.version));
  const uniqueVersions = new Set();
  for (const item of items) {
    if (uniqueVersions.has(item.version)) fail(`Release plan contains duplicate version ${item.version}.`);
    uniqueVersions.add(item.version);
    if (tagVersion(item.tag) !== item.version) fail(`Release plan tag ${item.tag} does not match its version.`);
  }

  if (finalCandidate && !isAncestor(repoRoot, mainHead, finalCandidate) && !isAncestor(repoRoot, finalCandidate, mainHead)) {
    fail(`Final release candidate ${finalCandidate} is not a fast-forward from main ${mainHead}.`);
  }

  return {
    schemaVersion: 1,
    repository,
    createdAt: new Date().toISOString(),
    mainHead,
    graphBase: work.graphBase,
    sourceCommits: work.sources,
    latestPublishedTag: baseline.tag,
    latestPublishedVersion: latestVersion,
    latestNpmVersion: npmPublication.version,
    latestNpmGitHead: npmPublication.gitHead,
    finalCandidate,
    items
  };
}

function exportPlan(repoRoot, plan, outputDirectory) {
  fs.mkdirSync(outputDirectory, { recursive: true });
  const planPath = path.join(outputDirectory, 'release-plan.json');
  fs.writeFileSync(planPath, `${JSON.stringify(plan, null, 2)}\n`, 'utf8');
  const bundlePath = path.join(outputDirectory, 'candidates.bundle');
  if (plan.finalCandidate) {
    runGit(['update-ref', 'refs/heads/augx-release-candidates', plan.finalCandidate], repoRoot);
    runGit(['bundle', 'create', bundlePath, 'refs/heads/augx-release-candidates'], repoRoot);
  }
  return { planPath, bundlePath };
}

function writeGitHubOutput(name, value) {
  const output = process.env.GITHUB_OUTPUT;
  if (!output) return;
  const delimiter = `AUGX_${crypto.randomBytes(12).toString('hex')}`;
  fs.appendFileSync(output, `${name}<<${delimiter}\n${value}\n${delimiter}\n`, 'utf8');
}

function createAssetSet({ repoRoot, assetDirectory, version, sourceCommit, candidateCommit, workflowRunId }) {
  const packageJson = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package.json'), 'utf8'));
  const packageLock = JSON.parse(fs.readFileSync(path.join(repoRoot, 'package-lock.json'), 'utf8'));
  const canonicalVersion = fs.readFileSync(path.join(repoRoot, 'VERSION'), 'utf8').trim();
  parseStableVersion(version, 'release version');
  if (canonicalVersion !== version || packageJson.version !== version || packageLock.version !== version
      || packageLock.packages?.['']?.version !== version) {
    fail(`Packed source version metadata does not match release version ${version}.`);
  }
  const packageDir = path.resolve(assetDirectory);
  fs.mkdirSync(packageDir, { recursive: true });
  const packed = JSON.parse(runNpm(['pack', '--ignore-scripts', '--json', '--pack-destination', packageDir], { cwd: repoRoot }));
  if (!Array.isArray(packed) || packed.length !== 1 || !packed[0].filename) fail('npm pack did not produce exactly one package artifact.');
  if (packageJson.version !== version || packed[0].id !== `${packageJson.name}@${version}`) {
    fail(`Packed package version does not match release version ${version}.`);
  }
  const packedPath = path.join(packageDir, packed[0].filename);
  const packagePath = path.join(packageDir, 'package.tgz');
  fs.renameSync(packedPath, packagePath);
  const digest = crypto.createHash('sha256').update(fs.readFileSync(packagePath)).digest('hex');
  fs.writeFileSync(path.join(packageDir, 'package.tgz.sha256'), `${digest}  package.tgz\n`, 'utf8');
  const provenance = {
    schemaVersion: 1,
    packageName: packageJson.name,
    version,
    tag: `v${version}`,
    sourceCommit,
    releaseCommit: candidateCommit,
    sha256: digest,
    workflowRunId: String(workflowRunId || '')
  };
  fs.writeFileSync(path.join(packageDir, 'provenance.json'), `${JSON.stringify(provenance, null, 2)}\n`, 'utf8');
  const changelog = fs.readFileSync(path.join(repoRoot, 'CHANGELOG.md'), 'utf8');
  fs.writeFileSync(path.join(packageDir, 'release-notes.md'), `${extractChangelogSection(changelog, version)}\n`, 'utf8');
  return provenance;
}

function verifyAssetSet(repoRoot, assetDirectory, item, repository) {
  const packagePath = path.join(assetDirectory, 'package.tgz');
  const checksumPath = path.join(assetDirectory, 'package.tgz.sha256');
  const provenancePath = path.join(assetDirectory, 'provenance.json');
  const notesPath = path.join(assetDirectory, 'release-notes.md');
  for (const file of [packagePath, checksumPath, provenancePath, notesPath]) {
    if (!fs.existsSync(file)) fail(`Release asset is missing: ${path.basename(file)}.`);
  }
  const digest = crypto.createHash('sha256').update(fs.readFileSync(packagePath)).digest('hex');
  const checksum = fs.readFileSync(checksumPath, 'utf8').trim();
  if (checksum !== `${digest}  package.tgz`) fail(`Release package checksum is invalid for ${item.version}.`);
  const provenance = JSON.parse(fs.readFileSync(provenancePath, 'utf8'));
  const candidatePackage = JSON.parse(gitShow(repoRoot, `${item.candidateCommit}:package.json`));
  const candidateLock = JSON.parse(gitShow(repoRoot, `${item.candidateCommit}:package-lock.json`));
  const candidateVersion = gitShow(repoRoot, `${item.candidateCommit}:VERSION`).trim();
  if (candidateVersion !== item.version || candidatePackage.version !== item.version || candidateLock.version !== item.version
      || candidateLock.packages?.['']?.version !== item.version) {
    fail(`Candidate ${item.candidateCommit} has unsynchronized version metadata.`);
  }
  if (provenance.schemaVersion !== 1 || provenance.packageName !== candidatePackage.name
      || provenance.version !== item.version || provenance.tag !== item.tag || provenance.sourceCommit !== item.sourceCommit
      || provenance.releaseCommit !== item.candidateCommit || provenance.sha256 !== digest
      || !/^\d+$/.test(String(provenance.workflowRunId || ''))) {
    fail(`Release provenance does not match candidate ${item.candidateCommit}.`);
  }
  const notes = fs.readFileSync(notesPath, 'utf8').trim();
  const expectedNotes = extractChangelogSection(gitShow(repoRoot, `${item.candidateCommit}:CHANGELOG.md`), item.version);
  if (notes !== expectedNotes) fail(`Release notes do not match candidate ${item.candidateCommit}.`);
  return [
    { name: 'package.tgz', path: packagePath, contentType: 'application/gzip', digest },
    { name: 'package.tgz.sha256', path: checksumPath, contentType: 'text/plain; charset=utf-8', digest: crypto.createHash('sha256').update(fs.readFileSync(checksumPath)).digest('hex') },
    { name: 'provenance.json', path: provenancePath, contentType: 'application/json', digest: crypto.createHash('sha256').update(fs.readFileSync(provenancePath)).digest('hex') }
  ].map(asset => ({ ...asset, repository }));
}

async function verifyExistingRelease({ fetchImpl, apiBase, token, repository, item, assets, notes }) {
  const release = await requestGitHub(fetchImpl, {
    apiBase,
    repository,
    token,
    url: `/repos/${repository}/releases/tags/${encodeURIComponent(item.tag)}`,
    allowNotFound: true
  });
  if (!release) return null;
  if (release.tag_name !== item.tag || release.draft || release.prerelease || release.body !== notes) {
    fail(`Existing GitHub Release ${item.tag} conflicts with the validated candidate or release notes.`);
  }
  const present = new Map((release.assets || []).map(asset => [asset.name, asset]));
  for (const asset of assets) {
    const existing = present.get(asset.name);
    if (existing && existing.digest !== `sha256:${asset.digest}`) {
      fail(`Existing release asset ${asset.name} on ${item.tag} has a conflicting digest.`);
    }
  }
  return release;
}

async function preflightPublishPlan({ repoRoot, plan, assetsRoot, repository, token, apiBase, fetchImpl }) {
  if (plan.repository !== repository) fail('Release plan repository does not match GITHUB_REPOSITORY.');
  if (!Array.isArray(plan.items)) fail('Release plan has no candidate list.');
  if (!/^[0-9a-f]{40}$/i.test(plan.mainHead || '') || !plan.finalCandidate) fail('Release plan is missing its main or final candidate commit.');

  const items = [...plan.items].sort((left, right) => semver.compare(left.version, right.version));
  const versions = new Set();
  const sources = new Set();
  let previousVersion = null;
  for (const item of items) {
    const version = parseStableVersion(item.version, 'candidate version');
    if (item.tag !== `v${version}`) fail(`Candidate tag ${item.tag} does not match ${version}.`);
    if (!/^[0-9a-f]{40}$/i.test(item.candidateCommit || '') || !/^[0-9a-f]{40}$/i.test(item.sourceCommit || '')) {
      fail(`Candidate ${version} is missing a full source or candidate commit ID.`);
    }
    if (versions.has(version) || (previousVersion && semver.gte(previousVersion, version))) {
      fail(`Release plan contains duplicate or unordered version ${version}.`);
    }
    if (sources.has(item.sourceCommit)) fail(`Release plan contains more than one candidate for source ${item.sourceCommit}.`);
    versions.add(version);
    sources.add(item.sourceCommit);
    previousVersion = version;

    const candidateExists = spawnSync('git', ['cat-file', '-e', `${item.candidateCommit}^{commit}`], {
      cwd: repoRoot,
      encoding: 'utf8',
      windowsHide: true
    });
    if (candidateExists.error) throw candidateExists.error;
    if (candidateExists.status !== 0) fail(`Candidate commit ${item.candidateCommit} is unavailable in the validated bundle.`);
    if (commitVersion(repoRoot, item.candidateCommit) !== version) fail(`Candidate ${item.candidateCommit} has a conflicting VERSION.`);
    if (!isAncestor(repoRoot, item.sourceCommit, item.candidateCommit)) fail(`Candidate ${version} does not contain its source commit.`);
    const trailers = commitTrailers(commitMessage(repoRoot, item.candidateCommit));
    if (trailers[RELEASE_SOURCE_TRAILER] !== item.sourceCommit || trailers[RELEASE_VERSION_TRAILER] !== version) {
      fail(`Candidate ${version} has conflicting release identity trailers.`);
    }

    const assetDirectory = path.join(assetsRoot, `release-assets-${version}`);
    const assets = verifyAssetSet(repoRoot, assetDirectory, item, repository);
    if (assets.length !== 3) fail(`Candidate ${version} has an incomplete release asset set.`);

    const local = spawnSync('git', ['rev-parse', '--verify', `refs/tags/${item.tag}^{commit}`], {
      cwd: repoRoot,
      encoding: 'utf8',
      windowsHide: true
    });
    if (local.error) throw local.error;
    if (local.status === 0 && local.stdout.trim() !== item.candidateCommit) {
      fail(`Existing local tag ${item.tag} points to a different commit.`);
    }
    const remote = inspectRemoteTag(repoRoot, item.tag);
    if (remote.exists && remote.target !== item.candidateCommit) {
      fail(`Existing remote tag ${item.tag} points to a different commit.`);
    }

    const notes = fs.readFileSync(path.join(assetDirectory, 'release-notes.md'), 'utf8').trim();
    await verifyExistingRelease({ fetchImpl, apiBase, token, repository, item, assets, notes });
  }
  if (items.at(-1).candidateCommit !== plan.finalCandidate) fail('Release plan final candidate does not match its last version.');
  if (!isAncestor(repoRoot, plan.mainHead, plan.finalCandidate)) fail('Final candidate is not a fast-forward from its planned main commit.');
  for (const item of items) {
    if (!isAncestor(repoRoot, item.candidateCommit, plan.finalCandidate)) {
      fail(`Candidate ${item.version} is not included in the final main commit.`);
    }
  }
  return items;
}

function parseLsRemoteTags(output) {
  const found = new Map();
  for (const line of output.split(/\r?\n/).filter(Boolean)) {
    const [sha, ref] = line.split(/\s+/);
    if (ref) found.set(ref, sha);
  }
  return found;
}

function inspectRemoteTag(repoRoot, tag) {
  const output = runGit(['ls-remote', '--tags', 'origin', `refs/tags/${tag}`, `refs/tags/${tag}^{}`], repoRoot);
  const refs = parseLsRemoteTags(output);
  const ref = `refs/tags/${tag}`;
  const peeled = `${ref}^{}`;
  const target = refs.get(peeled) || refs.get(ref) || null;
  return { exists: Boolean(target), target };
}

function ensureLocalTag(repoRoot, item) {
  const local = spawnSync('git', ['rev-parse', '--verify', `refs/tags/${item.tag}^{commit}`], {
    cwd: repoRoot,
    encoding: 'utf8',
    windowsHide: true
  });
  if (local.status === 0) {
    if (local.stdout.trim() !== item.candidateCommit) fail(`Existing local tag ${item.tag} points to a different commit.`);
    return;
  }
  const remote = inspectRemoteTag(repoRoot, item.tag);
  if (remote.exists) {
    if (remote.target !== item.candidateCommit) fail(`Existing remote tag ${item.tag} points to a different commit.`);
    runGit(['fetch', 'origin', `refs/tags/${item.tag}:refs/tags/${item.tag}`], repoRoot);
    const fetched = runGit(['rev-parse', `${item.tag}^{commit}`], repoRoot);
    if (fetched !== item.candidateCommit) fail(`Fetched remote tag ${item.tag} points to a different commit.`);
    return;
  }
  const message = `Release ${item.tag}\n\n${RELEASE_SOURCE_TRAILER}: ${item.sourceCommit}\n${RELEASE_VERSION_TRAILER}: ${item.version}`;
  runGit(['tag', '-a', item.tag, item.candidateCommit, '-m', message], repoRoot);
}

function ensureRemoteTag(repoRoot, item) {
  const remote = inspectRemoteTag(repoRoot, item.tag);
  if (remote.exists) {
    if (remote.target !== item.candidateCommit) fail(`Remote tag ${item.tag} points to ${remote.target}, expected ${item.candidateCommit}.`);
    return;
  }
  runGit(['push', 'origin', `refs/tags/${item.tag}`], repoRoot);
  const afterPush = inspectRemoteTag(repoRoot, item.tag);
  if (!afterPush.exists) fail(`Remote tag ${item.tag} was not created.`);
  if (afterPush.target !== item.candidateCommit) fail(`Remote tag ${item.tag} resolved to an unexpected commit.`);
}

async function ensureReleaseAssets({ repoRoot = process.cwd(), fetchImpl = fetch, apiBase, token, repository, item, assetDirectory }) {
  const encodedTag = encodeURIComponent(item.tag);
  const releaseUrl = `/repos/${repository}/releases/tags/${encodedTag}`;
  let release = await requestGitHub(fetchImpl, { apiBase, repository, token, url: releaseUrl, allowNotFound: true });
  const assets = verifyAssetSet(repoRoot, assetDirectory, item, repository);
  const notes = fs.readFileSync(path.join(assetDirectory, 'release-notes.md'), 'utf8').trim();
  if (!release) {
    release = await requestGitHub(fetchImpl, {
      apiBase,
      repository,
      token,
      method: 'POST',
      url: `/repos/${repository}/releases`,
      body: {
        tag_name: item.tag,
        target_commitish: item.candidateCommit,
        name: `Augment Extensions ${item.tag}`,
        body: notes,
        draft: false,
        prerelease: false,
        make_latest: 'legacy'
      }
    });
  } else {
    if (release.tag_name !== item.tag || release.draft || release.prerelease || release.body !== notes) {
      fail(`Existing GitHub Release ${item.tag} conflicts with the validated candidate or release notes.`);
    }
  }

  if (!release || !Number.isInteger(release.id) || typeof release.upload_url !== 'string') {
    fail(`GitHub did not return a valid release object for ${item.tag}.`);
  }
  const present = new Map((release.assets || []).map(asset => [asset.name, asset]));
  const uploadRoot = release.upload_url.replace(/\{[^}]*\}$/, '');
  for (const asset of assets) {
    const existing = present.get(asset.name);
    if (existing) {
      if (existing.digest !== `sha256:${asset.digest}`) {
        fail(`Existing release asset ${asset.name} on ${item.tag} has a conflicting digest.`);
      }
      continue;
    }
    const uploadUrl = new URL(uploadRoot);
    uploadUrl.searchParams.set('name', asset.name);
    const buffer = fs.readFileSync(asset.path);
    await requestGitHub(fetchImpl, {
      apiBase,
      repository,
      token,
      method: 'POST',
      url: uploadUrl.toString(),
      body: buffer,
      binary: { contentType: asset.contentType }
    });
  }
  return { id: release.id, tag: item.tag, commit: item.candidateCommit };
}

function synchronizeMain(repoRoot, plan) {
  if (!plan.finalCandidate || !plan.items.length) return { updated: false, reason: 'no-pending-candidates' };
  const remoteHead = runGit(['ls-remote', 'origin', 'refs/heads/main'], repoRoot).split(/\s+/)[0];
  if (!remoteHead) fail('Could not read origin/main before release publication.');
  if (remoteHead !== plan.mainHead) {
    if (isAncestor(repoRoot, plan.finalCandidate, remoteHead)) return { updated: false, reason: 'already-on-main' };
    fail('origin/main advanced after release planning; rerun to validate the updated main history.');
  }
  if (isAncestor(repoRoot, plan.finalCandidate, remoteHead)) return { updated: false, reason: 'already-on-main' };
  if (!isAncestor(repoRoot, remoteHead, plan.finalCandidate)) {
    fail('Validated release candidate cannot fast-forward origin/main.');
  }
  runGit(['push', 'origin', `${plan.finalCandidate}:refs/heads/main`], repoRoot);
  const resolved = runGit(['ls-remote', 'origin', 'refs/heads/main'], repoRoot).split(/\s+/)[0];
  if (resolved !== plan.finalCandidate) fail('origin/main did not resolve to the validated final release candidate.');
  return { updated: true, reason: 'fast-forwarded' };
}

async function publishPlan({ repoRoot = process.cwd(), plan, assetsRoot, repository, token, apiBase, fetchImpl = fetch }) {
  if (!token) fail('GITHUB_TOKEN is required to publish releases.');
  if (!plan || !Array.isArray(plan.items)) fail('Release plan has no candidate list.');
  if (plan.items.length === 0) return { published: [], main: { updated: false, reason: 'no-pending-candidates' } };

  const items = await preflightPublishPlan({ repoRoot, plan, assetsRoot, repository, token, apiBase, fetchImpl });
  setReleaseIdentity(repoRoot);
  const main = synchronizeMain(repoRoot, plan);
  const published = [];
  for (const item of items) {
    const assetDirectory = path.join(assetsRoot, `release-assets-${item.version}`);
    ensureLocalTag(repoRoot, item);
    ensureRemoteTag(repoRoot, item);
    const result = await ensureReleaseAssets({ repoRoot, fetchImpl, apiBase, token, repository, item, assetDirectory });
    published.push(result);
  }
  return { published, main };
}

function parseCliArgs(args) {
  const result = {};
  for (let index = 0; index < args.length; index++) {
    const item = args[index];
    if (!item.startsWith('--')) fail(`Unexpected argument: ${item}`);
    const key = item.slice(2);
    const value = args[index + 1];
    if (!value || value.startsWith('--')) fail(`Missing value for --${key}.`);
    result[key] = value;
    index++;
  }
  return result;
}

async function main() {
  const [command, ...argv] = process.argv.slice(2);
  const args = parseCliArgs(argv);
  const repoRoot = path.resolve(process.env.GITHUB_WORKSPACE || process.cwd());
  if (command === 'plan') {
    const plan = await buildReleasePlan({
      repoRoot,
      repository: process.env.GITHUB_REPOSITORY,
      token: process.env.GITHUB_TOKEN,
      apiBase: process.env.GITHUB_API_URL || 'https://api.github.com'
    });
    const outputDirectory = path.resolve(args.output || '.release-plan');
    const exported = exportPlan(repoRoot, plan, outputDirectory);
    writeGitHubOutput('has_candidates', String(plan.items.length > 0));
    writeGitHubOutput('main_head', plan.mainHead);
    writeGitHubOutput('final_candidate', plan.finalCandidate || '');
    process.stdout.write(`Prepared ${plan.items.length} versioned release candidate(s).\n`);
    process.stdout.write(`Plan: ${exported.planPath}\n`);
    return;
  }
  if (command === 'pack-assets') {
    const provenance = createAssetSet({
      repoRoot,
      assetDirectory: path.resolve(args.directory || '.release-assets'),
      version: args.version,
      sourceCommit: args.source,
      candidateCommit: args.commit,
      workflowRunId: process.env.GITHUB_RUN_ID
    });
    process.stdout.write(`Packaged ${provenance.packageName}@${provenance.version} with SHA-256 ${provenance.sha256}.\n`);
    return;
  }
  if (command === 'publish') {
    const plan = JSON.parse(fs.readFileSync(path.resolve(args.plan || '.release-plan/release-plan.json'), 'utf8'));
    const result = await publishPlan({
      repoRoot,
      plan,
      assetsRoot: path.resolve(args.assets || '.release-assets'),
      repository: process.env.GITHUB_REPOSITORY,
      token: process.env.GITHUB_TOKEN,
      apiBase: process.env.GITHUB_API_URL || 'https://api.github.com'
    });
    process.stdout.write(`Published or verified ${result.published.length} GitHub Release(s). Main update: ${result.main.reason}.\n`);
    return;
  }
  fail('Usage: node scripts/release-automation.cjs <plan|pack-assets|publish> [options]');
}

if (require.main === module) {
  main().catch(error => {
    process.stderr.write(`Release automation failed: ${cleanSourceText(error.message)}\n`);
    process.exitCode = 1;
  });
}

module.exports = {
  API_VERSION,
  RELEASE_SOURCE_TRAILER,
  RELEASE_VERSION_TRAILER,
  RELEASE_INTERNAL_TRAILER,
  allocateVersion,
  buildReleasePlan,
  changelogAnchor,
  commitTrailers,
  createAssetSet,
  createChangelogEntry,
  ensureReleaseAssets,
  extractChangelogSection,
  insertChangelogEntry,
  latestNpmPublication,
  listGitHubReleases,
  maxVersion,
  parseStableVersion,
  publishPlan,
  resolveNpmCli,
  stablePublishedReleases,
  stageReleaseFiles,
  tagVersion,
  validateNpmPublication,
  updateReadme,
  verifyAssetSet
};
