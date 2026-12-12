'use strict';

function readServiceConfig(environment) {
  const port = Number(environment.PORT ?? '3000');
  const mode = environment.NODE_ENV ?? 'development';
  const allowedModes = new Set(['development', 'test', 'production']);

  if (!Number.isSafeInteger(port) || port < 1 || port > 65535) {
    throw new RangeError('PORT must be an integer from 1 to 65535');
  }

  if (!allowedModes.has(mode)) {
    throw new Error('NODE_ENV must be development, test, or production');
  }

  return { port, mode };
}

module.exports = { readServiceConfig };

if (require.main === module) {
  const config = readServiceConfig(process.env);
  process.stdout.write(`${JSON.stringify(config)}\n`);
}
