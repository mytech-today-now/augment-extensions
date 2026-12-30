import chalk from 'chalk';
import {
  formatHostIntegration,
  getHostIntegration,
  HOST_INTEGRATIONS,
} from '../lib/host-integrations';

export interface IntegrationCommandOptions {
  json?: boolean;
}

export function integrationsCommand(
  host: string | undefined,
  options: IntegrationCommandOptions = {}
): number {
  const selected = host ? getHostIntegration(host) : undefined;
  if (host && !selected) {
    console.error(chalk.red(
      `Unknown integration "${host}". Valid IDs: ${HOST_INTEGRATIONS.map((item) => item.id).join(', ')}.`
    ));
    process.exitCode = 1;
    return 1;
  }

  if (options.json) {
    console.log(JSON.stringify(selected ?? HOST_INTEGRATIONS, null, 2));
    return 0;
  }

  if (selected) {
    console.log(formatHostIntegration(selected));
    return 0;
  }

  console.log('Host integrations checked on 2026-12-30');
  for (const integration of HOST_INTEGRATIONS) {
    console.log([
      integration.id.padEnd(17),
      integration.category.padEnd(27),
      `exports=${integration.exportTargets.join(',') || 'none'}`,
      `context=${integration.contextHost ?? 'static/none'}`,
      `ollama=${integration.ollama.support}`,
    ].join('  '));
  }
  console.log('\nInspect a product with: augx integrations <id>');
  return 0;
}
