'use strict';

const { execFile } = require('node:child_process');
const { promisify } = require('node:util');

const execFileAsync = promisify(execFile);

async function getNodeVersion() {
  const result = await execFileAsync(process.execPath, ['--version'], {
    encoding: 'utf8',
    shell: false,
    timeout: 2000,
    maxBuffer: 1024,
    windowsHide: true,
  });

  return result.stdout.trim();
}

if (require.main === module) {
  getNodeVersion()
    .then((version) => process.stdout.write(`${version}\n`))
    .catch((error) => {
      process.stderr.write(`Could not read Node.js version: ${error.message}\n`);
      process.exitCode = 1;
    });
}

module.exports = { getNodeVersion };
