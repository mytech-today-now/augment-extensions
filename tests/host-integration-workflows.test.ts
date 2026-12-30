import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { InteractivePrompt } from '../cli/src/utils/interactive-prompt';

const exportMock = vi.hoisted(() => vi.fn(async () => 0));

vi.mock('../cli/src/commands/export', () => ({ exportCommand: exportMock }));

import { contextDisableCommand, contextSetupCommand } from '../cli/src/commands/context';
import { runHostIntegrationsInteractive, runModuleManager } from '../cli/src/commands/gui-module-manager';
import { setupContextHost } from '../cli/src/lib/context-hosts';

let project: string;
let log: ReturnType<typeof vi.spyOn>;
let error: ReturnType<typeof vi.spyOn>;

function promptFor(answers: unknown[]): InteractivePrompt {
  return {
    prompt: vi.fn(async () => {
      if (answers.length === 0) throw new Error('Unexpected GUI prompt');
      return answers.shift() as any;
    }),
  };
}

function configFile(relativePath: string): string {
  return path.join(project, relativePath);
}

beforeEach(() => {
  project = fs.mkdtempSync(path.join(os.tmpdir(), 'augx-host-workflows-'));
  fs.mkdirSync(configFile('.augment'), { recursive: true });
  fs.writeFileSync(configFile('.augment/extensions.json'), JSON.stringify({ version: '1.0.0', modules: [] }), 'utf8');
  exportMock.mockReset();
  exportMock.mockResolvedValue(0);
  process.exitCode = 0;
  log = vi.spyOn(console, 'log').mockImplementation(() => {});
  error = vi.spyOn(console, 'error').mockImplementation(() => {});
});

afterEach(() => {
  vi.restoreAllMocks();
  fs.rmSync(project, { recursive: true, force: true });
  process.exitCode = 0;
});

describe('preview-first context CLI', () => {
  it('shows project-scoped Droid setup and disable previews without writing unless --yes is supplied', () => {
    contextSetupCommand({ host: 'droid', project });
    const setupPreview = JSON.parse(String(log.mock.calls[0][0]));
    expect(setupPreview).toMatchObject({ action: 'setup-preview', project });
    expect(setupPreview.previews[0]).toMatchObject({
      host: 'droid',
      settingsPath: '.factory\\settings.json',
      action: 'create',
    });
    expect(fs.existsSync(configFile('.factory/settings.json'))).toBe(false);

    log.mockClear();
    contextSetupCommand({ host: 'droid', project, yes: true });
    expect(log.mock.calls.map((call) => JSON.parse(String(call[0])).action)).toEqual([
      'setup-preview-and-apply', 'setup',
    ]);
    expect(fs.existsSync(configFile('.factory/settings.json'))).toBe(true);

    log.mockClear();
    contextDisableCommand({ host: 'droid', project });
    const disablePreview = JSON.parse(String(log.mock.calls[0][0]));
    expect(disablePreview).toMatchObject({ action: 'disable-preview', project });
    expect(disablePreview.previews[0]).toMatchObject({
      host: 'droid',
      settingsPath: '.factory\\settings.json',
      action: 'remove',
    });
    expect(fs.existsSync(configFile('.factory/settings.json'))).toBe(true);

    log.mockClear();
    contextDisableCommand({ host: 'droid', project, yes: true });
    expect(log.mock.calls.map((call) => JSON.parse(String(call[0])).action)).toEqual([
      'disable-preview-and-apply', 'disable',
    ]);
    expect(fs.existsSync(configFile('.factory/settings.json'))).toBe(false);
    expect(error).not.toHaveBeenCalled();
  });
});

describe('GUI host integration actions', () => {
  it('shows all thirteen canonical entries in the read-only host picker', async () => {
    const answers = [{ integrationId: 'back' }];
    const prompt: InteractivePrompt = {
      prompt: vi.fn(async (questions: readonly unknown[]) => {
        const first = (questions as Array<{ choices?: Array<{ value: string }> }>)[0];
        expect(first.choices?.map((choice) => choice.value)).toEqual([
          'claude-code', 'openclaw', 'codex-cli', 'hermes-agent', 'droid', 'cline',
          'oh-my-pi', 'qwen-code', 'opencode', 'hermes-desktop', 'pi',
          'deepseek-harness', 'terminal', 'back',
        ]);
        return answers.shift() as any;
      }),
    };
    const before = fs.readdirSync(project).sort();

    await runHostIntegrationsInteractive(project, prompt);

    expect(fs.readdirSync(project).sort()).toEqual(before);
    expect(exportMock).not.toHaveBeenCalled();
  });

  it('routes the main GUI menu to Host Integrations and returns without changes', async () => {
    const answers = [
      { action: 'host-integrations' },
      { integrationId: 'back' },
      { action: 'exit' },
    ];
    let promptCalls = 0;
    const prompt: InteractivePrompt = {
      prompt: vi.fn(async (questions: readonly unknown[]) => {
        if (promptCalls === 0) {
          const first = (questions as Array<{ choices?: Array<{ value: string }> }>)[0];
          expect(first.choices?.some((choice) => choice.value === 'host-integrations')).toBe(true);
        }
        promptCalls += 1;
        if (answers.length === 0) throw new Error('Unexpected GUI prompt');
        return answers.shift() as any;
      }),
    };
    const before = fs.readdirSync(project).sort();

    await runModuleManager({ project }, prompt, async () => {});

    expect(answers).toEqual([]);
    expect(fs.readdirSync(project).sort()).toEqual(before);
    expect(exportMock).not.toHaveBeenCalled();
  });

  it('browses status without project writes and respects decline for live context setup', async () => {
    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'context-status' },
      { integrationId: 'droid' }, { action: 'context-setup' }, { confirm: false },
      { integrationId: 'back' },
    ]));

    expect(fs.existsSync(configFile('.factory/settings.json'))).toBe(false);
    expect(fs.existsSync(configFile('.augment/context-refresh/receipt.json'))).toBe(false);
    expect(log.mock.calls.flat().join('\n')).toContain('.factory/settings.json');
  });

  it('applies live context setup only after default-no confirmation', async () => {
    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'context-setup' }, { confirm: true },
      { integrationId: 'back' },
    ]));

    const settings = JSON.parse(fs.readFileSync(configFile('.factory/settings.json'), 'utf8'));
    expect(settings.hooks.UserPromptSubmit).toHaveLength(1);
    expect(settings.hooks.SessionStart[0].matcher).toBe('compact|resume');
    expect(error).not.toHaveBeenCalled();
  });

  it('preserves active hooks when context disable is declined', async () => {
    fs.mkdirSync(configFile('.factory'), { recursive: true });
    fs.writeFileSync(configFile('.factory/settings.json'), JSON.stringify({ model: 'keep-local-model' }), 'utf8');
    setupContextHost(project, 'droid');

    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'context-disable' }, { confirm: false },
      { integrationId: 'back' },
    ]));

    const settings = JSON.parse(fs.readFileSync(configFile('.factory/settings.json'), 'utf8'));
    expect(settings.model).toBe('keep-local-model');
    expect(settings.hooks.UserPromptSubmit).toHaveLength(1);
    expect(fs.existsSync(configFile('.augment/context-refresh/receipt.json'))).toBe(true);
  });

  it('removes only Augx hooks after context disable confirmation', async () => {
    fs.mkdirSync(configFile('.factory'), { recursive: true });
    fs.writeFileSync(configFile('.factory/settings.json'), JSON.stringify({ model: 'keep-local-model' }), 'utf8');
    setupContextHost(project, 'droid');

    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'context-disable' }, { confirm: true },
      { integrationId: 'back' },
    ]));

    expect(JSON.parse(fs.readFileSync(configFile('.factory/settings.json'), 'utf8'))).toEqual({ model: 'keep-local-model' });
    expect(fs.existsSync(configFile('.augment/context-refresh/receipt.json'))).toBe(false);
  });

  it('previews static export and does not invoke the writer after cancellation', async () => {
    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'export:agents-md' }, { confirm: false },
      { integrationId: 'back' },
    ]), 1);

    expect(exportMock).toHaveBeenCalledTimes(1);
    expect(exportMock).toHaveBeenCalledWith({ target: 'agents-md', previewContent: true, projectRoot: project });
    expect(fs.existsSync(configFile('AGENTS.md'))).toBe(false);
    expect(log.mock.calls.flat().join('\n')).toContain('Cancelled. No export files were written.');
  });

  it('calls the canonical export writer only after preview and explicit confirmation', async () => {
    await runHostIntegrationsInteractive(project, promptFor([
      { integrationId: 'droid' }, { action: 'export:agents-md' }, { confirm: true },
      { integrationId: 'back' },
    ]), 1);

    expect(exportMock).toHaveBeenNthCalledWith(1, { target: 'agents-md', previewContent: true, projectRoot: project });
    expect(exportMock).toHaveBeenNthCalledWith(2, { target: 'agents-md', projectRoot: project });
    expect(fs.existsSync(configFile('AGENTS.md'))).toBe(false);
    expect(log.mock.calls.flat().join('\n')).toContain('Export completed.');
  });
});
