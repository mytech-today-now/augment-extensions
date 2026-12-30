import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { ResolvedModule } from '../cli/src/adapters/types';

const resolverState = vi.hoisted(() => ({ modules: [] as ResolvedModule[] }));

vi.mock('@cli/lib/module-resolver', async () => {
  const actual = await vi.importActual<typeof import('@cli/lib/module-resolver')>('@cli/lib/module-resolver');
  return {
    ...actual,
    resolveLinkedModules: () => resolverState.modules,
  };
});

import { exportCommand } from '../cli/src/commands/export';
import { EXIT } from '../cli/src/lib/export-runner';
import { EXPORT_TARGETS, MIRROR_TOOLS } from '../cli/src/types/coordination-export';

let root: string;
let log: ReturnType<typeof vi.spyOn>;
let error: ReturnType<typeof vi.spyOn>;
const originalTimestamp = process.env.AUGX_FAKE_NOW;
const START = '<!-- AUGX MANAGED BLOCK START -->';

function moduleWith(content: string): ResolvedModule {
  return {
    id: 'coding-standards/native-export-fixture',
    version: '1.2.3',
    rootPath: path.join(root, 'synthetic-module'),
    rulesFiles: [{ relativePath: 'rules/main.md', content }],
    examplesFiles: [],
  };
}

function file(relativePath: string): string {
  return path.join(root, relativePath);
}

function contentAt(relativePath: string): string {
  return fs.readFileSync(file(relativePath), 'utf8');
}

beforeEach(() => {
  root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-native-export-'));
  fs.mkdirSync(path.join(root, '.augment'), { recursive: true });
  fs.writeFileSync(path.join(root, '.augment', 'extensions.json'), JSON.stringify({ version: '1.0.0', modules: [] }), 'utf8');
  resolverState.modules = [moduleWith('# Native export fixture\nRULE_CONTENT')];
  process.env.AUGX_FAKE_NOW = '2026-12-30T12:00:00Z';
  process.exitCode = 0;
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
  error = vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  if (originalTimestamp === undefined) delete process.env.AUGX_FAKE_NOW;
  else process.env.AUGX_FAKE_NOW = originalTimestamp;
  fs.rmSync(root, { recursive: true, force: true });
  process.exitCode = 0;
});

describe('native instruction and skill exports', () => {
  it('adds static export targets while leaving per-module mirrors unchanged', () => {
    expect(EXPORT_TARGETS).toHaveLength(7);
    expect(MIRROR_TOOLS).toEqual(['claude-code', 'cursor', 'windsurf', 'copilot']);
  });

  it('preserves AGENTS.md bytes outside its managed block and updates only owned content', async () => {
    const agentsPath = file('AGENTS.md');
    const userContent = '# User instructions\r\nKeep CRLF and this text.\r\n';
    fs.writeFileSync(agentsPath, userContent, 'utf8');

    expect(await exportCommand({ target: 'agents-md', projectRoot: root })).toBe(EXIT.OK);
    const first = contentAt('AGENTS.md');
    expect(first.startsWith(userContent)).toBe(true);
    expect(first).toContain(START);
    expect(first).toContain('RULE_CONTENT');
    expect(first).toContain('Static linked guidance only');
    expect(first.slice(0, first.indexOf(START))).toBe(userContent);

    const userSuffix = '\r\n## User-owned text after the Augx block.\r\n';
    fs.writeFileSync(agentsPath, `${first}${userSuffix}`, 'utf8');

    expect(await exportCommand({ target: 'agents-md', projectRoot: root })).toBe(EXIT.OK);
    expect(contentAt('AGENTS.md')).toBe(`${first}${userSuffix}`);

    resolverState.modules = [moduleWith('# Native export fixture\nUPDATED_RULE_CONTENT')];
    expect(await exportCommand({ target: 'agents-md', projectRoot: root })).toBe(EXIT.OK);
    const updated = contentAt('AGENTS.md');
    expect(updated.slice(0, updated.indexOf(START))).toBe(userContent);
    expect(updated.endsWith(userSuffix)).toBe(true);
    expect(updated).toContain('UPDATED_RULE_CONTENT');
    expect(updated).not.toContain('\nRULE_CONTENT\n');

    const edited = updated.replace('UPDATED_RULE_CONTENT', 'LOCAL_EDIT');
    fs.writeFileSync(agentsPath, edited, 'utf8');
    expect(await exportCommand({ target: 'agents-md', projectRoot: root })).toBe(EXIT.DRIFT);
    expect(contentAt('AGENTS.md')).toBe(edited);
    expect(await exportCommand({ target: 'agents-md', projectRoot: root, force: true })).toBe(EXIT.OK);
    expect(contentAt('AGENTS.md')).not.toContain('LOCAL_EDIT');
    expect(contentAt('AGENTS.md').startsWith(userContent)).toBe(true);
  });

  it('refuses malformed or duplicate AGENTS.md ownership markers even with force', async () => {
    const malformed = `${START}\nfirst\n${START}\nsecond\n<!-- AUGX MANAGED BLOCK END -->\n`;
    fs.writeFileSync(file('AGENTS.md'), malformed, 'utf8');
    expect(await exportCommand({ target: 'agents-md', projectRoot: root, force: true })).toBe(EXIT.DRIFT);
    expect(contentAt('AGENTS.md')).toBe(malformed);
    expect(error.mock.calls.flat().join('\n')).toContain('malformed or duplicate');
  });

  it('writes valid skills and refuses edited generated content unless forced', async () => {
    const skillPath = path.join('.agents', 'skills', 'augx-guidance', 'SKILL.md');
    expect(await exportCommand({ target: 'agents-skills', projectRoot: root })).toBe(EXIT.OK);
    const generated = contentAt(skillPath);
    expect(generated).toMatch(/^---\nname: augx-guidance\ndescription: .+\n---\n/);
    expect(generated).toContain('augx-integrity-sha256: ');
    expect(generated).toContain('Static linked guidance only');
    expect(generated).toContain('RULE_CONTENT');

    const edited = generated.replace('RULE_CONTENT', 'LOCAL_SKILL_EDIT');
    fs.writeFileSync(file(skillPath), edited, 'utf8');
    expect(await exportCommand({ target: 'agents-skills', projectRoot: root })).toBe(EXIT.DRIFT);
    expect(contentAt(skillPath)).toBe(edited);
    expect(await exportCommand({ target: 'agents-skills', projectRoot: root, force: true })).toBe(EXIT.OK);
    expect(contentAt(skillPath)).toContain('RULE_CONTENT');
    expect(contentAt(skillPath)).not.toContain('LOCAL_SKILL_EDIT');
  });

  it('previews complete content without writing and escapes terminal control characters', async () => {
    resolverState.modules = [moduleWith('# Preview\nred\u001b[31m text')];
    expect(await exportCommand({ target: 'claude-skills', projectRoot: root, previewContent: true })).toBe(EXIT.OK);
    const output = log.mock.calls.flat().join('\n');
    expect(output).toContain('BEGIN AUGX PREVIEW');
    expect(output).toContain('claude-skills');
    expect(output).toContain('\\u001b');
    expect(fs.existsSync(file(path.join('.claude', 'skills', 'augx-guidance', 'SKILL.md')))).toBe(false);
  });

  it('rejects native target output paths outside the selected project', async () => {
    const external = path.resolve(root, '..', 'augx-native-export-outside.md');
    expect(await exportCommand({ target: 'agents-md', projectRoot: root, output: external })).toBe(EXIT.IO);
    expect(fs.existsSync(external)).toBe(false);
    expect(error.mock.calls.flat().join('\n')).toContain('must stay inside the selected project');
  });

  it('rejects a native target reached through a symlinked parent outside the project', async () => {
    const outside = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-native-export-outside-'));
    try {
      fs.symlinkSync(outside, path.join(root, '.agents'), 'junction');
    } catch (cause) {
      fs.rmSync(outside, { recursive: true, force: true });
      const code = (cause as NodeJS.ErrnoException).code;
      if (code === 'EPERM' || code === 'EACCES' || code === 'ENOTSUP') return;
      throw cause;
    }
    try {
      expect(await exportCommand({ target: 'agents-skills', projectRoot: root })).toBe(EXIT.IO);
      expect(fs.readdirSync(outside)).toEqual([]);
    } finally {
      fs.rmSync(outside, { recursive: true, force: true });
    }
  });
});
