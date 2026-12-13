import * as fs from 'fs';
import * as path from 'path';

const packageRoot = path.resolve(__dirname, '..');
const manifest = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package.json'), 'utf8'));
const lockfile = JSON.parse(fs.readFileSync(path.join(packageRoot, 'package-lock.json'), 'utf8'));

describe('npm package self-dependency', () => {
  it('does not declare itself as a runtime dependency', () => {
    for (const section of ['dependencies', 'optionalDependencies']) {
      const dependencies = manifest[section] || {};
      expect(Object.prototype.hasOwnProperty.call(dependencies, manifest.name)).toBe(false);
    }
  });

  it('does not lock a second installed copy of itself', () => {
    const selfPackagePath = `node_modules/${manifest.name}`;
    expect(Object.prototype.hasOwnProperty.call(lockfile.packages, selfPackagePath)).toBe(false);
  });
});
