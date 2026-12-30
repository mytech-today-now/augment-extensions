import * as fs from 'fs';
import * as path from 'path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { integrationsCommand } from '../cli/src/commands/integrations';
import { formatHostIntegration, getHostIntegration, HOST_INTEGRATIONS } from '../cli/src/lib/host-integrations';
import { allAdapters, resolveTargets } from '../cli/src/adapters';
import { EXPORT_TARGETS, MIRROR_TOOLS, isMirrorTool, validateExportTargets } from '../cli/src/types/coordination-export';

const EXPECTED_IDS = [
  'claude-code', 'openclaw', 'codex-cli', 'hermes-agent', 'droid', 'cline',
  'oh-my-pi', 'qwen-code', 'opencode', 'hermes-desktop', 'pi',
  'deepseek-harness', 'terminal',
];

afterEach(() => {
  vi.restoreAllMocks();
  process.exitCode = 0;
});

describe('canonical host integration registry', () => {
  it('contains every requested product exactly once with official sources and documented feature mappings', () => {
    expect(HOST_INTEGRATIONS.map((item) => item.id)).toEqual(EXPECTED_IDS);
    expect(new Set(HOST_INTEGRATIONS.map((item) => item.id)).size).toBe(EXPECTED_IDS.length);
    const documentation = fs.readFileSync(path.resolve('docs/host-integrations.md'), 'utf8');

    for (const integration of HOST_INTEGRATIONS) {
      expect(integration.productName).toBeTruthy();
      expect(integration.category).toBeTruthy();
      expect(integration.identity).toBeTruthy();
      expect(integration.instructionSurface).toBeTruthy();
      expect(integration.skillSurface).toBeTruthy();
      expect(integration.mcpSurface).toBeTruthy();
      expect(integration.decisionLayer).toBeTruthy();
      expect(integration.contextSurface).toBeTruthy();
      expect(documentation).toContain(`| ${integration.productName} |`);
      for (const source of integration.sources) {
        expect(source.url).toMatch(/^https:\/\//);
        expect(documentation).toContain(source.url);
      }
      if (integration.id === 'terminal') expect(integration.sources).toHaveLength(0);
      else expect(integration.sources.length).toBeGreaterThan(0);
      expect(integration.ollama.detail).toBeTruthy();
    }
  });

  it('reports host-managed Ollama and Augx live-context capabilities separately', () => {
    const ollama = Object.fromEntries(HOST_INTEGRATIONS.map(({ id, ollama: status }) => [id, status.support]));
    expect(ollama).toEqual({
      'claude-code': 'not-verified',
      openclaw: 'native-provider',
      'codex-cli': 'native-provider',
      'hermes-agent': 'compatible-endpoint',
      droid: 'compatible-endpoint',
      cline: 'native-provider',
      'oh-my-pi': 'native-provider',
      'qwen-code': 'compatible-endpoint',
      opencode: 'native-provider',
      'hermes-desktop': 'compatible-endpoint',
      pi: 'compatible-endpoint',
      'deepseek-harness': 'not-verified',
      terminal: 'not-applicable',
    });
    expect(HOST_INTEGRATIONS.filter((item) => item.contextHost).map((item) => item.id)).toEqual([
      'claude-code', 'codex-cli', 'droid',
    ]);
    expect(getHostIntegration('DROID')?.id).toBe('droid');
    expect(getHostIntegration('missing')).toBeUndefined();
  });

  it('extends exports without expanding per-module mirror targets', () => {
    expect(EXPORT_TARGETS).toEqual([
      'claude-code', 'cursor', 'windsurf', 'copilot', 'agents-md', 'agents-skills', 'claude-skills',
    ]);
    expect(MIRROR_TOOLS).toEqual(['claude-code', 'cursor', 'windsurf', 'copilot']);
    expect(validateExportTargets(['agents-md', 'agents-skills', 'claude-skills'])).toEqual([
      'agents-md', 'agents-skills', 'claude-skills',
    ]);
    expect(isMirrorTool('agents-md')).toBe(false);
    expect(isMirrorTool('agents-skills')).toBe(false);
    expect(isMirrorTool('claude-skills')).toBe(false);
    expect(allAdapters().map((adapter) => adapter.id).sort()).toEqual([...EXPORT_TARGETS].sort());
    expect(resolveTargets('agents-md,agents-skills,claude-skills').map((adapter) => adapter.id)).toEqual([
      'agents-md', 'agents-skills', 'claude-skills',
    ]);
    expect(() => resolveTargets('agents-md')).not.toThrow();
  });

  it('lists, inspects, and serializes the canonical registry without writes', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(integrationsCommand(undefined)).toBe(0);
    expect(log.mock.calls.flat().join('\n')).toContain('droid');

    log.mockClear();
    expect(integrationsCommand('droid')).toBe(0);
    expect(log.mock.calls.flat().join('\n')).toContain('Factory');
    expect(log.mock.calls.flat().join('\n')).toContain('compatible-endpoint');
    expect(log.mock.calls.flat().join('\n')).toContain('.factory/settings.json');

    log.mockClear();
    expect(integrationsCommand(undefined, { json: true })).toBe(0);
    const parsed = JSON.parse(String(log.mock.calls[0][0]));
    expect(parsed).toHaveLength(13);

    expect(integrationsCommand('not-a-host')).toBe(1);
    expect(error.mock.calls.flat().join('\n')).toContain('Valid IDs');
    expect(formatHostIntegration(HOST_INTEGRATIONS[0])).toContain('Augx decision layer');
  });
});
