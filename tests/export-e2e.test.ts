/**
 * End-to-end export test (acceptance criterion I1).
 *
 * Drives the real `exportCommand` against a synthetic two-module project
 * (a `coding-standards/typescript-standards` module and a
 * `workflows/openspec-workflow` module) and verifies:
 *
 *   1. All four Phase-1 destination files are written and match committed
 *      goldens under `tests/fixtures/cross-platform-e2e/goldens/`. Goldens
 *      are managed by Vitest's `toMatchFileSnapshot` helper; regenerate
 *      with `npx vitest run -u`.
 *   2. A second `augx export --target all` against the unchanged fixture
 *      produces byte-identical output (the runner takes the `equivalent`
 *      branch and skips the write).
 *
 * `@cli/lib/module-resolver` is mocked so the resolved-module set stays
 * deterministic; `AUGX_FAKE_NOW` pins the timestamp so the banner is
 * stable across hosts.
 *
 * See: openspec/changes/cross-platform/tests/test-plan.md (I1)
 * See: openspec/specs/cross-platform/export-command.md
 */

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import type { ResolvedModule } from '@cli/adapters/types';
import type { MirrorEntry } from '@cli/types/coordination-export';
import { allAdapters } from '@cli/adapters';
import { inspectManagedBlock } from '@cli/lib/generated-content-safety';
import { DEFAULT_EXPORT_IGNORE } from '@cli/types/coordination-export';
import { mirrorModule } from '@cli/lib/mirror-runner';

const resolverMocks = vi.hoisted(() => ({
  modules: [] as ResolvedModule[],
  calls: 0,
  ignorePatterns: [] as string[],
}));

function claudeAggregateFromGolden(golden: string): string {
  const block = inspectManagedBlock(golden);
  if (block.status !== 'valid') {
    throw new Error('Claude export golden must have one valid managed aggregate block');
  }
  return `${block.body}\n`;
}

vi.mock('@cli/lib/module-resolver', async () => {
  const actual = await vi.importActual<typeof import('@cli/lib/module-resolver')>(
    '@cli/lib/module-resolver'
  );
  const glob = await vi.importActual<typeof import('@cli/utils/glob-match')>(
    '@cli/utils/glob-match'
  );
  return {
    ...actual,
    resolveLinkedModules: (_projectRoot: string, ignorePatterns: readonly string[]) => {
      resolverMocks.calls += 1;
      resolverMocks.ignorePatterns = [...ignorePatterns];
      const isIgnored = (relativePath: string) =>
        ignorePatterns.some((pattern) =>
          glob.matchesGlob(relativePath, pattern, { dot: true })
        );
      return resolverMocks.modules.map((module) => ({
        ...module,
        rulesFiles: module.rulesFiles.filter((file) => !isIgnored(file.relativePath)),
        examplesFiles: module.examplesFiles.filter((file) => !isIgnored(file.relativePath)),
      }));
    },
  };
});

import { exportCommand, readAugxVersion } from '@cli/commands/export';
import { aggregate, buildExportMeta, EXIT } from '@cli/lib/export-runner';

const FIXED_TIMESTAMP = '2026-05-25T12:00:00Z';

const GOLDENS_DIR = path.resolve(
  __dirname,
  'fixtures',
  'cross-platform-e2e',
  'goldens'
);
const PACKAGE_JSON_PATH = path.resolve(__dirname, '..', 'package.json');
const AUGX_VERSION_LINE = /^<!-- augx-version: ([^\r\n]+) -->$/m;
const NORMALIZED_AUGX_VERSION_LINE = '<!-- augx-version: <package.json> -->';

function readBannerVersion(content: string, source: string): string {
  const match = content.match(AUGX_VERSION_LINE);
  if (!match) {
    throw new Error(`${source} is missing its augx-version banner line`);
  }
  return match[1];
}

function replaceBannerVersion(content: string, version: string): string {
  if (!AUGX_VERSION_LINE.test(content)) {
    throw new Error('Expected export content to contain an augx-version banner line');
  }
  return content.replace(AUGX_VERSION_LINE, `<!-- augx-version: ${version} -->`);
}

function normalizeBannerVersion(content: string): string {
  return content.replace(AUGX_VERSION_LINE, NORMALIZED_AUGX_VERSION_LINE);
}

function versionOnlyDriftMessage(
  actual: string,
  golden: string,
  goldenPath: string,
  packageVersion: string
): string | undefined {
  const normalizedActual = normalizeLineEndings(actual);
  const normalizedGolden = normalizeLineEndings(golden);
  if (
    normalizedActual === normalizedGolden ||
    normalizeBannerVersion(normalizedActual) !==
      normalizeBannerVersion(normalizedGolden)
  ) {
    return undefined;
  }

  const goldenVersion = readBannerVersion(golden, goldenPath);
  return `Only the augx-version banner differs in ${path.basename(goldenPath)} (golden: ${goldenVersion}, package.json: ${packageVersion}). Regenerate the export goldens with npx vitest run tests/export-e2e.test.ts -u.`;
}

function assertSameContentExceptVersion(
  actual: string,
  golden: string,
  goldenPath: string
): void {
  if (
    normalizeBannerVersion(normalizeLineEndings(actual)) !==
    normalizeBannerVersion(normalizeLineEndings(golden))
  ) {
    throw new Error(
      `Refusing to update ${path.basename(goldenPath)} because non-version content differs`
    );
  }
}

function updateVersionOnlyGolden(
  actual: string,
  golden: string,
  goldenPath: string,
  packageVersion: string
): void {
  assertSameContentExceptVersion(actual, golden, goldenPath);
  const tempPath = `${goldenPath}.${process.pid}.${Date.now()}.tmp`;
  let fileDescriptor: number | undefined;
  let tempCreated = false;

  try {
    fileDescriptor = fs.openSync(tempPath, 'wx');
    tempCreated = true;
    fs.writeFileSync(
      fileDescriptor,
      replaceBannerVersion(golden, packageVersion),
      'utf-8'
    );
    fs.closeSync(fileDescriptor);
    fileDescriptor = undefined;
    fs.renameSync(tempPath, goldenPath);
    tempCreated = false;
  } catch (error) {
    if (fileDescriptor !== undefined) {
      try {
        fs.closeSync(fileDescriptor);
      } catch {
        // Preserve the original update error.
      }
    }
    if (tempCreated) {
      try {
        fs.unlinkSync(tempPath);
      } catch {
        // Preserve the original golden and update error.
      }
    }
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(
      `Unable to safely refresh ${path.basename(goldenPath)}; original golden is unchanged: ${reason}`
    );
  }
}

function normalizeLineEndings(content: string): string {
  return content.replace(/\r\n/g, '\n');
}

/** TypeScript-standards module body. Stable on purpose so source-hash is pinned. */
const TS_RULE_BODY = `# TypeScript Standards

## Strict Mode

- Always enable strict mode in tsconfig.json.
- Avoid \`any\`; prefer \`unknown\` with narrowing.
- All public functions must have explicit return types.
`;

/** OpenSpec-workflow module body. */
const OS_RULE_BODY = `# OpenSpec Workflow

## Drafting

- Create proposal.md before writing code.
- Define spec deltas under specs/.
- Break work into tasks.md.
`;

function makeModule(
  id: string,
  ruleRelativePath: string,
  body: string
): ResolvedModule {
  return {
    id,
    version: '1.0.0',
    rootPath: `/virtual/${id}`,
    rulesFiles: [{ relativePath: ruleRelativePath, content: body }],
    examplesFiles: [],
  };
}

/** All four destinations, paired with the golden file used for comparison. */
const TARGETS: Array<{
  tool: string;
  relPath: string;
  goldenName: string;
}> = [
  { tool: 'claude-code', relPath: 'CLAUDE.md', goldenName: 'CLAUDE.md' },
  {
    tool: 'cursor',
    relPath: path.join('.cursor', 'rules', 'augx.mdc'),
    goldenName: 'cursor.augx.mdc',
  },
  { tool: 'windsurf', relPath: '.windsurfrules', goldenName: 'windsurfrules' },
  {
    tool: 'copilot',
    relPath: path.join('.github', 'copilot-instructions.md'),
    goldenName: 'copilot-instructions.md',
  },
];

describe('augx export --target all (I1, end-to-end)', () => {
  let tmp: string;
  let cwdSpy: ReturnType<typeof vi.spyOn>;
  const originalEnv = process.env.AUGX_FAKE_NOW;

  beforeEach(() => {
    tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-i1-'));
    fs.mkdirSync(path.join(tmp, '.augment'), { recursive: true });
    fs.writeFileSync(
      path.join(tmp, '.augment', 'extensions.json'),
      JSON.stringify({ version: '1.0.0', modules: [] }, null, 2),
      'utf-8'
    );
    cwdSpy = vi.spyOn(process, 'cwd').mockReturnValue(tmp);
    process.env.AUGX_FAKE_NOW = FIXED_TIMESTAMP;
    resolverMocks.modules = [
      makeModule(
        'coding-standards/typescript-standards',
        'rules/strict-mode.md',
        TS_RULE_BODY
      ),
      makeModule(
        'workflows/openspec-workflow',
        'rules/drafting.md',
        OS_RULE_BODY
      ),
    ];
    resolverMocks.calls = 0;
    resolverMocks.ignorePatterns = [];
    process.exitCode = 0;
  });

  afterEach(() => {
    cwdSpy.mockRestore();
    if (originalEnv === undefined) {
      delete process.env.AUGX_FAKE_NOW;
    } else {
      process.env.AUGX_FAKE_NOW = originalEnv;
    }
    fs.rmSync(tmp, { recursive: true, force: true });
    process.exitCode = 0;
  });

  it('writes four files matching committed goldens and re-exports byte-identically', async () => {
    // First export: produces the four target files.
    const first = await exportCommand({ target: 'all' });
    expect(first).toBe(EXIT.OK);

    const firstSnapshot: Record<string, string> = {};
    for (const t of TARGETS) {
      const abs = path.join(tmp, t.relPath);
      expect(fs.existsSync(abs), `expected ${t.relPath} after first export`).toBe(
        true
      );
      firstSnapshot[t.tool] = fs.readFileSync(abs, 'utf-8');
    }

    // The package.json version is the source for the generated banner. The
    // goldens intentionally pin that version, so report version-only drift
    // with an actionable message while keeping the complete golden match.
    const packageVersion = (
      JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, 'utf-8')) as { version: string }
    ).version;
    const updateSnapshots =
      expect.getState().snapshotState.snapshotUpdateState === 'all';

    if (updateSnapshots) {
      // Validate every target before writing any golden so a content mismatch
      // cannot leave a partially refreshed set.
      for (const t of TARGETS) {
        const goldenPath = path.join(GOLDENS_DIR, t.goldenName);
        const golden = fs.readFileSync(goldenPath, 'utf-8');
        const actual = firstSnapshot[t.tool];
        assertSameContentExceptVersion(actual, golden, goldenPath);
        expect(readBannerVersion(actual, t.tool)).toBe(packageVersion);
      }

      for (const t of TARGETS) {
        const goldenPath = path.join(GOLDENS_DIR, t.goldenName);
        const golden = fs.readFileSync(goldenPath, 'utf-8');
        const actual = firstSnapshot[t.tool];
        if (actual !== golden) {
          updateVersionOnlyGolden(actual, golden, goldenPath, packageVersion);
        }
      }
    }

    for (const t of TARGETS) {
      const goldenPath = path.join(GOLDENS_DIR, t.goldenName);
      const actual = firstSnapshot[t.tool];
      const golden = fs.readFileSync(goldenPath, 'utf-8');
      const actualVersion = readBannerVersion(actual, t.tool);

      expect(
        actualVersion,
        `${t.tool} augx-version must come from the root package.json`
      ).toBe(packageVersion);

      const driftMessage = versionOnlyDriftMessage(
        actual,
        golden,
        goldenPath,
        packageVersion
      );
      expect(driftMessage, driftMessage ?? `${t.goldenName} must match its export`).toBeUndefined();

      await expect(actual).toMatchFileSnapshot(goldenPath);
    }

    // Second export against the unchanged fixture: drift = equivalent,
    // no write, files unchanged byte-for-byte.
    const second = await exportCommand({ target: 'all' });
    expect(second).toBe(EXIT.OK);
    for (const t of TARGETS) {
      const abs = path.join(tmp, t.relPath);
      const after = fs.readFileSync(abs, 'utf-8');
      expect(
        after,
        `${t.relPath} must be byte-identical on idempotent re-export`
      ).toBe(firstSnapshot[t.tool]);
    }
  });

  it.each(['export-then-mirror', 'mirror-then-export'] as const)(
    'preserves Claude aggregate and include content for %s',
    async (order) => {
      const project = path.join(tmp, order);
      const moduleIds = [
        'workflows/claude-ownership-fixture',
        'coding-standards/claude-second-fixture',
      ];
      const modules = moduleIds.map((moduleId, index) => {
        const sourceRoot = path.join(project, 'augment-extensions', ...moduleId.split('/'));
        const sourceFile = path.join(sourceRoot, 'rules', 'main.md');
        const ruleContent = [
          `# Claude ownership fixture ${index}`,
          `RULE_SENTINEL_${index}`,
        ].join('\n');
        fs.mkdirSync(path.dirname(sourceFile), { recursive: true });
        fs.writeFileSync(sourceFile, ruleContent, 'utf-8');
        return {
          ...makeModule(moduleId, 'rules/main.md', ruleContent),
          rootPath: sourceRoot,
        } satisfies ResolvedModule;
      });
      fs.mkdirSync(path.join(project, '.augment'), { recursive: true });
      fs.writeFileSync(
        path.join(project, '.augment', 'extensions.json'),
        JSON.stringify({ version: '1.0.0', modules: [] }),
        'utf-8'
      );

      resolverMocks.modules = modules;

      const mirror = (entries: readonly MirrorEntry[] = []) => modules.flatMap((module) => {
        const targetPrefix = `.claude/rules/${module.id.replace(/\//g, '-')}/`;
        const ownEntries = entries.filter((entry) => entry.targetPath.startsWith(targetPrefix));
        return mirrorModule(module, ['claude-code'], {
          projectRoot: project,
          augxVersion: '0.0.0-test',
          ignorePatterns: [],
          now: () => FIXED_TIMESTAMP,
          recordedByTarget: new Map(ownEntries.map((entry) => [entry.targetPath, entry] as const)),
        }).entries;
      });
      let entries: MirrorEntry[] = [];

      if (order === 'export-then-mirror') {
        expect(await exportCommand({ target: 'claude-code', projectRoot: project })).toBe(EXIT.OK);
        entries = mirror();
      } else {
        entries = mirror();
        expect(await exportCommand({ target: 'claude-code', projectRoot: project })).toBe(EXIT.OK);
      }

      const claudePath = path.join(project, 'CLAUDE.md');
      const combined = fs.readFileSync(claudePath, 'utf-8');
      expect(combined).toContain('AUGX MANAGED BLOCK START');
      expect(combined).toContain('AUGX CLAUDE MIRROR INCLUDES START');
      for (const [index, module] of modules.entries()) {
        expect(combined).toContain(`RULE_SENTINEL_${index}`);
        expect(combined).toContain(`claude/rules/${module.id.replace(/\//g, '-')}/`);
      }

      expect(await exportCommand({ target: 'claude-code', projectRoot: project })).toBe(EXIT.OK);
      mirror(entries);
      expect(fs.readFileSync(claudePath, 'utf-8')).toBe(combined);
    }
  );

  it('keeps every target golden banner synchronized with root package.json', () => {
    const packageVersion = readAugxVersion();

    for (const t of TARGETS) {
      const goldenPath = path.join(GOLDENS_DIR, t.goldenName);
      const golden = fs.readFileSync(goldenPath, 'utf-8');
      expect(
        readBannerVersion(golden, t.goldenName),
        `${t.tool} golden augx-version must match root package.json`
      ).toBe(packageVersion);
    }
  });

  it('uses an isolated package.json version in every target banner and golden', async () => {
    const isolatedVersion = '91.0.0';
    const isolatedPackagePath = path.join(tmp, 'package.json');
    fs.writeFileSync(
      isolatedPackagePath,
      JSON.stringify({ version: isolatedVersion }),
      'utf-8'
    );
    const isolatedPackageVersion = readAugxVersion(isolatedPackagePath);
    const meta = buildExportMeta({
      modules: resolverMocks.modules,
      ignorePatterns: [...DEFAULT_EXPORT_IGNORE],
      augxVersion: isolatedPackageVersion,
      now: () => FIXED_TIMESTAMP,
    });
    const adapters = allAdapters();

    for (const t of TARGETS) {
      const adapter = adapters.find(({ id }) => id === t.tool);
      expect(adapter, `missing adapter for ${t.tool}`).toBeDefined();
      const actual = aggregate(adapter!, meta, resolverMocks.modules);
      const goldenPath = path.join(GOLDENS_DIR, t.goldenName);
      const golden = fs.readFileSync(goldenPath, 'utf-8');
      const adapterGolden = t.tool === 'claude-code'
        ? claudeAggregateFromGolden(golden)
        : golden;
      const expected = replaceBannerVersion(adapterGolden, isolatedPackageVersion);

      expect(readBannerVersion(actual, t.tool)).toBe(isolatedVersion);
      expect(
        actual,
        `${t.tool} output should match its golden except for the package version`
      ).toBe(normalizeLineEndings(expected));
    }
  });

  it('explains version-only golden drift and keeps content drift strict', () => {
    const goldenPath = path.join(GOLDENS_DIR, 'CLAUDE.md');
    const golden = claudeAggregateFromGolden(fs.readFileSync(goldenPath, 'utf-8'));
    const packageVersion = readAugxVersion();
    const staleVersion = packageVersion === '3.10.5' ? '3.10.6' : '3.10.5';
    const actual = replaceBannerVersion(golden, packageVersion);
    const staleGolden = replaceBannerVersion(golden, staleVersion);

    const message = versionOnlyDriftMessage(
      actual,
      staleGolden,
      goldenPath,
      packageVersion
    );
    expect(message).toContain('Only the augx-version banner differs');
    expect(message).toContain('Regenerate the export goldens');

    const versionOnlyFixturePath = path.join(tmp, 'version-only-drift.md');
    fs.writeFileSync(versionOnlyFixturePath, staleGolden, 'utf-8');
    updateVersionOnlyGolden(
      actual,
      fs.readFileSync(versionOnlyFixturePath, 'utf-8'),
      versionOnlyFixturePath,
      packageVersion
    );
    const refreshedFixture = fs.readFileSync(versionOnlyFixturePath, 'utf-8');
    expect(readBannerVersion(refreshedFixture, versionOnlyFixturePath)).toBe(
      packageVersion
    );
    expect(normalizeBannerVersion(refreshedFixture)).toBe(
      normalizeBannerVersion(staleGolden)
    );

    const contentDrift = staleGolden.replace(
      '# TypeScript Standards',
      '# Changed module content'
    );
    const isolatedGoldenPath = path.join(tmp, 'content-drift.md');
    fs.writeFileSync(isolatedGoldenPath, contentDrift, 'utf-8');
    const isolatedGolden = fs.readFileSync(isolatedGoldenPath, 'utf-8');

    expect(
      versionOnlyDriftMessage(actual, isolatedGolden, goldenPath, packageVersion)
    ).toBeUndefined();
    expect(() =>
      updateVersionOnlyGolden(actual, isolatedGolden, isolatedGoldenPath, packageVersion)
    ).toThrow('because non-version content differs');
    expect(fs.readFileSync(isolatedGoldenPath, 'utf-8')).toBe(contentDrift);
    expect(() =>
      expect(normalizeLineEndings(actual)).toBe(
        normalizeLineEndings(isolatedGolden)
      )
    ).toThrow();
  });

  it.each([
    ['missing targets', {}, 'set "export.targets"'],
    ['empty targets', { targets: [] }, 'set "export.targets"'],
    ['non-array targets', { targets: 'cursor' }, 'Correct export.targets and rerun the command'],
    ['unsupported target', { targets: ['invalid-tool'] }, 'Correct export.targets and rerun the command'],
    ['mixed valid and invalid targets', { targets: ['cursor', 'invalid-tool'] }, 'Correct export.targets and rerun the command'],
    ['duplicate targets', { targets: ['cursor', 'cursor'] }, 'Correct export.targets and rerun the command'],
    ['null target value', { targets: [null] }, 'Correct export.targets and rerun the command'],
    ['number target value', { targets: [7] }, 'Correct export.targets and rerun the command'],
    ['object target value', { targets: [{}] }, 'Correct export.targets and rerun the command'],
    ['empty-string target value', { targets: [''] }, 'Correct export.targets and rerun the command'],
  ])('rejects %s before changing export outputs', async (_case, exportBlock, recoveryHint) => {
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: exportBlock }),
      'utf-8'
    );

    const output = path.join(tmp, 'preserved', 'rules.md');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    fs.writeFileSync(output, 'existing user output\n', 'utf-8');
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      const result = await exportCommand({ output });
      const diagnostic = errorSpy.mock.calls.flat().map(String).join('\n');

      expect(result).toBe(EXIT.USAGE);
      expect(diagnostic).toContain('.augment/coordination.json');
      expect(diagnostic).toContain('export.targets');
      expect(diagnostic).toContain(recoveryHint);
      expect(diagnostic).not.toContain('invalid-tool');
      expect(fs.readFileSync(output, 'utf-8')).toBe('existing user output\n');
      expect(fs.existsSync(path.join(tmp, '.cursor', 'rules', 'augx.mdc'))).toBe(false);
      expect(fs.existsSync(path.join(tmp, 'CLAUDE.md'))).toBe(false);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('exports every configured target when the complete list is valid', async () => {
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { targets: ['cursor', 'copilot'] } }),
      'utf-8'
    );

    const result = await exportCommand({});

    expect(result).toBe(EXIT.OK);
    expect(fs.existsSync(path.join(tmp, '.cursor', 'rules', 'augx.mdc'))).toBe(true);
    expect(fs.existsSync(path.join(tmp, '.github', 'copilot-instructions.md'))).toBe(true);
    expect(fs.existsSync(path.join(tmp, 'CLAUDE.md'))).toBe(false);
    expect(fs.existsSync(path.join(tmp, '.windsurfrules'))).toBe(false);
  });

  it('preserves default exclusions when ignore is absent or empty', async () => {
    const output = path.join(tmp, 'CLAUDE.md');
    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);
    const absentIgnoreOutput = fs.readFileSync(output, 'utf-8');
    expect(resolverMocks.ignorePatterns).toEqual(['**/examples/**']);

    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { ignore: [] } }),
      'utf-8'
    );
    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);

    expect(resolverMocks.ignorePatterns).toEqual(['**/examples/**']);
    expect(fs.readFileSync(output, 'utf-8')).toBe(absentIgnoreOutput);
  });

  it('keeps default exclusions when the coordination file is absent', async () => {
    resolverMocks.modules = [
      {
        ...makeModule('coding-standards/optional-config', 'rules/main.md', 'VISIBLE_RULE'),
        examplesFiles: [
          { relativePath: 'examples/default-exclusion.md', content: 'DEFAULT_EXCLUSION_SENTINEL' },
        ],
      },
    ];

    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);

    const output = fs.readFileSync(path.join(tmp, 'CLAUDE.md'), 'utf-8');
    expect(resolverMocks.ignorePatterns).toEqual(['**/examples/**']);
    expect(output).toContain('VISIBLE_RULE');
    expect(output).not.toContain('DEFAULT_EXCLUSION_SENTINEL');
  });

  it('keeps default exclusions when a valid coordination file omits the export block', async () => {
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ version: '1.0.0' }),
      'utf-8'
    );
    resolverMocks.modules = [
      {
        ...makeModule('coding-standards/optional-config', 'rules/main.md', 'VISIBLE_RULE'),
        examplesFiles: [
          { relativePath: 'examples/default-exclusion.md', content: 'DEFAULT_EXCLUSION_SENTINEL' },
        ],
      },
    ];

    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);

    const output = fs.readFileSync(path.join(tmp, 'CLAUDE.md'), 'utf-8');
    expect(resolverMocks.ignorePatterns).toEqual(['**/examples/**']);
    expect(output).toContain('VISIBLE_RULE');
    expect(output).not.toContain('DEFAULT_EXCLUSION_SENTINEL');
  });

  it.each([
    ['single target', 'claude-code', ['CLAUDE.md']],
    ['all targets', 'all', TARGETS.map(({ relPath }) => relPath)],
  ])('applies valid custom exclusions to %s output', async (_name, target, relPaths) => {
    const patterns = ['rules/private/**'];
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { ignore: patterns } }),
      'utf-8'
    );
    resolverMocks.modules = [
      {
        ...makeModule('coding-standards/custom-ignore', 'rules/main.md', 'VISIBLE_RULE_SENTINEL'),
        rulesFiles: [
          { relativePath: 'rules/main.md', content: 'VISIBLE_RULE_SENTINEL' },
          {
            relativePath: 'rules/private/custom-ignore-sentinel.md',
            content: 'CUSTOM_IGNORE_SENTINEL',
          },
        ],
      },
    ];

    expect(await exportCommand({ target })).toBe(EXIT.OK);
    expect(resolverMocks.ignorePatterns).toEqual(patterns);

    for (const relPath of relPaths) {
      const content = fs.readFileSync(path.join(tmp, relPath), 'utf-8');
      expect(content).toContain('VISIBLE_RULE_SENTINEL');
      expect(content).not.toContain('CUSTOM_IGNORE_SENTINEL');
    }
  });

  it('passes valid configured ignore patterns to the resolver unchanged', async () => {
    const patterns = ['rules/**/*.md', '**/generated/**'];
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { ignore: patterns } }),
      'utf-8'
    );

    expect(await exportCommand({ target: 'claude-code' })).toBe(EXIT.OK);
    expect(resolverMocks.ignorePatterns).toEqual(patterns);
  });

  it.each([
    ['string', 'PRIVATE_IGNORE_VALUE'],
    ['number', 42],
    ['object', { marker: 'PRIVATE_IGNORE_VALUE' }],
    ['mixed array', ['rules/**/*.md', 42]],
    ['empty pattern', ['']],
    ['whitespace-only pattern', ['  \t  ']],
    ['null', null],
  ])('rejects malformed export.ignore (%s) before resolution or output changes', async (_case, ignore) => {
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { targets: ['claude-code'], ignore } }),
      'utf-8'
    );
    const output = path.join(tmp, 'CLAUDE.md');
    const priorOutput = `user-owned output for ${String(_case)}\n`;
    fs.writeFileSync(output, priorOutput, 'utf-8');
    resolverMocks.calls = 0;
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      const result = await exportCommand({ target: 'claude-code' });
      const diagnostic = errorSpy.mock.calls.flat().map(String).join('\n');

      expect(result).toBe(EXIT.USAGE);
      expect(diagnostic).toContain('.augment/coordination.json');
      expect(diagnostic).toContain('export.ignore');
      expect(diagnostic).toContain('Correct export.ignore and rerun the command');
      expect(diagnostic).not.toContain('PRIVATE_IGNORE_VALUE');
      expect(diagnostic).not.toContain('42');
      expect(diagnostic).not.toContain('[object Object]');
      expect(resolverMocks.calls).toBe(0);
      expect(fs.readFileSync(output, 'utf-8')).toBe(priorOutput);
      expect(fs.existsSync(path.join(tmp, '.cursor', 'rules', 'augx.mdc'))).toBe(false);
      expect(fs.existsSync(path.join(tmp, '.github', 'copilot-instructions.md'))).toBe(false);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('rejects malformed JSON and preserves explicit output bytes before module resolution', async () => {
    const coordinationPath = path.join(tmp, '.augment', 'coordination.json');
    fs.writeFileSync(
      coordinationPath,
      JSON.stringify({ export: { ignore: ['rules/private/**'] } }),
      'utf-8'
    );
    fs.writeFileSync(
      coordinationPath,
      '{"export":{"ignore":["rules/private/**"]},"secret":"PRIVATE_CONFIG_SENTINEL"',
      'utf-8'
    );
    resolverMocks.modules = [
      {
        ...makeModule('coding-standards/malformed-config', 'rules/main.md', 'VISIBLE_RULE_SENTINEL'),
        rulesFiles: [
          { relativePath: 'rules/main.md', content: 'VISIBLE_RULE_SENTINEL' },
          {
            relativePath: 'rules/private/custom-ignore-sentinel.md',
            content: 'CUSTOM_IGNORE_SENTINEL',
          },
        ],
      },
    ];

    const output = path.join(tmp, 'preserved', 'custom.md');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    const priorBytes = Buffer.from('existing user-owned output\r\n', 'utf-8');
    fs.writeFileSync(output, priorBytes);
    resolverMocks.calls = 0;
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      const result = await exportCommand({
        target: 'claude-code',
        output,
        force: true,
      });
      const diagnostic = errorSpy.mock.calls.flat().map(String).join('\n');

      expect(result).toBe(EXIT.USAGE);
      expect(diagnostic).toContain('.augment/coordination.json');
      expect(diagnostic).toMatch(/valid JSON|syntax/i);
      expect(diagnostic).toContain('rerun');
      expect(diagnostic).not.toContain('PRIVATE_CONFIG_SENTINEL');
      expect(resolverMocks.calls).toBe(0);
      expect(fs.readFileSync(output)).toEqual(priorBytes);
      expect(fs.existsSync(path.join(tmp, 'CLAUDE.md'))).toBe(false);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('rejects malformed JSON for --target all before any adapter writes', async () => {
    const coordinationPath = path.join(tmp, '.augment', 'coordination.json');
    fs.writeFileSync(
      coordinationPath,
      JSON.stringify({ export: { ignore: ['rules/private/**'] } }),
      'utf-8'
    );
    fs.writeFileSync(coordinationPath, '{"export":{"ignore":[', 'utf-8');
    resolverMocks.calls = 0;
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      const result = await exportCommand({ target: 'all', force: true });
      const diagnostic = errorSpy.mock.calls.flat().map(String).join('\n');

      expect(result).toBe(EXIT.USAGE);
      expect(diagnostic).toContain('.augment/coordination.json');
      expect(resolverMocks.calls).toBe(0);
      for (const { relPath } of TARGETS) {
        expect(fs.existsSync(path.join(tmp, relPath))).toBe(false);
      }
    } finally {
      errorSpy.mockRestore();
    }
  });

  it.each([
    ['array root', '[]'],
    ['null export block', '{"export":null}'],
    ['array export block', '{"export":[]}'],
  ])('rejects structurally invalid coordination configuration (%s)', async (_case, config) => {
    fs.writeFileSync(path.join(tmp, '.augment', 'coordination.json'), config, 'utf-8');
    const output = path.join(tmp, 'preserved', 'rules.md');
    fs.mkdirSync(path.dirname(output), { recursive: true });
    const priorBytes = Buffer.from('existing user-owned output\n', 'utf-8');
    fs.writeFileSync(output, priorBytes);
    resolverMocks.calls = 0;
    const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {});

    try {
      const result = await exportCommand({ target: 'claude-code', output, force: true });
      const diagnostic = errorSpy.mock.calls.flat().map(String).join('\n');

      expect(result).toBe(EXIT.USAGE);
      expect(diagnostic).toContain('.augment/coordination.json');
      expect(diagnostic).toContain('object');
      expect(diagnostic).not.toContain(config);
      expect(resolverMocks.calls).toBe(0);
      expect(fs.readFileSync(output)).toEqual(priorBytes);
    } finally {
      errorSpy.mockRestore();
    }
  });

  it('preserves explicit --target precedence over invalid configured targets', async () => {
    fs.writeFileSync(
      path.join(tmp, '.augment', 'coordination.json'),
      JSON.stringify({ export: { targets: ['cursor', 'invalid-tool'] } }),
      'utf-8'
    );

    const result = await exportCommand({ target: 'copilot' });

    expect(result).toBe(EXIT.OK);
    expect(fs.existsSync(path.join(tmp, '.github', 'copilot-instructions.md'))).toBe(true);
    expect(fs.existsSync(path.join(tmp, '.cursor', 'rules', 'augx.mdc'))).toBe(false);
  });
});
