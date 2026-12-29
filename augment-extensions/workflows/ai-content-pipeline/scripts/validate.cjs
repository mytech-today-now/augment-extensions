#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');
const Ajv = require('ajv');

const moduleRoot = path.resolve(__dirname, '..');
const repositoryRoot = path.resolve(moduleRoot, '../../..');
const moduleSystemPath = path.join(repositoryRoot, 'cli', 'dist', 'utils', 'module-system.js');
const manifestPath = path.join(moduleRoot, 'module.json');
const readmePath = path.join(moduleRoot, 'README.md');
const moduleId = 'workflows/ai-content-pipeline';
const updateCount = process.argv.includes('--update-count');

function fail(message) {
  throw new Error(message);
}

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (error) {
    fail(`${path.relative(repositoryRoot, filePath)} is not valid JSON: ${error.message}`);
  }
}

function listFiles(directory, relative = '') {
  return fs.readdirSync(path.join(directory, relative), { withFileTypes: true })
    .flatMap(entry => {
      const child = relative ? path.join(relative, entry.name) : entry.name;
      return entry.isDirectory() ? listFiles(directory, child) : [child.split(path.sep).join('/')];
    })
    .sort();
}

function updateCharacterCount(calculateModuleCharacterCount) {
  for (let attempt = 0; attempt < 10; attempt += 1) {
    const manifest = readJson(manifestPath);
    const count = calculateModuleCharacterCount(moduleRoot);
    const readme = fs.readFileSync(readmePath, 'utf8');
    if (!/^Character Count: \d+$/m.test(readme)) fail('README.md must contain a Character Count line');
    const updatedReadme = readme.replace(/^Character Count: \d+$/m, `Character Count: ${count}`);
    if (manifest.augment.characterCount === count && updatedReadme === readme) return count;
    manifest.augment.characterCount = count;
    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');
    fs.writeFileSync(readmePath, updatedReadme, 'utf8');
  }
  fail('Character count did not stabilize after 10 updates');
}

function ensureWithin(root, target) {
  const relative = path.relative(root, target);
  return relative === '' || (!relative.startsWith(`..${path.sep}`) && relative !== '..' && !path.isAbsolute(relative));
}

function validateMarkdownLinks(files) {
  const errors = [];
  const linkPattern = /!?\[[^\]]*\]\(([^)]+)\)/g;
  for (const file of files.filter(item => item.endsWith('.md'))) {
    const absolute = path.join(moduleRoot, file);
    const content = fs.readFileSync(absolute, 'utf8');
    for (const match of content.matchAll(linkPattern)) {
      let destination = match[1].trim().split(/\s+/)[0];
      if (destination.startsWith('<') && destination.endsWith('>')) {
        destination = destination.slice(1, -1);
      }
      if (!destination || /^(?:https?:|mailto:|data:|#)/i.test(destination)) continue;
      const localPath = decodeURIComponent(destination.split('#')[0].split('?')[0]);
      if (!localPath) continue;
      const resolved = path.resolve(path.dirname(absolute), localPath);
      if (!ensureWithin(repositoryRoot, resolved)) {
        errors.push(`${file}: link escapes the package root: ${destination}`);
      } else if (!fs.existsSync(resolved) || !fs.statSync(resolved).isFile()) {
        errors.push(`${file}: missing local link target: ${destination}`);
      }
    }
  }
  if (errors.length) fail(errors.join('\n'));
  return files.filter(file => file.endsWith('.md')).length;
}

function validateExampleRelations(jsonFiles) {
  const errors = [];
  for (const file of jsonFiles.filter(item => item.endsWith('/evidence-map.json'))) {
    const data = readJson(path.join(moduleRoot, file));
    const sourceIds = new Set(data.sources.map(source => source.sourceId));
    const claimIds = new Set(data.claims.map(claim => claim.claimId));
    for (const claim of data.claims) {
      if (claim.status === 'supported' && claim.evidenceIds.length === 0) {
        errors.push(`${file}: supported claim ${claim.claimId} has no evidence`);
      }
      for (const sourceId of claim.evidenceIds) {
        if (!sourceIds.has(sourceId)) errors.push(`${file}: claim ${claim.claimId} references missing source ${sourceId}`);
      }
    }
    for (const source of data.sources) {
      for (const claimId of source.claimIds) {
        if (!claimIds.has(claimId)) errors.push(`${file}: source ${source.sourceId} references missing claim ${claimId}`);
      }
    }
  }

  for (const file of jsonFiles.filter(item => item.endsWith('/pipeline-state.json'))) {
    const state = readJson(path.join(moduleRoot, file));
    if (state.revisionCount > state.maxRevisions) errors.push(`${file}: revisionCount exceeds maxRevisions`);
    if (state.status === 'approved' && state.approval.status !== 'approved') {
      errors.push(`${file}: approved state lacks an approved human decision`);
    }
  }

  for (const file of jsonFiles.filter(item => item.endsWith('/final-handoff.json'))) {
    const handoff = readJson(path.join(moduleRoot, file));
    if (handoff.status === 'approved') {
      if (handoff.approval.status !== 'approved') errors.push(`${file}: approved handoff lacks approval`);
      if (handoff.approval.artifactRef !== handoff.artifactRef || handoff.approval.artifactRevision !== handoff.artifactRevision) {
        errors.push(`${file}: approval is not bound to the handed-off artifact revision`);
      }
      if (handoff.unresolvedRisks.length > 0) errors.push(`${file}: approved handoff has unresolved risks`);
    }
  }

  if (errors.length) fail(errors.join('\n'));
}

function main() {
  if (process.argv.slice(2).some(argument => argument !== '--update-count')) {
    fail('Usage: node scripts/validate.cjs [--update-count]');
  }
  if (!fs.existsSync(moduleSystemPath)) {
    fail('Build the Augx CLI first with npm run build so the canonical module helper is available');
  }

  process.chdir(repositoryRoot);
  const {
    calculateModuleCharacterCount,
    discoverModules,
    validateModuleCategory,
    validateModuleStructure
  } = require(moduleSystemPath);

  if (updateCount) updateCharacterCount(calculateModuleCharacterCount);

  const manifest = readJson(manifestPath);
  if (manifest.name !== 'ai-content-pipeline' || manifest.type !== 'workflows' || manifest.augment?.category !== 'workflows') {
    fail('Manifest identity or workflow category is incorrect');
  }
  if (!Array.isArray(manifest.dependencies) || manifest.dependencies.length !== 0) {
    fail('Companion modules are optional; dependencies must remain an empty array');
  }

  const structure = validateModuleStructure(moduleRoot);
  if (!structure.valid) fail(`Module structure is invalid:\n${structure.errors.join('\n')}`);
  const discovered = discoverModules().filter(module => module.fullName === moduleId);
  if (discovered.length !== 1) fail(`Expected one discovered module ${moduleId}, found ${discovered.length}`);
  const category = validateModuleCategory(discovered[0]);
  if (!category.valid) fail(`Module category is invalid:\n${category.errors.join('\n')}`);

  const actualFiles = listFiles(moduleRoot);
  const declaredFiles = manifest.files.slice().sort();
  if (JSON.stringify(actualFiles) !== JSON.stringify(declaredFiles)) {
    fail(`Manifest file inventory differs from disk. Actual: ${actualFiles.join(', ')}`);
  }

  const expectedAssets = declaredFiles.filter(file => file === 'README.md' || file === 'sources.md' || /^(rules|examples|schemas|templates|scripts)\//.test(file));
  const declaredAssets = manifest.guiAssets.slice().sort();
  if (new Set(declaredAssets).size !== declaredAssets.length) fail('guiAssets contains duplicate entries');
  if (JSON.stringify(expectedAssets.slice().sort()) !== JSON.stringify(declaredAssets)) {
    fail('guiAssets must include README, sources, rules, examples, schemas, and templates exactly once');
  }

  const allJsonFiles = declaredFiles.filter(file => file.endsWith('.json'));
  for (const file of allJsonFiles) readJson(path.join(moduleRoot, file));

  const ajv = new Ajv({ allErrors: true, strict: true });
  const schemas = new Map();
  for (const file of declaredFiles.filter(item => item.startsWith('schemas/') && item.endsWith('.schema.json'))) {
    const schema = readJson(path.join(moduleRoot, file));
    const name = path.basename(file).replace(/\.schema\.json$/, '');
    if (schemas.has(name)) fail(`Duplicate schema name: ${name}`);
    schemas.set(name, ajv.compile(schema));
  }
  const validatedFixtures = [];
  for (const file of declaredFiles.filter(item => /^(templates|examples)\/.+\.json$/.test(item))) {
    const name = path.basename(file, '.json');
    const validate = schemas.get(name);
    if (!validate) fail(`${file} has no matching schema ${name}.schema.json`);
    const value = readJson(path.join(moduleRoot, file));
    if (!validate(value)) {
      fail(`${file} failed ${name}.schema.json:\n${ajv.errorsText(validate.errors, { separator: '\n' })}`);
    }
    validatedFixtures.push(file);
  }

  validateExampleRelations(declaredFiles.filter(file => /^examples\/.+\.json$/.test(file)));
  const markdownCount = validateMarkdownLinks(declaredFiles);
  const actualCount = calculateModuleCharacterCount(moduleRoot);
  if (manifest.augment.characterCount !== actualCount) {
    fail(`Character count mismatch: manifest declares ${manifest.augment.characterCount}, canonical helper reports ${actualCount}`);
  }
  const readme = fs.readFileSync(readmePath, 'utf8');
  if (!new RegExp(`^Character Count: ${actualCount}$`, 'm').test(readme)) {
    fail(`README.md character count does not match ${actualCount}`);
  }

  console.log(`Validated ${declaredFiles.length} manifest files, ${schemas.size} schemas, ${validatedFixtures.length} JSON templates and examples, and ${markdownCount} Markdown files.`);
  console.log(`Canonical module character count: ${actualCount}`);
}

try {
  main();
} catch (error) {
  console.error(`AI content pipeline validation failed: ${error.message}`);
  process.exitCode = 1;
}
