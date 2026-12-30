import * as crypto from 'crypto';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  _contextRefreshInternals,
  formatHostHookOutput,
  LIVE_CONTEXT_HOSTS,
  refreshContextForHost,
  type ContextHookInput,
  type ContextRefreshHost,
} from '../cli/src/lib/context-refresh';
import {
  ALL_CONTEXT_HOST_IDS,
  contextHostStatus,
  disableContextHost,
  disableSupportedContextHosts,
  resolveContextHost,
  previewContextHostDisable,
  previewContextHostSetup,
  setupSupportedContextHosts,
  setupContextHost,
} from '../cli/src/lib/context-hosts';
import { discoverModules, type Module } from '../cli/src/utils/module-system';

const temporaryRoots: string[] = [];

function temporaryRoot(name: string): string {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), `augx-${name}-`));
  temporaryRoots.push(root);
  return root;
}

function cleanup(): void {
  while (temporaryRoots.length > 0) {
    const root = temporaryRoots.pop()!;
    fs.rmSync(root, { recursive: true, force: true });
  }
}

function supportsFileSymlinks(): boolean {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-symlink-capability-'));
  try {
    const target = path.join(root, 'target.md');
    fs.writeFileSync(target, 'target', 'utf8');
    fs.symlinkSync(target, path.join(root, 'link.md'));
    return true;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'EPERM' || code === 'EACCES' || code === 'ENOTSUP') return false;
    throw error;
  } finally {
    fs.rmSync(root, { recursive: true, force: true });
  }
}

const fileSymlinksSupported = supportsFileSymlinks();

afterEach(cleanup);

interface ModuleFixture {
  module: Module;
  sourceRoot: string;
}

interface SavedSessionState {
  host: ContextRefreshHost;
  projectRoot: string;
  sessionKey: string;
  modules: Array<{ id: string; mode: 'all' | 'files'; files: string[] }>;
}

function makeModule(root: string, id: string, version: string, files: Record<string, string>, terms: string[] = []): ModuleFixture {
  const sourceRoot = path.join(root, 'modules', ...id.split('/'));
  fs.mkdirSync(sourceRoot, { recursive: true });
  for (const [relativePath, content] of Object.entries(files)) {
    const destination = path.join(sourceRoot, relativePath);
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, content, 'utf8');
  }
  const segments = id.split('/');
  const shortName = segments[segments.length - 1];
  const module: Module = {
    fullName: id,
    path: sourceRoot,
    rules: Object.keys(files).filter((file) => file.startsWith('rules/') && file.endsWith('.md')).map((file) => path.basename(file)),
    examples: [],
    metadata: {
      name: shortName,
      version,
      displayName: shortName.replace(/-/g, ' '),
      description: `${terms.join(' ')} rules for application work`,
      type: 'coding-standards',
      language: terms[0],
      tags: terms,
      keywords: terms,
    },
  };
  return { module, sourceRoot };
}

function manifest(root: string, entries: Array<{ name: string; version: string }>): void {
  const directory = path.join(root, '.augment');
  fs.mkdirSync(directory, { recursive: true });
  fs.writeFileSync(path.join(directory, 'extensions.json'), JSON.stringify({ version: '0.1.0', modules: entries }), 'utf8');
}

function optionsFor(
  root: string,
  modules: Module[],
  extra: Record<string, unknown> = {}
) {
  const moduleMap = new Map(modules.map((item) => [item.fullName, item]));
  return {
    stateDirectory: path.join(root, 'private-state'),
    resolveModule: (id: string) => moduleMap.get(id) ?? null,
    discoverModules: () => modules,
    now: () => new Date('2026-11-27T18:00:00.000Z'),
    ...extra,
  };
}

function readSavedSessionState(
  stateDirectory: string,
  sessionId?: string,
  host: SavedSessionState['host'] = 'codex'
): SavedSessionState {
  const states = readSavedSessionStates(stateDirectory);
  if (sessionId) {
    const state = states.find((item) => item.host === host && item.sessionKey === crypto.createHash('sha256')
      .update(`${host}\0${item.projectRoot}\0${sessionId}`, 'utf8').digest('hex'));
    if (!state) throw new Error(`No saved state found for session ${sessionId}.`);
    return state;
  }
  if (states.length !== 1) throw new Error(`Expected one saved session state file, found ${states.length}.`);
  return states[0];
}

function readSavedSessionStates(stateDirectory: string): SavedSessionState[] {
  const stateFiles: string[] = [];
  const visit = (directory: string) => {
    for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) visit(absolute);
      else if (entry.name.endsWith('.json')) stateFiles.push(absolute);
    }
  };
  if (fs.existsSync(stateDirectory)) visit(stateDirectory);
  return stateFiles.map((filePath) => JSON.parse(fs.readFileSync(filePath, 'utf8')) as SavedSessionState);
}

function hookInput(root: string, sessionId: string, event: string, prompt?: string, source?: string): ContextHookInput {
  return {
    session_id: sessionId,
    cwd: root,
    hook_event_name: event,
    ...(prompt === undefined ? {} : { prompt }),
    ...(source === undefined ? {} : { source }),
  };
}

describe('automatic linked module rule refresh', () => {
  it.each(['.f', '.for', '.ftn', '.f77', '.f90', '.f95', '.f03', '.f08', '.f18', '.F90'])('recognizes Fortran source suffix %s', (extension) => {
    expect(_contextRefreshInternals.promptTerms(`src/kernel${extension}`).has('fortran')).toBe(true);
  });

  it('recognizes Swift source suffixes', () => {
    expect(_contextRefreshInternals.promptTerms('src/Actor.swift').has('swift')).toBe(true);
  });

  it('recognizes Rust source suffixes without changing nearby language mappings', () => {
    expect(_contextRefreshInternals.promptTerms('src/lib.rs').has('rust')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('src/Actor.swift').has('swift')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('src/kernel.f90').has('fortran')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('src/engine.cpp').has('cpp')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('src/lib.rst').has('rust')).toBe(false);
  });

  it.each(['.tf', '.TF', '.tfvars', '.TFVARS', '.tf.json', '.TF.JSON', '.tfvars.json', '.TFVARS.JSON'])(
    'recognizes Terraform and HCL suffix %s', (extension) => {
      const terms = _contextRefreshInternals.promptTerms(`infra/main${extension}`);
      expect(terms.has('terraform')).toBe(true);
      expect(terms.has('hcl')).toBe(true);
    },
  );

  it('does not infer Terraform from generic JSON or lookalike suffixes', () => {
    for (const filePath of ['infra/config.json', 'infra/main.tf.json.bak', 'infra/vars.tfvars.json.txt']) {
      const terms = _contextRefreshInternals.promptTerms(filePath);
      expect(terms.has('terraform')).toBe(false);
      expect(terms.has('hcl')).toBe(false);
    }
  });

  it('selects Vue for SFC files while preserving JavaScript and TypeScript suffix behavior', () => {
    const root = temporaryRoot('vue-suffix');
    const vue = makeModule(root, 'coding-standards/vue', '1.0.0', {
      'rules/vue.md': '# Vue Components\nVUE_RULE_CONTENT',
    }, ['vue']);
    const javascript = makeModule(root, 'coding-standards/javascript', '1.0.0', {
      'rules/javascript.md': '# JavaScript Basics\nJAVASCRIPT_RULE_CONTENT',
    }, ['javascript']);
    const typescript = makeModule(root, 'coding-standards/typescript', '1.0.0', {
      'rules/typescript.md': '# TypeScript Basics\nTYPESCRIPT_RULE_CONTENT',
    }, ['typescript']);
    const modules = [vue.module, javascript.module, typescript.module];
    manifest(root, modules.map((module) => ({ name: module.fullName, version: '1.0.0' })));
    const options = optionsFor(root, modules);

    const vueResult = refreshContextForHost('codex', hookInput(
      root, 'vue-suffix', 'UserPromptSubmit', 'Review src/components/SearchPanel.vue',
    ), options);
    expect(vueResult.modules.map((module) => module.id).sort()).toEqual([
      'coding-standards/javascript',
      'coding-standards/vue',
    ]);
    expect(vueResult.additionalContext).toContain('VUE_RULE_CONTENT');
    expect(vueResult.additionalContext).toContain('JAVASCRIPT_RULE_CONTENT');
    expect(vueResult.additionalContext).not.toContain('TYPESCRIPT_RULE_CONTENT');

    const javascriptResult = refreshContextForHost('codex', hookInput(
      root, 'javascript-suffix', 'UserPromptSubmit', 'Review src/bootstrap.js',
    ), options);
    expect(javascriptResult.modules.map((module) => module.id)).toEqual(['coding-standards/javascript']);

    const typescriptResult = refreshContextForHost('codex', hookInput(
      root, 'typescript-suffix', 'UserPromptSubmit', 'Review src/bootstrap.ts',
    ), options);
    expect(typescriptResult.modules.map((module) => module.id)).toEqual(['coding-standards/typescript']);
  });

  it.each(['.R', '.r'])('recognizes R source suffix %s without treating ordinary R text as a language signal', (extension) => {
    expect(_contextRefreshInternals.promptTerms(`analysis/report${extension}`).has('r-language')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('Review the report.').has('r-language')).toBe(false);
    expect(_contextRefreshInternals.promptTerms('src/lib.rs').has('rust')).toBe(true);
  });

  it.each(['.lua', '.LUA'])('recognizes Lua source suffix %s without treating unrelated source suffixes as Lua', (extension) => {
    expect(_contextRefreshInternals.promptTerms(`scripts/sync${extension}`).has('lua')).toBe(true);
    expect(_contextRefreshInternals.promptTerms('scripts/sync.luau').has('lua')).toBe(false);
    expect(_contextRefreshInternals.promptTerms('scripts/sync.lua.txt').has('lua')).toBe(false);
  });

  it.each(['.asm', '.s', '.S'])('maps Assembly source suffix %s to generic Assembly only', (extension) => {
    const terms = _contextRefreshInternals.promptTerms(`src/engine${extension}`);
    expect(terms.has('assembly')).toBe(true);
    expect(terms.has('nasm')).toBe(false);
    expect(terms.has('x86-64')).toBe(false);
    expect(terms.has('elf64')).toBe(false);
    expect(terms.has('linux')).toBe(false);
  });

  it('does not infer Assembly from an unknown or lookalike suffix', () => {
    const terms = _contextRefreshInternals.promptTerms('src/engine.s86');
    expect(terms.has('assembly')).toBe(false);
  });

  it('selects linked AWS guidance from metadata tags without an AWS file-extension mapping', () => {
    const root = temporaryRoot('aws-metadata');
    const aws = discoverModules().find((module) => module.fullName === 'coding-standards/aws');
    expect(aws).toBeDefined();
    manifest(root, [{ name: aws!.fullName, version: aws!.metadata.version }]);

    expect(_contextRefreshInternals.promptTerms('infra/main.tf').has('aws')).toBe(false);
    expect(_contextRefreshInternals.promptTerms('infra/main.yaml').has('aws')).toBe(false);
    const result = refreshContextForHost('codex', hookInput(
      root,
      'aws-metadata-session',
      'UserPromptSubmit',
      'Review the AWS IAM policy and AWS SDK retry behavior.',
    ), optionsFor(root, [aws!]));

    expect(result.modules.map((item) => item.id)).toContain('coding-standards/aws');
    expect(result.additionalContext).toContain('Account Boundaries and Identity');
  });

  it('selects linked provider-neutral Terraform guidance for exact Terraform suffixes and explicit HCL requests', () => {
    const root = temporaryRoot('terraform-metadata');
    const terraform = discoverModules().find((module) => module.fullName === 'coding-standards/terraform');
    expect(terraform).toBeDefined();
    manifest(root, [{ name: terraform!.fullName, version: terraform!.metadata.version }]);
    const options = optionsFor(root, [terraform!]);

    for (const [sessionId, prompt] of [
      ['terraform-tf', 'Review infra/main.tf'],
      ['terraform-tfvars', 'Review infra/production.tfvars'],
      ['terraform-tf-json', 'Review infra/main.tf.json'],
      ['terraform-tfvars-json', 'Review infra/production.tfvars.json'],
      ['terraform-uppercase-json', 'Review infra/MAIN.TFVARS.JSON'],
      ['terraform-explicit-hcl', 'Review the HCL module interface'],
      ['terraform-explicit-name', 'Review the Terraform module interface'],
    ]) {
      const result = refreshContextForHost('codex', hookInput(root, sessionId, 'UserPromptSubmit', prompt), options);
      expect(result.modules.map((module) => module.id)).toContain('coding-standards/terraform');
      expect(result.additionalContext).toContain('### coding-standards/terraform');
    }

    const genericJson = refreshContextForHost('codex', hookInput(
      root, 'terraform-generic-json', 'UserPromptSubmit', 'Review infra/config.json',
    ), options);
    expect(genericJson.modules.map((module) => module.id)).not.toContain('coding-standards/terraform');
  });

  it('uses nested augment.language metadata to select a linked module', () => {
    const root = temporaryRoot('augment-language');
    const fixture = makeModule(root, 'coding-standards/language-metadata', '1.0.0', {
      'rules/language.md': '# Language guidance\nAUGMENT_LANGUAGE_RULE',
    });
    fixture.module.metadata.language = undefined;
    fixture.module.metadata.name = 'language-metadata';
    fixture.module.metadata.displayName = 'Language Metadata';
    fixture.module.metadata.description = 'General coding guidance';
    fixture.module.metadata.tags = [];
    fixture.module.metadata.keywords = [];
    fixture.module.metadata.augment = { language: 'java' };
    manifest(root, [{ name: fixture.module.fullName, version: fixture.module.metadata.version }]);

    const result = refreshContextForHost('codex', hookInput(
      root,
      'augment-language-session',
      'UserPromptSubmit',
      'Apply Java language conventions to this change.',
    ), optionsFor(root, [fixture.module]));

    expect(result.modules.map((item) => item.id)).toContain(fixture.module.fullName);
    expect(result.additionalContext).toContain('AUGMENT_LANGUAGE_RULE');
  });

  it('injects a canonical linked module through an ordinary host prompt hook', () => {
    const root = temporaryRoot('canonical');
    const moduleRoot = path.resolve(__dirname, '../augment-extensions/coding-standards/typescript');
    const metadata = JSON.parse(fs.readFileSync(path.join(moduleRoot, 'module.json'), 'utf8'));
    manifest(root, [{ name: 'coding-standards/typescript', version: metadata.version }]);

    const result = formatHostHookOutput('codex', hookInput(
      root,
      'ordinary-chat-1',
      'UserPromptSubmit',
      'Use coding-standards/typescript rules/type-patterns.md while updating the TypeScript API.',
    ));

    const output = result.hookSpecificOutput as Record<string, unknown>;
    expect(output.hookEventName).toBe('UserPromptSubmit');
    expect(String(output.additionalContext)).toContain('coding-standards/typescript v2.1.0 | rules/type-patterns.md');
    expect(String(output.additionalContext)).toContain('SHA-256:');
    expect(String(output.additionalContext)).toContain(fs.readFileSync(path.join(moduleRoot, 'rules/type-patterns.md'), 'utf8'));
  });

  it('selects task and file relevant linked modules while excluding unrelated links', () => {
    const root = temporaryRoot('selection');
    const typescript = makeModule(root, 'coding-standards/typescript', '2.0.0', {
      'rules/types.md': '# Type Safety\nTYPESCRIPT_TYPE_RULE',
      'rules/testing.md': '# Testing\nTYPESCRIPT_TEST_RULE',
    }, ['typescript', 'typing']);
    const python = makeModule(root, 'coding-standards/python', '1.0.0', {
      'rules/types.md': '# Type Hints\nPYTHON_TYPE_RULE',
    }, ['python', 'type-hints']);
    manifest(root, [
      { name: typescript.module.fullName, version: '2.0.0' },
      { name: python.module.fullName, version: '1.0.0' },
    ]);

    const result = refreshContextForHost('claude-code', hookInput(
      root,
      'task-chat',
      'UserPromptSubmit',
      'Update src/client.ts and improve test coverage for the TypeScript client.',
    ), optionsFor(root, [typescript.module, python.module]));

    expect(result.modules.map((item) => item.id)).toEqual([typescript.module.fullName]);
    expect(result.additionalContext).toContain('TYPESCRIPT_TEST_RULE');
    expect(result.additionalContext).not.toContain('TYPESCRIPT_TYPE_RULE');
    expect(result.additionalContext).not.toContain('PYTHON_TYPE_RULE');
  });

  it('retains and refreshes the prior selection for a clear continuation', () => {
    const root = temporaryRoot('continuation-retain');
    const fixture = makeModule(root, 'domain-rules/security', '1.0.0', {
      'rules/login.md': '# Login Security\nOLD_LOGIN_SECURITY',
    }, ['security', 'web']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const options = optionsFor(root, [fixture.module]);

    const initial = refreshContextForHost('codex', hookInput(
      root,
      'continuation-retain-session',
      'UserPromptSubmit',
      'Use domain-rules/security for the login endpoint.',
    ), options);
    expect(initial.additionalContext).toContain('OLD_LOGIN_SECURITY');

    fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/login.md'), '# Login Security\nCURRENT_LOGIN_SECURITY', 'utf8');
    const continued = refreshContextForHost('codex', hookInput(
      root,
      'continuation-retain-session',
      'UserPromptSubmit',
      'Continue with the login endpoint.',
    ), options);

    expect(continued.modules.map((item) => item.id)).toEqual([fixture.module.fullName]);
    expect(continued.additionalContext).toContain('CURRENT_LOGIN_SECURITY');
    expect(continued.additionalContext).not.toContain('OLD_LOGIN_SECURITY');
  });

  it('adds new linked modules to a continuation without duplicating modules or rules', () => {
    const root = temporaryRoot('continuation-add-module');
    const typescript = makeModule(root, 'coding-standards/typescript', '1.0.0', {
      'rules/types.md': '# Type Safety\nTYPESCRIPT_CONTINUATION_RULE',
    }, ['typescript']);
    const python = makeModule(root, 'coding-standards/python', '1.0.0', {
      'rules/type-hints.md': '# Python Type Hints\nPYTHON_CONTINUATION_RULE',
    }, ['python', 'type-hints']);
    manifest(root, [
      { name: typescript.module.fullName, version: '1.0.0' },
      { name: python.module.fullName, version: '1.0.0' },
    ]);
    const options = optionsFor(root, [typescript.module, python.module]);
    const sessionId = 'continuation-add-module-session';

    const initial = refreshContextForHost('codex', hookInput(
      root,
      sessionId,
      'UserPromptSubmit',
      'Use coding-standards/typescript for the client update.',
    ), options);
    expect(initial.modules.map((item) => item.id)).toEqual([typescript.module.fullName]);

    const followUp = 'Also apply coding-standards/python while checking type hints.';
    const added = refreshContextForHost('codex', hookInput(root, sessionId, 'UserPromptSubmit', followUp), options);
    expect(added.modules.map((item) => item.id)).toEqual([
      python.module.fullName,
      typescript.module.fullName,
    ]);
    expect(added.additionalContext.match(/TYPESCRIPT_CONTINUATION_RULE/g)).toHaveLength(1);
    expect(added.additionalContext.match(/PYTHON_CONTINUATION_RULE/g)).toHaveLength(1);

    const repeated = refreshContextForHost('codex', hookInput(root, sessionId, 'UserPromptSubmit', followUp), options);
    expect(repeated.modules.map((item) => item.id)).toEqual([
      python.module.fullName,
      typescript.module.fullName,
    ]);
    expect(repeated.additionalContext.match(/TYPESCRIPT_CONTINUATION_RULE/g)).toHaveLength(1);
    expect(repeated.additionalContext.match(/PYTHON_CONTINUATION_RULE/g)).toHaveLength(1);
    expect(readSavedSessionState(options.stateDirectory).modules).toEqual([
      { id: python.module.fullName, mode: 'files', files: ['rules/type-hints.md'] },
      { id: typescript.module.fullName, mode: 'files', files: ['rules/types.md'] },
    ]);
  });

  it('fails closed when refreshed selection cannot be saved', () => {
    const root = temporaryRoot('state-write-failure');
    const fixture = makeModule(root, 'domain-rules/security', '1.0.0', {
      'rules/security.md': '# Security\nSECURITY_STATE_FAILURE_CONTENT',
    }, ['security']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const options = optionsFor(root, [fixture.module]);
    const sessionId = 'state-write-failure-session';

    const initial = refreshContextForHost('codex', hookInput(
      root,
      sessionId,
      'UserPromptSubmit',
      'Use domain-rules/security.',
    ), options);
    expect(initial.additionalContext).toContain('SECURITY_STATE_FAILURE_CONTENT');
    expect(readSavedSessionState(options.stateDirectory, sessionId).modules).toHaveLength(1);

    const refreshed = refreshContextForHost('codex', hookInput(
      root,
      sessionId,
      'UserPromptSubmit',
      'Continue with the security review.',
    ), {
      ...options,
      writeSessionState: () => { throw new Error('simulated state write failure'); },
    });

    expect(refreshed.diagnostics.some((diagnostic) => diagnostic.code === 'SESSION_STATE_WRITE_FAILED')).toBe(true);
    expect(refreshed.modules).toEqual([]);
    expect(refreshed.additionalContext).not.toContain('SECURITY_STATE_FAILURE_CONTENT');
    expect(readSavedSessionStates(options.stateDirectory)).toEqual([]);
  });

  it('does not restore prior rules for unlinked modules or unresolved rule paths', () => {
    const root = temporaryRoot('continuation-fail-closed');
    const example = makeModule(root, 'workflows/example', '1.0.0', {
      'rules/current.md': '# Current Example\nPRIOR_EXAMPLE_CONTENT',
      'rules/shared.md': '# Shared Example\nEXAMPLE_SHARED_CONTENT',
    }, ['example']);
    const other = makeModule(root, 'workflows/other', '1.0.0', {
      'rules/shared.md': '# Shared Workflow\nOTHER_SHARED_CONTENT',
    }, ['other']);
    const unlinked = makeModule(root, 'coding-standards/python', '1.0.0', {
      'rules/python.md': '# Python\nUNLINKED_PYTHON_CONTENT',
    }, ['python']);
    manifest(root, [
      { name: example.module.fullName, version: '1.0.0' },
      { name: other.module.fullName, version: '1.0.0' },
    ]);
    const options = optionsFor(root, [example.module, other.module, unlinked.module]);
    const cases = [
      {
        sessionId: 'unlinked-continuation-session',
        prompt: 'Continue with coding-standards/python.',
        diagnostic: 'MODULE_NOT_LINKED',
      },
      {
        sessionId: 'missing-path-continuation-session',
        prompt: 'Continue and apply workflows/example rules/missing.md.',
        diagnostic: 'RULE_FILE_NOT_FOUND',
      },
      {
        sessionId: 'ambiguous-path-continuation-session',
        prompt: 'Continue and apply rules/shared.md.',
        diagnostic: 'AMBIGUOUS_RULE_PATH',
      },
    ];

    for (const item of cases) {
      const initial = refreshContextForHost('codex', hookInput(
        root,
        item.sessionId,
        'UserPromptSubmit',
        'Use workflows/example for this task.',
      ), options);
      expect(initial.additionalContext).toContain('PRIOR_EXAMPLE_CONTENT');

      const failedRequest = refreshContextForHost('codex', hookInput(
        root,
        item.sessionId,
        'UserPromptSubmit',
        item.prompt,
      ), options);
      expect(failedRequest.diagnostics.some((diagnostic) => diagnostic.code === item.diagnostic)).toBe(true);
      expect(failedRequest.modules).toEqual([]);
      expect(failedRequest.additionalContext).not.toContain('PRIOR_EXAMPLE_CONTENT');
    }

    expect(readSavedSessionStates(options.stateDirectory).map((state) => state.modules)).toEqual([[], [], []]);
  });

  it('replaces prior selection on a topic change and clears it for an unrelated prompt', () => {
    const root = temporaryRoot('selection-transition');
    const security = makeModule(root, 'domain-rules/security', '1.0.0', {
      'rules/security.md': '# Security\nSECURITY_ONLY_CONTENT',
    }, ['security']);
    const database = makeModule(root, 'workflows/database', '1.0.0', {
      'rules/queries.md': '# Database Queries\nDATABASE_ONLY_CONTENT',
    }, ['database']);
    manifest(root, [
      { name: security.module.fullName, version: '1.0.0' },
      { name: database.module.fullName, version: '1.0.0' },
    ]);
    const options = optionsFor(root, [security.module, database.module]);

    const initial = refreshContextForHost('claude-code', hookInput(
      root,
      'selection-transition-session',
      'UserPromptSubmit',
      'Use domain-rules/security for this review.',
    ), options);
    expect(initial.additionalContext).toContain('SECURITY_ONLY_CONTENT');

    const changed = refreshContextForHost('claude-code', hookInput(
      root,
      'selection-transition-session',
      'UserPromptSubmit',
      'Switch to workflows/database and inspect query behavior.',
    ), options);
    expect(changed.modules.map((item) => item.id)).toEqual([database.module.fullName]);
    expect(changed.additionalContext).toContain('DATABASE_ONLY_CONTENT');
    expect(changed.additionalContext).not.toContain('SECURITY_ONLY_CONTENT');

    const unrelated = refreshContextForHost('claude-code', hookInput(
      root,
      'selection-transition-session',
      'UserPromptSubmit',
      'Please tell me the capital of France?',
    ), options);
    expect(unrelated.modules).toEqual([]);
    expect(unrelated.additionalContext).not.toContain('DATABASE_ONLY_CONTENT');
    expect(unrelated.additionalContext).not.toContain('SECURITY_ONLY_CONTENT');
    expect(readSavedSessionState(options.stateDirectory).modules).toEqual([]);
  });

  it.each([
    ['coding-standards/cpp', 'Review src/engine.cpp resource ownership.'],
    ['coding-standards/csharp', 'Review src/Worker.cs async cancellation.'],
    ['coding-standards/django', 'Review the Django ORM migration behavior.'],
    ['coding-standards/fortran', 'Review src/kernel.f90 numerical arrays.'],
    ['coding-standards/java', 'Review src/Client.java API design.'],
    ['coding-standards/jest', 'Review Jest fake timers and mocks.'],
    ['coding-standards/lua', 'Review scripts/sync.lua input handling and error boundaries.'],
    ['coding-standards/playwright', 'Review Playwright locators and browser assertions.'],
    ['coding-standards/r', 'Review analysis/report.R transformations and missing values.'],
    ['coding-standards/rust', 'Review src/lib.rs ownership and error handling.'],
    ['coding-standards/spring', 'Review Spring Boot transaction tests.'],
    ['coding-standards/swift', 'Review src/Actor.swift concurrency isolation.'],
  ])('selects %s from an ordinary prompt and restores it after compaction', (moduleId, prompt) => {
    const root = temporaryRoot(`requested-${moduleId.split('/').pop()}`);
    const module = discoverModules().find((candidate) => candidate.fullName === moduleId);
    expect(module, `Expected real module manifest for ${moduleId}`).toBeDefined();
    const linkedModule = module!;
    manifest(root, [{ name: moduleId, version: linkedModule.metadata.version }]);
    const options = optionsFor(root, [linkedModule], { maxChars: 250_000 });

    const selected = refreshContextForHost('codex', hookInput(
      root,
      `requested-${moduleId}`,
      'UserPromptSubmit',
      prompt,
    ), options);
    expect(selected.modules.map((item) => item.id)).toContain(moduleId);

    const restored = refreshContextForHost('codex', hookInput(
      root,
      `requested-${moduleId}`,
      'SessionStart',
      undefined,
      'compact',
    ), options);
    expect(restored.modules.map((item) => item.id)).toContain(moduleId);
    expect(restored.additionalContext).toContain(moduleId);
  });

  it('loads all module rules when the prompt names its canonical module ID', () => {
    const root = temporaryRoot('explicit-module');
    const fixture = makeModule(root, 'workflows/database', '1.0.0', {
      'rules/queries.md': '# Queries\nCANONICAL_QUERY_RULE',
      'rules/migrations.md': '# Migrations\nCANONICAL_MIGRATION_RULE',
    });
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);

    const result = refreshContextForHost('codex', hookInput(
      root,
      'explicit-module-session',
      'UserPromptSubmit',
      'Use workflows/database for this task.',
    ), optionsFor(root, [fixture.module]));

    expect(result.additionalContext).toContain('CANONICAL_QUERY_RULE');
    expect(result.additionalContext).toContain('CANONICAL_MIGRATION_RULE');
    expect(result.modules[0].files.map((file) => file.path)).toEqual([
      'rules/migrations.md',
      'rules/queries.md',
    ]);
  });

  it('injects only an exact current rule file and rejects traversal or escaping paths', () => {
    const root = temporaryRoot('exact-file');
    const fixture = makeModule(root, 'workflows/example', '1.0.0', {
      'rules/current.md': '# Current\nCURRENT_RULE_BYTES',
      'README.md': 'OUTSIDE_RULE_SECRET',
    }, ['workflow']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const options = optionsFor(root, [fixture.module]);

    const selected = refreshContextForHost('codex', hookInput(
      root,
      'exact-file-session',
      'UserPromptSubmit',
      'Apply workflows/example rules/current.md.',
    ), options);
    expect(selected.additionalContext).toContain('CURRENT_RULE_BYTES');
    expect(selected.additionalContext).not.toContain('OUTSIDE_RULE_SECRET');
    expect(selected.modules[0].files.map((file) => file.path)).toEqual(['rules/current.md']);

    const traversal = refreshContextForHost('codex', hookInput(
      root,
      'traversal-session',
      'UserPromptSubmit',
      'Apply workflows/example rules/../README.md.',
    ), options);
    expect(traversal.additionalContext).not.toContain('OUTSIDE_RULE_SECRET');
    expect(traversal.diagnostics.some((item) => item.code === 'RULE_FILE_NOT_FOUND' || item.code === 'RULE_PATH_OUTSIDE_MODULE')).toBe(true);
  });

  it.skipIf(!fileSymlinksSupported)('rejects a file symlink that escapes the selected module', () => {
    const root = temporaryRoot('symlink-escape');
    const fixture = makeModule(root, 'workflows/example', '1.0.0', {
      'rules/current.md': '# Current\nCURRENT_RULE_BYTES',
    }, ['workflow']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const external = path.join(root, 'external.md');
    fs.writeFileSync(external, 'SYMLINK_SECRET', 'utf8');
    fs.symlinkSync(external, path.join(fixture.sourceRoot, 'rules/escape.md'));
    const escaping = refreshContextForHost('claude-code', hookInput(
      root,
      'escape-session',
      'UserPromptSubmit',
      'Apply workflows/example rules/escape.md.',
    ), optionsFor(root, [fixture.module]));
    expect(escaping.additionalContext).not.toContain('SYMLINK_SECRET');
    expect(escaping.diagnostics.some((item) => item.code === 'RULE_FILE_NOT_FOUND')).toBe(true);
  });

  it('restores saved module IDs before continuation after compaction without storing prompt text or rules', () => {
    const root = temporaryRoot('compact');
    const fixture = makeModule(root, 'domain-rules/security', '1.2.0', {
      'rules/web-security.md': '# Web Security\nCURRENT_SECURITY_POLICY',
    }, ['security', 'web']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.2.0' }]);
    const options = optionsFor(root, [fixture.module]);
    const firstPrompt = 'Please apply domain-rules/security to the login endpoint, prompt-private-phrase.';
    const initial = refreshContextForHost('codex', hookInput(root, 'compact-session', 'UserPromptSubmit', firstPrompt), options);
    expect(initial.additionalContext).toContain('CURRENT_SECURITY_POLICY');

    const stateFiles: string[] = [];
    const visit = (directory: string) => {
      for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
        const absolute = path.join(directory, entry.name);
        if (entry.isDirectory()) visit(absolute);
        else stateFiles.push(absolute);
      }
    };
    visit(options.stateDirectory);
    expect(stateFiles).toHaveLength(1);
    const savedState = fs.readFileSync(stateFiles[0], 'utf8');
    expect(savedState).toContain('domain-rules/security');
    expect(savedState).not.toContain('prompt-private-phrase');
    expect(savedState).not.toContain('CURRENT_SECURITY_POLICY');

    const compacted = refreshContextForHost('codex', hookInput(root, 'compact-session', 'SessionStart', undefined, 'compact'), options);
    expect(compacted.additionalContext).toContain('CURRENT_SECURITY_POLICY');
    expect(compacted.modules.map((item) => item.id)).toEqual([fixture.module.fullName]);
    expect(readSavedSessionState(options.stateDirectory, 'compact-session').modules).toEqual([
      { id: fixture.module.fullName, mode: 'files', files: ['rules/web-security.md'] },
    ]);
  });

  it.each(['codex', 'claude-code'] as const)('restores exact rule paths after compaction with either separator for %s', (host) => {
    const root = temporaryRoot('compact-exact-path');
    const fixture = makeModule(root, 'workflows/example', '1.0.0', {
      'rules/current.md': '# Current\nORIGINAL_RULE_CONTENT',
      'rules/other.md': '# Other\nUNSELECTED_RULE_CONTENT',
      'README.md': 'OUTSIDE_RULE_SECRET',
    });
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const options = optionsFor(root, [fixture.module]);
    const initial = refreshContextForHost(host, hookInput(
      root, 'exact-path-session', 'UserPromptSubmit', 'Use workflows/example rules/current.md.',
    ), options);
    expect(initial.additionalContext).toContain('ORIGINAL_RULE_CONTENT');

    const projectStateDirectory = path.join(options.stateDirectory, fs.readdirSync(options.stateDirectory)[0]);
    const stateFile = path.join(projectStateDirectory, fs.readdirSync(projectStateDirectory)[0]);
    const state = JSON.parse(fs.readFileSync(stateFile, 'utf8'));
    expect(state.modules).toEqual([{ id: fixture.module.fullName, mode: 'files', files: ['rules/current.md'] }]);
    fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/current.md'), '# Current\nUPDATED_RULE_CONTENT', 'utf8');

    for (const savedPath of ['rules/current.md', 'rules\\current.md']) {
      state.modules[0].files = [savedPath];
      fs.writeFileSync(stateFile, JSON.stringify(state), 'utf8');
      const compacted = refreshContextForHost(host, hookInput(
        root, 'exact-path-session', 'SessionStart', undefined, 'compact',
      ), options);
      expect(compacted.diagnostics).toEqual([]);
      expect(compacted.additionalContext).toContain('UPDATED_RULE_CONTENT');
      expect(compacted.additionalContext).not.toContain('ORIGINAL_RULE_CONTENT');
      expect(compacted.additionalContext).not.toContain('UNSELECTED_RULE_CONTENT');
    }

    state.modules[0].files = ['rules\\..\\README.md'];
    fs.writeFileSync(stateFile, JSON.stringify(state), 'utf8');
    const invalid = refreshContextForHost(host, hookInput(
      root, 'exact-path-session', 'SessionStart', undefined, 'compact',
    ), options);
    expect(invalid.diagnostics.some((item) => item.code === 'INVALID_SESSION_STATE')).toBe(true);
    expect(invalid.modules).toEqual([]);
    expect(invalid.additionalContext).not.toContain('OUTSIDE_RULE_SECRET');
  });

  it('rereads changed rules and applies a changed linked version after an earlier injection', () => {
    const root = temporaryRoot('freshness');
    const fixture = makeModule(root, 'coding-standards/typescript', '1.0.0', {
      'rules/types.md': '# Type Safety\nOLD_VERSION_CONTENT',
    }, ['typescript']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const modules = [fixture.module];
    const options = optionsFor(root, modules);
    const first = refreshContextForHost('claude-code', hookInput(root, 'fresh-session', 'UserPromptSubmit', 'Use coding-standards/typescript.'), options);
    expect(first.additionalContext).toContain('OLD_VERSION_CONTENT');

    fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/types.md'), '# Type Safety\nCURRENT_VERSION_CONTENT', 'utf8');
    fixture.module.metadata.version = '1.1.0';
    manifest(root, [{ name: fixture.module.fullName, version: '^1.0.0' }]);
    const next = refreshContextForHost('claude-code', hookInput(root, 'fresh-session', 'UserPromptSubmit', 'Continue with the types.'), options);
    expect(next.additionalContext).toContain('v1.1.0');
    expect(next.additionalContext).toContain('CURRENT_VERSION_CONTENT');
    expect(next.additionalContext).not.toContain('OLD_VERSION_CONTENT');

    manifest(root, [{ name: fixture.module.fullName, version: '2.0.0' }]);
    const unavailable = refreshContextForHost('claude-code', hookInput(root, 'fresh-session', 'SessionStart', undefined, 'compact'), options);
    expect(unavailable.additionalContext).not.toContain('CURRENT_VERSION_CONTENT');
    expect(unavailable.diagnostics.some((item) => item.code === 'LINKED_VERSION_UNAVAILABLE')).toBe(true);
    expect(readSavedSessionState(options.stateDirectory, 'fresh-session', 'claude-code').modules).toEqual([]);
  });

  it('isolates saved selections across hosts, sessions, and project roots', () => {
    const sharedState = path.join(temporaryRoot('isolation-state'), 'state');
    const projectA = temporaryRoot('project-a');
    const projectB = temporaryRoot('project-b');
    const alpha = makeModule(projectA, 'domain-rules/security', '1.0.0', { 'rules/a.md': '# Security\nALPHA_ONLY' }, ['security']);
    const alphaDatabase = makeModule(projectA, 'workflows/database', '1.0.0', { 'rules/a.md': '# Database\nALPHA_DATABASE_ONLY' }, ['database']);
    const beta = makeModule(projectB, 'workflows/database', '1.0.0', { 'rules/b.md': '# Database\nBETA_ONLY' }, ['database']);
    manifest(projectA, [
      { name: alpha.module.fullName, version: '1.0.0' },
      { name: alphaDatabase.module.fullName, version: '1.0.0' },
    ]);
    manifest(projectB, [{ name: beta.module.fullName, version: '1.0.0' }]);
    const optionsA = optionsFor(projectA, [alpha.module, alphaDatabase.module], { stateDirectory: sharedState });
    const optionsB = optionsFor(projectB, [beta.module], { stateDirectory: sharedState });
    refreshContextForHost('codex', hookInput(projectA, 'same-session-id', 'UserPromptSubmit', 'Use domain-rules/security.'), optionsA);
    refreshContextForHost('claude-code', hookInput(projectA, 'same-session-id', 'UserPromptSubmit', 'Use workflows/database.'), optionsA);
    refreshContextForHost('codex', hookInput(projectB, 'same-session-id', 'UserPromptSubmit', 'Use workflows/database.'), optionsB);

    const restoredA = refreshContextForHost('codex', hookInput(projectA, 'same-session-id', 'SessionStart', undefined, 'compact'), optionsA);
    const restoredAClaude = refreshContextForHost('claude-code', hookInput(projectA, 'same-session-id', 'SessionStart', undefined, 'compact'), optionsA);
    const restoredB = refreshContextForHost('codex', hookInput(projectB, 'same-session-id', 'SessionStart', undefined, 'compact'), optionsB);
    expect(restoredA.additionalContext).toContain('ALPHA_ONLY');
    expect(restoredA.additionalContext).not.toContain('ALPHA_DATABASE_ONLY');
    expect(restoredA.additionalContext).not.toContain('BETA_ONLY');
    expect(restoredAClaude.additionalContext).toContain('ALPHA_DATABASE_ONLY');
    expect(restoredAClaude.additionalContext).not.toContain('ALPHA_ONLY');
    expect(restoredAClaude.additionalContext).not.toContain('BETA_ONLY');
    expect(restoredB.additionalContext).toContain('BETA_ONLY');
    expect(restoredB.additionalContext).not.toContain('ALPHA_ONLY');
    expect(restoredB.additionalContext).not.toContain('ALPHA_DATABASE_ONLY');
  });

  it('reports missing, malformed, unlinked, unreadable, and oversized sources without stale content', () => {
    const root = temporaryRoot('failures');
    const fixture = makeModule(root, 'workflows/example', '1.0.0', {
      'rules/current.md': '# Example\nVALID_CURRENT_CONTENT',
    }, ['example']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const readFailure = optionsFor(root, [fixture.module], {
      readRuleFile: () => { throw new Error('EACCES fixture'); },
    });
    const unreadable = refreshContextForHost('codex', hookInput(root, 'unreadable', 'UserPromptSubmit', 'Use workflows/example.'), readFailure);
    expect(unreadable.additionalContext).not.toContain('VALID_CURRENT_CONTENT');
    expect(unreadable.diagnostics.some((item) => item.code === 'RULE_FILE_UNREADABLE')).toBe(true);
    expect(readSavedSessionState(readFailure.stateDirectory, 'unreadable').modules).toEqual([]);

    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }, { name: 'workflows/missing', version: '1.0.0' }]);
    const missing = refreshContextForHost('codex', hookInput(root, 'missing', 'UserPromptSubmit', 'Use workflows/example.'), optionsFor(root, [fixture.module]));
    expect(missing.diagnostics.some((item) => item.code === 'LINKED_MODULE_UNAVAILABLE')).toBe(true);

    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    fs.writeFileSync(path.join(root, '.augment/extensions.json'), '{bad json', 'utf8');
    const malformed = refreshContextForHost('codex', hookInput(root, 'malformed', 'UserPromptSubmit', 'Use workflows/example.'), optionsFor(root, [fixture.module]));
    expect(malformed.modules).toEqual([]);
    expect(malformed.diagnostics.some((item) => item.code === 'INVALID_LINK_MANIFEST')).toBe(true);
    expect(malformed.additionalContext).not.toContain(root);
    expect(malformed.additionalContext).not.toContain('{bad json');

    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/current.md'), `# Example\n${'OVERSIZED_RULE_'.repeat(500)}`, 'utf8');
    const oversizedOptions = optionsFor(root, [fixture.module], { maxChars: 1800 });
    const oversized = refreshContextForHost('claude-code', hookInput(root, 'oversized', 'UserPromptSubmit', 'Use workflows/example.'), oversizedOptions);
    expect(oversized.additionalContext).not.toContain('OVERSIZED_RULE_');
    expect(oversized.diagnostics.some((item) => item.code === 'CONTEXT_BUDGET_EXCEEDED')).toBe(true);
    expect(oversized.additionalContext.length).toBeLessThanOrEqual(1800);
    expect(readSavedSessionState(oversizedOptions.stateDirectory, 'oversized', 'claude-code').modules).toEqual([]);

    manifest(root, []);
    const unlinked = refreshContextForHost('codex', hookInput(root, 'unlinked', 'UserPromptSubmit', 'Use workflows/example.'), optionsFor(root, [fixture.module]));
    expect(unlinked.additionalContext).not.toContain('OVERSIZED_RULE_');
    expect(unlinked.diagnostics.some((item) => item.code === 'MODULE_NOT_LINKED')).toBe(true);
  });

  it.each([
    ['github-copilot', 'userPromptTransformed', 'sessionStart'],
    ['gemini-cli', 'BeforeAgent', 'SessionStart'],
    ['muse-code', 'UserPromptSubmit', 'SessionStart'],
  ] as const)('%s injects current rules on an ordinary turn and reloads them on its session recovery event', (host, promptEvent, startEvent) => {
    const root = temporaryRoot(`live-${host}`);
    const fixture = makeModule(root, 'domain-rules/security', '1.0.0', {
      'rules/current.md': '# Security\nCURRENT_RULE_V1',
    }, ['security', 'auth']);
    const other = makeModule(root, 'workflows/database', '1.0.0', {
      'rules/database.md': '# Database\nUNSELECTED_MODULE_CONTENT',
    }, ['database']);
    manifest(root, [
      { name: fixture.module.fullName, version: '1.0.0' },
      { name: other.module.fullName, version: '1.0.0' },
    ]);
    const options = optionsFor(root, [fixture.module, other.module], { maxChars: 9000 });
    const promptInput: ContextHookInput = host === 'github-copilot'
      ? { sessionId: 'adapter-session', cwd: root, prompt: 'Use domain-rules/security for the authentication change.', transformedPrompt: 'Please update the authentication endpoint.' }
      : hookInput(root, 'adapter-session', promptEvent, 'Use domain-rules/security for the authentication change.');
    const output = formatHostHookOutput(host, promptInput, options, promptEvent);
    const serialized = JSON.stringify(output);
    expect(serialized).toContain('CURRENT_RULE_V1');
    expect(serialized).not.toContain('UNSELECTED_MODULE_CONTENT');
    expect(serialized).not.toContain(root);
    if (host === 'github-copilot') {
      expect(output).toHaveProperty('modifiedTransformedPrompt');
      expect(String(output.modifiedTransformedPrompt)).toContain('Please update the authentication endpoint.');
    } else {
      const hookOutput = output.hookSpecificOutput as Record<string, unknown>;
      expect(hookOutput.hookEventName).toBe(promptEvent);
      expect(hookOutput.additionalContext).toContain('CURRENT_RULE_V1');
    }
    expect(readSavedSessionState(options.stateDirectory, 'adapter-session', host).modules).toEqual([
      { id: fixture.module.fullName, mode: 'files', files: ['rules/current.md'] },
    ]);

    fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/current.md'), '# Security\nCURRENT_RULE_V2', 'utf8');
    const startInput: ContextHookInput = host === 'github-copilot'
      ? { sessionId: 'adapter-session', cwd: root }
      : hookInput(root, 'adapter-session', startEvent, undefined, host === 'muse-code' ? 'compact' : 'resume');
    const restored = formatHostHookOutput(host, startInput, options, startEvent);
    expect(JSON.stringify(restored)).toContain('CURRENT_RULE_V2');
    expect(JSON.stringify(restored)).not.toContain('CURRENT_RULE_V1');
    expect(JSON.stringify(restored)).not.toContain('UNSELECTED_MODULE_CONTENT');

    if (host === 'gemini-cli' || host === 'github-copilot') {
      fs.writeFileSync(path.join(fixture.sourceRoot, 'rules/current.md'), '# Security\nCURRENT_RULE_V3', 'utf8');
      const continuationInput: ContextHookInput = host === 'github-copilot'
        ? { sessionId: 'adapter-session', cwd: root, prompt: 'Continue with the authentication endpoint.', transformedPrompt: 'Continue with the authentication endpoint.' }
        : hookInput(root, 'adapter-session', 'BeforeAgent', 'Continue with the authentication endpoint.');
      const continuation = formatHostHookOutput(host, continuationInput, options, promptEvent);
      expect(JSON.stringify(continuation)).toContain('CURRENT_RULE_V3');
      expect(JSON.stringify(continuation)).not.toContain('CURRENT_RULE_V2');
      expect(JSON.stringify(continuation)).not.toContain('UNSELECTED_MODULE_CONTENT');
    }
  });

  it.each(['github-copilot', 'gemini-cli', 'muse-code'] as const)('%s isolates saved selections by project and host session', (host) => {
    const sharedState = path.join(temporaryRoot(`state-${host}`), 'state');
    const projectA = temporaryRoot(`isolation-${host}-a`);
    const projectB = temporaryRoot(`isolation-${host}-b`);
    const security = makeModule(projectA, 'domain-rules/security', '1.0.0', {
      'rules/security.md': '# Security\nPROJECT_A_SECURITY_ONLY',
    }, ['security']);
    const databaseA = makeModule(projectA, 'workflows/database', '1.0.0', {
      'rules/database.md': '# Database\nPROJECT_A_DATABASE_ONLY',
    }, ['database']);
    const databaseB = makeModule(projectB, 'workflows/database', '1.0.0', {
      'rules/database.md': '# Database\nPROJECT_B_DATABASE_ONLY',
    }, ['database']);
    manifest(projectA, [
      { name: security.module.fullName, version: '1.0.0' },
      { name: databaseA.module.fullName, version: '1.0.0' },
    ]);
    manifest(projectB, [{ name: databaseB.module.fullName, version: '1.0.0' }]);

    const event = host === 'github-copilot' ? 'userPromptTransformed' : host === 'gemini-cli' ? 'BeforeAgent' : 'UserPromptSubmit';
    const startEvent = host === 'github-copilot' ? 'sessionStart' : 'SessionStart';
    const optionsA = optionsFor(projectA, [security.module, databaseA.module], { stateDirectory: sharedState });
    const optionsB = optionsFor(projectB, [databaseB.module], { stateDirectory: sharedState });
    const promptInput = (root: string, prompt: string): ContextHookInput => host === 'github-copilot'
      ? { sessionId: 'reused-session-id', cwd: root, prompt, transformedPrompt: prompt }
      : hookInput(root, 'reused-session-id', event, prompt);
    const startInput = (root: string): ContextHookInput => host === 'github-copilot'
      ? { sessionId: 'reused-session-id', cwd: root }
      : hookInput(root, 'reused-session-id', startEvent, undefined, host === 'muse-code' ? 'compact' : 'resume');

    formatHostHookOutput(host, promptInput(projectA, 'Use domain-rules/security.'), optionsA, event);
    formatHostHookOutput(host, promptInput(projectB, 'Use workflows/database.'), optionsB, event);
    const restoredA = formatHostHookOutput(host, startInput(projectA), optionsA, startEvent);
    const restoredB = formatHostHookOutput(host, startInput(projectB), optionsB, startEvent);

    expect(JSON.stringify(restoredA)).toContain('PROJECT_A_SECURITY_ONLY');
    expect(JSON.stringify(restoredA)).not.toContain('PROJECT_A_DATABASE_ONLY');
    expect(JSON.stringify(restoredA)).not.toContain('PROJECT_B_DATABASE_ONLY');
    expect(JSON.stringify(restoredB)).toContain('PROJECT_B_DATABASE_ONLY');
    expect(JSON.stringify(restoredB)).not.toContain('PROJECT_A_SECURITY_ONLY');
    expect(JSON.stringify(restoredB)).not.toContain('PROJECT_A_DATABASE_ONLY');
  });

  it('keeps Muse Code hook output under its 16 KiB stdout limit with adversarial rule characters', () => {
    const root = temporaryRoot('muse-output-limit');
    const fixture = makeModule(root, 'domain-rules/security', '1.0.0', {
      'rules/controls.md': `# Controls\n${'\u0001'.repeat(500)}`,
    }, ['security']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const output = formatHostHookOutput('muse-code', hookInput(root, 'muse-size', 'UserPromptSubmit', 'Use domain-rules/security.'), optionsFor(root, [fixture.module], { maxChars: 50000 }));
    expect(Buffer.byteLength(JSON.stringify(output), 'utf8')).toBeLessThanOrEqual(16 * 1024);
    expect(JSON.stringify(output)).not.toContain(root);
  });

  it('leaves an oversized Copilot transformed prompt unchanged instead of crossing its 10 MiB hook output limit', () => {
    const root = temporaryRoot('copilot-output-limit');
    const fixture = makeModule(root, 'domain-rules/security', '1.0.0', { 'rules/security.md': '# Security\nCURRENT_RULE' }, ['security']);
    manifest(root, [{ name: fixture.module.fullName, version: '1.0.0' }]);
    const output = formatHostHookOutput('github-copilot', {
      sessionId: 'copilot-large-prompt',
      cwd: root,
      prompt: 'Use domain-rules/security.',
      transformedPrompt: 'x'.repeat(10 * 1024 * 1024),
    }, optionsFor(root, [fixture.module]));
    expect(output).toEqual({});
  });
});

describe('automatic context host setup', () => {
  it('installs one Codex hook pair idempotently and removes only unchanged Augx handlers', () => {
    const root = temporaryRoot('codex-setup');
    const settingsPath = path.join(root, '.codex/hooks.json');
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
    fs.writeFileSync(settingsPath, JSON.stringify({
      description: 'User hook settings',
      hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [{ type: 'command', command: 'echo keep-me' }] }] },
    }), 'utf8');

    expect(setupContextHost(root, 'codex').registrationIntact).toBe(true);
    expect(setupContextHost(root, 'codex').registrationIntact).toBe(true);
    let settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(settings.description).toBe('User hook settings');
    expect(settings.hooks.PreToolUse[0].hooks[0].command).toBe('echo keep-me');
    expect(settings.hooks.UserPromptSubmit.flatMap((group: any) => group.hooks)).toHaveLength(1);
    expect(settings.hooks.SessionStart[0].matcher).toBe('compact|resume');

    const augxHook = settings.hooks.UserPromptSubmit[0].hooks[0];
    augxHook.statusMessage = 'User edited this hook';
    fs.writeFileSync(settingsPath, JSON.stringify(settings), 'utf8');
    const removed = disableContextHost(root, 'codex');
    expect(removed.configured).toBe(true);
    settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(settings.hooks.PreToolUse[0].hooks[0].command).toBe('echo keep-me');
    expect(settings.hooks.UserPromptSubmit[0].hooks[0].statusMessage).toBe('User edited this hook');
  });

  it('registers Claude Code hook arguments, preserves user settings, and removes unchanged hooks', () => {
    const root = temporaryRoot('claude-setup');
    const settingsPath = path.join(root, '.claude/settings.json');
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
    fs.writeFileSync(settingsPath, JSON.stringify({ enabledPlugins: ['user-plugin'] }), 'utf8');

    expect(setupContextHost(root, 'claude-code').registrationIntact).toBe(true);
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(settings.enabledPlugins).toEqual(['user-plugin']);
    expect(settings.hooks.UserPromptSubmit[0].hooks[0].args.slice(-4)).toEqual(['context', 'refresh', '--host', 'claude-code']);
    expect(contextHostStatus(root, 'claude-code').configured).toBe(true);

    const removed = disableContextHost(root, 'claude-code');
    expect(removed.configured).toBe(false);
    const after = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(after).toEqual({ enabledPlugins: ['user-plugin'] });
  });

  it('previews and applies Droid project hooks while preserving settings and refreshing current rules', () => {
    const root = temporaryRoot('droid-context');
    const settingsPath = path.join(root, '.factory/settings.json');
    fs.mkdirSync(path.dirname(settingsPath), { recursive: true });
    fs.writeFileSync(settingsPath, JSON.stringify({
      model: 'keep-model',
      hooks: { PreToolUse: [{ matcher: 'Execute', hooks: [{ type: 'command', command: 'echo keep-droid-hook' }] }] },
    }), 'utf8');
    const beforePreview = fs.readFileSync(settingsPath, 'utf8');
    const setupPreview = previewContextHostSetup(root, 'droid');
    expect(setupPreview).toMatchObject({ host: 'droid', settingsPath: path.join('.factory', 'settings.json'), action: 'update' });
    expect(setupPreview.content).toContain('UserPromptSubmit');
    expect(setupPreview.content).toContain('SessionStart');
    expect(fs.readFileSync(settingsPath, 'utf8')).toBe(beforePreview);
    expect(fs.existsSync(path.join(root, '.augment/context-refresh/receipt.json'))).toBe(false);

    expect(setupContextHost(root, 'droid').registrationIntact).toBe(true);
    let settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(settings.model).toBe('keep-model');
    expect(settings.hooks.PreToolUse[0].hooks[0].command).toBe('echo keep-droid-hook');
    expect(settings.hooks.UserPromptSubmit[0].hooks[0]).toMatchObject({
      type: 'command',
      command: 'augx context refresh --host droid --event UserPromptSubmit',
      timeout: 20,
    });
    expect(settings.hooks.SessionStart[0]).toMatchObject({ matcher: 'compact|resume' });
    expect(settings.hooks.SessionStart[0].hooks[0].command).toBe('augx context refresh --host droid --event SessionStart');
    expect(contextHostStatus(root, 'droid').configured).toBe(true);

    const module = makeModule(root, 'coding-standards/typescript', '1.0.0', {
      'rules/typescript.md': '# TypeScript\nDROID_CURRENT_RULE_CONTENT',
    }, ['typescript']);
    manifest(root, [{ name: module.module.fullName, version: '1.0.0' }]);
    const options = optionsFor(root, [module.module]);
    const promptOutput = formatHostHookOutput('droid', hookInput(root, 'droid-session', 'UserPromptSubmit', 'Review src/index.ts'), options);
    expect((promptOutput.hookSpecificOutput as Record<string, unknown>).hookEventName).toBe('UserPromptSubmit');
    expect((promptOutput.hookSpecificOutput as Record<string, unknown>).additionalContext).toContain('DROID_CURRENT_RULE_CONTENT');
    const resumeOutput = formatHostHookOutput('droid', hookInput(root, 'droid-session', 'SessionStart', undefined, 'compact'), options);
    expect((resumeOutput.hookSpecificOutput as Record<string, unknown>).hookEventName).toBe('SessionStart');
    expect((resumeOutput.hookSpecificOutput as Record<string, unknown>).additionalContext).toContain('DROID_CURRENT_RULE_CONTENT');

    const disablePreview = previewContextHostDisable(root, 'droid');
    expect(disablePreview.action).toBe('update');
    expect(disablePreview.content).toContain('UserPromptSubmit');
    expect(fs.existsSync(settingsPath)).toBe(true);
    const disabled = disableContextHost(root, 'droid');
    expect(disabled.configured).toBe(false);
    settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(settings.model).toBe('keep-model');
    expect(settings.hooks.PreToolUse[0].hooks[0].command).toBe('echo keep-droid-hook');
    expect(settings.hooks.UserPromptSubmit).toBeUndefined();
    expect(settings.hooks.SessionStart).toBeUndefined();
  });

  it('sets up every live host idempotently and preserves unrelated Gemini and Muse settings', () => {
    const root = temporaryRoot('all-hosts-setup');
    const geminiPath = path.join(root, '.gemini/settings.json');
    const musePath = path.join(root, '.muse/hooks.json');
    const droidPath = path.join(root, '.factory/settings.json');
    fs.mkdirSync(path.dirname(geminiPath), { recursive: true });
    fs.mkdirSync(path.dirname(musePath), { recursive: true });
    fs.mkdirSync(path.dirname(droidPath), { recursive: true });
    fs.writeFileSync(droidPath, JSON.stringify({ model: 'keep-droid-model' }), 'utf8');
    fs.writeFileSync(geminiPath, JSON.stringify({ model: { name: 'keep-gemini-model' }, hooks: {
      AfterAgent: [{ hooks: [{ type: 'command', command: 'echo keep-gemini-hook' }] }],
    } }), 'utf8');
    fs.writeFileSync(musePath, JSON.stringify({ hooks: {
      PreToolUse: [{ matcher: 'Bash', hooks: [{ type: 'command', command: 'echo keep-muse-hook' }] }],
    } }), 'utf8');

    expect(LIVE_CONTEXT_HOSTS).toEqual(['codex', 'claude-code', 'droid', 'github-copilot', 'gemini-cli', 'muse-code']);
    const first = setupSupportedContextHosts(root, 'all');
    expect(first.map((item) => item.host)).toEqual(LIVE_CONTEXT_HOSTS);
    expect(first.every((item) => item.configured && item.registrationIntact)).toBe(true);
    const copilotPath = path.join(root, '.github/hooks/augx-context-refresh.json');
    const copilotBefore = fs.readFileSync(copilotPath, 'utf8');
    const geminiBefore = fs.readFileSync(geminiPath, 'utf8');
    const museBefore = fs.readFileSync(musePath, 'utf8');
    const droidBefore = fs.readFileSync(droidPath, 'utf8');
    setupSupportedContextHosts(root, 'all');
    expect(fs.readFileSync(copilotPath, 'utf8')).toBe(copilotBefore);
    expect(fs.readFileSync(geminiPath, 'utf8')).toBe(geminiBefore);
    expect(fs.readFileSync(musePath, 'utf8')).toBe(museBefore);
    expect(fs.readFileSync(droidPath, 'utf8')).toBe(droidBefore);

    const copilot = JSON.parse(copilotBefore);
    expect(copilot.hooks.userPromptTransformed).toHaveLength(1);
    expect(copilot.hooks.sessionStart).toHaveLength(1);
    expect(copilot.hooks.userPromptTransformed[0].command).toContain('--event userPromptTransformed');
    const gemini = JSON.parse(geminiBefore);
    expect(gemini.model.name).toBe('keep-gemini-model');
    expect(gemini.hooks.AfterAgent[0].hooks[0].command).toBe('echo keep-gemini-hook');
    expect(gemini.hooks.BeforeAgent[0].hooks).toHaveLength(1);
    const muse = JSON.parse(museBefore);
    expect(muse.hooks.PreToolUse[0].hooks[0].command).toBe('echo keep-muse-hook');
    expect(muse.hooks.UserPromptSubmit[0].hooks).toHaveLength(1);
    const droid = JSON.parse(droidBefore);
    expect(droid.model).toBe('keep-droid-model');
    expect(droid.hooks.UserPromptSubmit[0].hooks[0].command).toContain('--host droid --event UserPromptSubmit');
    const disabled = disableSupportedContextHosts(root, 'all');
    expect(disabled).toHaveLength(6);
    expect(disabled.every((item) => !item.configured)).toBe(true);
    expect(fs.existsSync(copilotPath)).toBe(false);
    expect(JSON.parse(fs.readFileSync(droidPath, 'utf8'))).toEqual({ model: 'keep-droid-model' });
    expect(JSON.parse(fs.readFileSync(geminiPath, 'utf8'))).toEqual({
      model: { name: 'keep-gemini-model' },
      hooks: { AfterAgent: [{ hooks: [{ type: 'command', command: 'echo keep-gemini-hook' }] }] },
    });
    expect(JSON.parse(fs.readFileSync(musePath, 'utf8'))).toEqual({
      hooks: { PreToolUse: [{ matcher: 'Bash', hooks: [{ type: 'command', command: 'echo keep-muse-hook' }] }] },
    });
  });

  it('resolves aliases consistently and reports non-live and unknown products explicitly', () => {
    const root = temporaryRoot('host-registry');
    const copilot = setupSupportedContextHosts(root, 'copilot')[0];
    expect(copilot.host).toBe('github-copilot');
    expect(copilot.requestedHost).toBe('copilot');
    expect(contextHostStatus(root, 'copilot').host).toBe('github-copilot');
    expect(resolveContextHost('droid')).toMatchObject({ kind: 'live', host: 'droid' });
    expect(resolveContextHost('co-pilot')).toMatchObject({ kind: 'live', host: 'github-copilot' });
    expect(resolveContextHost('gemini')).toMatchObject({ kind: 'live', host: 'gemini-cli' });
    expect(resolveContextHost('muse')).toMatchObject({ kind: 'live', host: 'muse-code' });
    expect(contextHostStatus(root, 'cursor')).toMatchObject({ host: 'grok-build', support: 'unsupported', supported: false, configured: false });
    expect(contextHostStatus(root, 'grokbot')).toMatchObject({ host: 'grok-bot', support: 'unsupported', supported: false });
    expect(contextHostStatus(root, 'grok-build').message).toContain('allows or blocks submission');
    expect(contextHostStatus(root, 'openai').message).toContain('model/API provider');
    expect(contextHostStatus(root, 'not-a-host')).toMatchObject({ host: 'not-a-host', support: 'unknown', supported: false });
    expect(ALL_CONTEXT_HOST_IDS).toEqual(expect.arrayContaining(['augment-code', 'windsurf', 'grok', 'grok-bot', 'grok-build', 'gemini-web', 'muse-chat', 'openai-provider', 'anthropic-provider']));
    expect(resolveContextHost('cursor')).toMatchObject({ kind: 'non-live', host: { canonicalId: 'grok-build' } });
    expect(() => setupSupportedContextHosts(root, 'cursor')).toThrow('static rules');
    expect(() => setupSupportedContextHosts(root, 'grok')).toThrow('not a local project hook host');
    expect(() => setupSupportedContextHosts(root, 'not-a-host')).toThrow('Unknown context host');
    expect(disableSupportedContextHosts(root, 'windsurf')[0].support).toBe('static-only');
    expect(contextHostStatus(root, 'muse').requestedHost).toBe('muse');
  });

  it('preserves edited and unowned Copilot hook files on setup and disable', () => {
    const editedRoot = temporaryRoot('copilot-edited');
    setupContextHost(editedRoot, 'github-copilot');
    const editedPath = path.join(editedRoot, '.github/hooks/augx-context-refresh.json');
    const edited = JSON.parse(fs.readFileSync(editedPath, 'utf8'));
    edited.hooks.sessionStart[0].timeoutSec = 15;
    fs.writeFileSync(editedPath, JSON.stringify(edited, null, 2) + '\n', 'utf8');
    expect(() => setupContextHost(editedRoot, 'github-copilot')).toThrow('was edited');
    const disabled = disableContextHost(editedRoot, 'github-copilot');
    expect(disabled.configured).toBe(true);
    expect(disabled.message).toContain('Preserved the edited');
    expect(fs.existsSync(editedPath)).toBe(true);

    const unownedRoot = temporaryRoot('copilot-unowned');
    const unownedPath = path.join(unownedRoot, '.github/hooks/augx-context-refresh.json');
    fs.mkdirSync(path.dirname(unownedPath), { recursive: true });
    fs.writeFileSync(unownedPath, JSON.stringify({ version: 1, hooks: { userPromptTransformed: [] } }), 'utf8');
    const before = fs.readFileSync(unownedPath, 'utf8');
    expect(() => setupContextHost(unownedRoot, 'github-copilot')).toThrow('unowned Copilot hook file');
    expect(fs.readFileSync(unownedPath, 'utf8')).toBe(before);
    expect(contextHostStatus(unownedRoot, 'github-copilot').configured).toBe(false);
  });

  it.each(['gemini-cli', 'muse-code'] as const)('preserves edited %s handlers during disable', (host) => {
    const root = temporaryRoot(`edited-${host}`);
    const settingsPath = path.join(root, host === 'gemini-cli' ? '.gemini/settings.json' : '.muse/hooks.json');
    setupContextHost(root, host);
    const settings = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    const promptEvent = host === 'gemini-cli' ? 'BeforeAgent' : 'UserPromptSubmit';
    settings.hooks[promptEvent][0].hooks[0].description = 'User edited this Augx handler';
    fs.writeFileSync(settingsPath, JSON.stringify(settings), 'utf8');

    const disabled = disableContextHost(root, host);
    expect(disabled.configured).toBe(true);
    expect(disabled.message).toContain('Preserved 1 edited Augx hook handler');
    const after = JSON.parse(fs.readFileSync(settingsPath, 'utf8'));
    expect(after.hooks[promptEvent][0].hooks[0].description).toBe('User edited this Augx handler');
  });
});
