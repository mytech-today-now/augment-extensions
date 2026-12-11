import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, describe, expect, it } from 'vitest';
import { syncOpenSpecToCoordination } from '../openspec-sync';

const fixtureRoots: string[] = [];

interface SyncFixture {
  manifestPath: string;
  openSpecDir: string;
  root: string;
  specPath: string;
}

function createFixture(
  specRelativePath: string,
  frontmatter: string,
  existingSpec: Record<string, unknown>,
  existingRelativePath?: string
): SyncFixture {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-openspec-sync-'));
  fixtureRoots.push(root);

  const openSpecDir = path.join(root, 'openspec');
  const specPath = path.join(openSpecDir, specRelativePath);
  const manifestDir = path.join(root, '.augment');
  const manifestPath = path.join(manifestDir, 'coordination.json');
  fs.mkdirSync(path.dirname(specPath), { recursive: true });
  fs.mkdirSync(manifestDir, { recursive: true });
  fs.writeFileSync(specPath, `---\n${frontmatter}\n---\n\n# Fixture spec\n`, 'utf-8');

  fs.writeFileSync(manifestPath, `${JSON.stringify({
    version: '1.0.0',
    lastUpdated: '2026-12-01T00:00:00.000Z',
    specs: {
      'tracked-spec': {
        path: existingRelativePath ? path.join(openSpecDir, existingRelativePath) : specPath,
        ...existingSpec
      }
    },
    tasks: { 'bd-preserved': { title: 'Manual task', status: 'open' } },
    rules: { 'manual-rule': { path: 'rules/manual.md' } },
    files: { 'manual.txt': { createdBy: 'bd-preserved' } },
    extensionBlock: { nested: ['keep', { enabled: true }] }
  }, null, 2)}\n`, 'utf-8');

  return { manifestPath, openSpecDir, root, specPath };
}

function readManifest(manifestPath: string): Record<string, any> {
  return JSON.parse(fs.readFileSync(manifestPath, 'utf-8'));
}

afterEach(() => {
  for (const root of fixtureRoots.splice(0)) {
    const absoluteRoot = path.resolve(root);
    const tempRoot = `${path.resolve(os.tmpdir())}${path.sep}`;
    if (!absoluteRoot.startsWith(tempRoot)) {
      throw new Error('Refusing to remove an OpenSpec fixture outside the temp directory');
    }
    fs.rmSync(absoluteRoot, { recursive: true, force: true });
  }
});

describe('OpenSpec coordination sync', () => {
  it('reports no update when the existing record matches current source', () => {
    const existingSpec = {
      status: 'active',
      relatedTasks: ['bd-linked'],
      relatedRules: ['coordination-system.md'],
      affectedFiles: ['src/**'],
      dependencies: ['base-spec'],
      manualMetadata: { owner: 'maintainer' }
    };
    const fixture = createFixture('specs/current.md', [
      'id: tracked-spec',
      'status: active',
      'relatedTasks:',
      '  - bd-linked',
      'relatedRules:',
      '  - coordination-system.md',
      'affectedFiles:',
      '  - src/**',
      'dependencies:',
      '  - base-spec'
    ].join('\n'), existingSpec);

    const result = syncOpenSpecToCoordination(fixture.openSpecDir, fixture.manifestPath);
    const manifest = readManifest(fixture.manifestPath);

    expect(result).toEqual({ added: 0, updated: 0, removed: 0 });
    expect(manifest.specs['tracked-spec']).toEqual({ path: fixture.specPath, ...existingSpec });
    expect(manifest.extensionBlock).toEqual({ nested: ['keep', { enabled: true }] });
  });

  it('counts a status-only change once and preserves unowned record fields', () => {
    const existingSpec = {
      status: 'active',
      relatedTasks: ['bd-linked'],
      relatedRules: ['coordination-system.md'],
      affectedFiles: ['src/**'],
      dependencies: ['base-spec'],
      manualMetadata: { owner: 'maintainer' }
    };
    const fixture = createFixture('specs/current.md', [
      'id: tracked-spec',
      'status: archived',
      'relatedTasks:',
      '  - bd-linked',
      'relatedRules:',
      '  - coordination-system.md',
      'affectedFiles:',
      '  - src/**',
      'dependencies:',
      '  - base-spec'
    ].join('\n'), existingSpec);

    const result = syncOpenSpecToCoordination(fixture.openSpecDir, fixture.manifestPath);
    const manifest = readManifest(fixture.manifestPath);

    expect(result).toEqual({ added: 0, updated: 1, removed: 0 });
    expect(manifest.specs['tracked-spec']).toEqual({
      path: fixture.specPath,
      ...existingSpec,
      status: 'archived'
    });
  });

  it('refreshes a moved spec and all changed metadata as one update', () => {
    const existingSpec = {
      status: 'active',
      relatedTasks: ['bd-old'],
      relatedRules: ['old-rule.md'],
      affectedFiles: ['old/**'],
      dependencies: ['old-dependency'],
      manualMetadata: { owner: 'maintainer' }
    };
    const fixture = createFixture('changes/renamed/spec.md', [
      'id: tracked-spec',
      'status: active',
      'relatedTasks:',
      '  - bd-new',
      'relatedRules:',
      '  - new-rule.md',
      'affectedFiles:',
      '  - new/**',
      'dependencies:',
      '  - new-dependency'
    ].join('\n'), existingSpec, 'specs/old.md');

    const result = syncOpenSpecToCoordination(fixture.openSpecDir, fixture.manifestPath);
    const manifest = readManifest(fixture.manifestPath);

    expect(result).toEqual({ added: 0, updated: 1, removed: 0 });
    expect(Object.keys(manifest.specs)).toEqual(['tracked-spec']);
    expect(manifest.specs['tracked-spec']).toEqual({
      path: fixture.specPath,
      status: 'active',
      relatedTasks: ['bd-new'],
      relatedRules: ['new-rule.md'],
      affectedFiles: ['new/**'],
      dependencies: ['new-dependency'],
      manualMetadata: { owner: 'maintainer' }
    });
    expect(manifest.tasks['bd-preserved']).toEqual({ title: 'Manual task', status: 'open' });
    expect(manifest.rules['manual-rule']).toEqual({ path: 'rules/manual.md' });
    expect(manifest.files['manual.txt']).toEqual({ createdBy: 'bd-preserved' });
    expect(manifest.extensionBlock).toEqual({ nested: ['keep', { enabled: true }] });
  });

  it('resets omitted optional frontmatter fields to their defaults', () => {
    const existingSpec = {
      status: 'archived',
      relatedTasks: ['bd-old'],
      relatedRules: ['old-rule.md'],
      affectedFiles: ['old/**'],
      dependencies: ['old-dependency'],
      manualMetadata: { owner: 'maintainer' }
    };
    const fixture = createFixture('specs/minimal.md', 'id: tracked-spec', existingSpec);

    const result = syncOpenSpecToCoordination(fixture.openSpecDir, fixture.manifestPath);
    const manifest = readManifest(fixture.manifestPath);

    expect(result).toEqual({ added: 0, updated: 1, removed: 0 });
    expect(manifest.specs['tracked-spec']).toEqual({
      path: fixture.specPath,
      status: 'active',
      relatedTasks: [],
      relatedRules: [],
      affectedFiles: [],
      dependencies: [],
      manualMetadata: { owner: 'maintainer' }
    });
  });
});
