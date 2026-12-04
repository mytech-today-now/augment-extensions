import type { ChildProcess } from 'child_process';
import { spawnCommand } from './process';

const OPENSPEC_INIT_ARGS = [
  'init',
  '--tools',
  'none',
  '--scope',
  'project',
  '--no-animation'
];

/**
 * Initialize OpenSpec in a project without configuring other agent tools or
 * changing Augx setup. Existing OpenSpec projects are handled by the caller.
 */
export function initializeOpenSpecProject(projectRoot: string): Promise<void> {
  return new Promise((resolve, reject) => {
    let child: ChildProcess;
    try {
      child = spawnCommand('openspec', OPENSPEC_INIT_ARGS, {
        cwd: projectRoot,
        stdio: 'inherit'
      });
    } catch (error) {
      reject(describeOpenSpecStartError(error));
      return;
    }

    child.once('error', error => reject(describeOpenSpecStartError(error)));
    child.once('close', (code, signal) => {
      if (code === 0) {
        resolve();
        return;
      }

      const status = code === null ? `signal ${signal ?? 'unknown'}` : `exit code ${code}`;
      reject(new Error(
        `OpenSpec initialization failed with ${status}. Review the OpenSpec output and resolve any project conflicts before retrying.`
      ));
    });
  });
}

function describeOpenSpecStartError(error: unknown): Error {
  const cause = error instanceof Error ? error : new Error(String(error));
  const code = (cause as NodeJS.ErrnoException).code;
  if (code === 'ENOENT') {
    return new Error(
      'The OpenSpec CLI is required for `augx init openspec`. Install OpenSpec using its official setup instructions, then rerun this command. Augx does not install external tools.'
    );
  }
  return new Error(`Could not start the OpenSpec CLI: ${cause.message}`);
}
