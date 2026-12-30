import * as fs from 'fs';
import * as path from 'path';

function isWithin(root: string, candidate: string): boolean {
  const relative = path.relative(root, candidate);
  return relative === '' || (
    relative !== '..' &&
    !relative.startsWith(`..${path.sep}`) &&
    !path.isAbsolute(relative)
  );
}

/** Reject native host export paths that escape the project through traversal or symlinks. */
export function assertPathWithinProject(projectRoot: string, targetPath: string): void {
  const root = path.resolve(projectRoot);
  const target = path.resolve(targetPath);
  if (!isWithin(root, target)) {
    throw new Error('Native host export path must stay inside the selected project.');
  }

  let ancestor = target;
  let targetExists = false;
  for (;;) {
    try {
      fs.lstatSync(ancestor);
      targetExists = ancestor === target;
      break;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT') {
        throw new Error('Native host export path cannot be safely inspected.');
      }
      const parent = path.dirname(ancestor);
      if (parent === ancestor) throw new Error('Native host export path has no existing parent.');
      ancestor = parent;
    }
  }

  if (targetExists && fs.lstatSync(target).isSymbolicLink()) {
    throw new Error('Native host export destination is a symbolic link. Replace it with a regular file before exporting.');
  }

  let rootReal: string;
  let ancestorReal: string;
  try {
    rootReal = fs.realpathSync(root);
    ancestorReal = fs.realpathSync(ancestor);
  } catch {
    throw new Error('Native host export project or parent directory cannot be safely resolved.');
  }
  if (!isWithin(rootReal, ancestorReal)) {
    throw new Error('Native host export path resolves outside the selected project.');
  }
}
