import { randomBytes } from 'crypto';
import * as fs from 'fs';
import * as path from 'path';

const TEMP_FILE_ATTEMPTS = 5;

/**
 * Write a complete file beside its destination, then replace the destination
 * with a same-filesystem rename. A failed staging or rename leaves the prior
 * destination in place.
 */
export function writeFileAtomicallySync(targetPath: string, contents: string): void {
  const directory = path.dirname(targetPath);
  let mode = 0o666;
  try {
    mode = fs.statSync(targetPath).mode & 0o777;
  } catch {
    // Use the normal umask-derived mode for a new destination.
  }

  let temporaryPath: string | undefined;
  let descriptor: number | undefined;
  let ownsTemporaryFile = false;

  try {
    for (let attempt = 0; attempt < TEMP_FILE_ATTEMPTS; attempt += 1) {
      const candidate = path.join(
        directory,
        `.${path.basename(targetPath)}.${process.pid}.${randomBytes(8).toString('hex')}.tmp`
      );

      try {
        descriptor = fs.openSync(candidate, 'wx', mode);
        temporaryPath = candidate;
        ownsTemporaryFile = true;
        break;
      } catch (error) {
        if (
          (error as NodeJS.ErrnoException).code === 'EEXIST' &&
          attempt + 1 < TEMP_FILE_ATTEMPTS
        ) {
          continue;
        }
        throw error;
      }
    }

    if (descriptor === undefined || temporaryPath === undefined) {
      throw new Error('Could not create a unique temporary file.');
    }

    fs.writeFileSync(descriptor, contents, 'utf-8');
    fs.fsyncSync(descriptor);
    fs.closeSync(descriptor);
    descriptor = undefined;
    fs.renameSync(temporaryPath, targetPath);
    ownsTemporaryFile = false;
  } catch (error) {
    if (descriptor !== undefined) {
      try {
        fs.closeSync(descriptor);
      } catch {
        // Preserve the original write or replacement failure.
      }
    }
    if (ownsTemporaryFile && temporaryPath !== undefined) {
      try {
        fs.unlinkSync(temporaryPath);
      } catch {
        // Preserve the original failure if cleanup is also unavailable.
      }
    }
    throw error;
  }
}
