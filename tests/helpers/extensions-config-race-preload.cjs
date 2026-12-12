const fs = require('fs');
const path = require('path');

const configPath = path.resolve(process.env.AUGX_RACE_CONFIG_PATH || '');
const barrierPath = path.resolve(process.env.AUGX_RACE_BARRIER_PATH || '');
const threshold = Number(process.env.AUGX_RACE_BARRIER_THRESHOLD || '2');
const originalReadFileSync = fs.readFileSync.bind(fs);
const originalExistsSync = fs.existsSync.bind(fs);
const originalWriteFileSync = fs.writeFileSync.bind(fs);
const originalReaddirSync = fs.readdirSync.bind(fs);
const waitCell = new Int32Array(new SharedArrayBuffer(4));

fs.readFileSync = function (filePath, ...args) {
  if (
    typeof filePath === 'string' &&
    path.resolve(filePath) === configPath &&
    !originalExistsSync(`${configPath}.lock`)
  ) {
    const snapshot = originalReadFileSync(filePath, ...args);
    originalWriteFileSync(path.join(barrierPath, `${process.pid}.ready`), 'ready');
    const deadline = Date.now() + 15000;
    while (originalReaddirSync(barrierPath).filter((name) => name.endsWith('.ready')).length < threshold) {
      if (Date.now() >= deadline) {
        throw new Error('Test race barrier timed out waiting for concurrent readers.');
      }
      Atomics.wait(waitCell, 0, 0, 10);
    }
    return snapshot;
  }

  return originalReadFileSync(filePath, ...args);
};
