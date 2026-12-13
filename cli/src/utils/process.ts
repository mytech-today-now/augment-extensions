import {
  type ChildProcess,
  type SpawnOptions,
  type SpawnSyncOptions,
  type SpawnSyncReturns,
  spawn as nodeSpawn
} from 'child_process';
import * as path from 'path';
import crossSpawnModule from 'cross-spawn';

type CrossSpawn = typeof nodeSpawn & {
  sync: typeof import('child_process').spawnSync;
};

// cross-spawn resolves Windows .cmd/.bat launchers and safely passes argv while
// keeping native executable launches shell-free.
const crossSpawn = crossSpawnModule as CrossSpawn;

export interface CapturedCommandResult {
  stdout: string;
  stderr: string;
  status: number | null;
  signal: NodeJS.Signals | null;
}

export const DEFAULT_CAPTURE_MAX_OUTPUT_BYTES = 256 * 1024;

const CAPTURE_KILL_GRACE_MS = 100;

export type CommandCaptureFailureStage =
  | 'spawn'
  | 'timeout'
  | 'output-limit'
  | 'exit'
  | 'empty-output';

export class CommandCaptureError extends Error {
  readonly stage: CommandCaptureFailureStage;
  readonly executable: string;
  readonly capturedOutputBytes?: number;
  readonly status?: number | null;
  readonly signal?: NodeJS.Signals | null;

  constructor(
    stage: CommandCaptureFailureStage,
    executable: string,
    capturedOutputBytes?: number,
    exit?: Pick<CapturedCommandResult, 'status' | 'signal'>
  ) {
    const exitDetail = exit?.signal
      ? ` after signal ${exit.signal}`
      : exit?.status !== null && exit?.status !== undefined
        ? ` with status ${exit.status}`
        : '';
    const message = stage === 'output-limit'
      ? 'Command help exceeded the output limit; existing help was retained.'
      : stage === 'timeout'
        ? 'Command help timed out; existing help was retained.'
        : stage === 'exit'
          ? `Command help probe did not exit successfully${exitDetail}; existing help was retained.`
          : stage === 'empty-output'
            ? 'Command help probe returned no output; existing help was retained.'
            : `Command spawn failed for executable "${executable}".`;

    super(message);
    this.name = 'CommandCaptureError';
    this.stage = stage;
    this.executable = executable;
    if (capturedOutputBytes !== undefined) {
      this.capturedOutputBytes = capturedOutputBytes;
    }
    if (exit !== undefined) {
      this.status = exit.status;
      this.signal = exit.signal;
    }
  }
}

export type CaptureCommandOptions = Omit<SpawnOptions, 'stdio'> & {
  timeout?: number;
  /** Maximum combined stdout and stderr bytes retained. Defaults to 256 KiB. */
  maxOutputBytes?: number;
};

export function spawnCommand(
  command: string,
  args: string[] = [],
  options: SpawnOptions = {}
): ChildProcess {
  return crossSpawn(command, args, { windowsHide: true, ...options });
}

export function terminateProcessTree(
  child: ChildProcess,
  signal: 'SIGTERM' | 'SIGKILL'
): void {
  const pid = child.pid;
  const terminateDirectChild = (): void => {
    try {
      child.kill(signal);
    } catch {
      // The child may already have exited; cancellation cleanup is best effort.
    }
  };

  if (pid === undefined) {
    terminateDirectChild();
    return;
  }

  if (process.platform !== 'win32') {
    try {
      process.kill(-pid, signal);
    } catch {
      terminateDirectChild();
    }
    return;
  }

  const systemRoot = process.env.SystemRoot || 'C:\\Windows';
  const taskkillPath = path.join(systemRoot, 'System32', 'taskkill.exe');
  const args = ['/PID', String(pid), '/T'];
  if (signal === 'SIGKILL') {
    args.push('/F');
  }

  let fallbackAttempted = false;
  const fallbackToOwnedChild = (): void => {
    if (fallbackAttempted) return;
    fallbackAttempted = true;
    terminateDirectChild();
  };

  try {
    const treeTerminator = nodeSpawn(taskkillPath, args, {
      stdio: 'ignore',
      windowsHide: true,
    });
    treeTerminator.once('error', fallbackToOwnedChild);
    treeTerminator.once('close', code => {
      if (code !== 0) fallbackToOwnedChild();
    });
  } catch {
    fallbackToOwnedChild();
  }
}

export function spawnCommandSync(
  command: string,
  args: string[] = [],
  options: SpawnSyncOptions = {}
): SpawnSyncReturns<string | Buffer> {
  return crossSpawn.sync(command, args, { windowsHide: true, ...options });
}

export function captureCommand(
  command: string,
  args: string[] = [],
  options: CaptureCommandOptions = {}
): Promise<CapturedCommandResult> {
  const {
    timeout = 5000,
    maxOutputBytes = DEFAULT_CAPTURE_MAX_OUTPUT_BYTES,
    ...spawnOptions
  } = options;

  if (!Number.isSafeInteger(maxOutputBytes) || maxOutputBytes < 0) {
    return Promise.reject(new RangeError('maxOutputBytes must be a non-negative safe integer'));
  }

  return new Promise((resolve, reject) => {
    let stdoutChunks: Buffer[] = [];
    let stderrChunks: Buffer[] = [];
    let stdoutBytes = 0;
    let stderrBytes = 0;
    let outputBytes = 0;
    let settled = false;
    let aborting = false;
    let closed = false;
    let spawned = false;
    let pendingFailure: Error | undefined;
    let cleanupDone = false;
    let timeoutId: NodeJS.Timeout | undefined;
    let killTimer: NodeJS.Timeout | undefined;
    let finalCleanupTimer: NodeJS.Timeout | undefined;

    let child: ChildProcess;
    try {
      child = spawnCommand(command, args, {
        ...spawnOptions,
        stdio: ['ignore', 'pipe', 'pipe']
      });
    } catch {
      reject(new CommandCaptureError('spawn', command));
      return;
    }

    const clearTimer = (timer: NodeJS.Timeout | undefined): void => {
      if (timer) clearTimeout(timer);
    };

    const discardAndDrain = (): void => {
      stdoutChunks = [];
      stderrChunks = [];
      stdoutBytes = 0;
      stderrBytes = 0;
      outputBytes = 0;
      child.stdout?.off('data', onStdoutData);
      child.stderr?.off('data', onStderrData);
      child.stdout?.resume();
      child.stderr?.resume();
    };

    const cleanup = (): void => {
      if (cleanupDone) return;
      cleanupDone = true;

      clearTimer(timeoutId);
      clearTimer(killTimer);
      clearTimer(finalCleanupTimer);
      timeoutId = undefined;
      killTimer = undefined;
      finalCleanupTimer = undefined;

      child.stdout?.off('data', onStdoutData);
      child.stderr?.off('data', onStderrData);
      child.off('spawn', onSpawn);
      child.off('error', onError);
      child.off('close', onClose);
      // A late child error after settlement must not become an unhandled event.
      child.on('error', absorbLateError);
    };

    const settleFailure = (error: Error): void => {
      if (settled) return;
      settled = true;
      clearTimer(timeoutId);
      timeoutId = undefined;
      cleanup();
      reject(error);
    };

    const rejectOnce = (error: Error, terminate: boolean = false): void => {
      if (settled || aborting) return;

      if (!terminate) {
        settleFailure(error);
        return;
      }

      aborting = true;
      pendingFailure = error;
      clearTimer(timeoutId);
      timeoutId = undefined;
      discardAndDrain();
      try {
        child.kill('SIGTERM');
      } catch {
        // A bounded follow-up kill is still attempted below.
      }

      killTimer = setTimeout(() => {
        killTimer = undefined;
        if (closed) return;

        try {
          child.kill('SIGKILL');
        } catch {
          // Closing the pipes below remains the final cleanup step.
        }

        finalCleanupTimer = setTimeout(() => {
          finalCleanupTimer = undefined;
          if (!closed) {
            child.stdout?.destroy();
            child.stderr?.destroy();
          }
          cleanup();
          if (pendingFailure) settleFailure(pendingFailure);
        }, CAPTURE_KILL_GRACE_MS);
      }, CAPTURE_KILL_GRACE_MS);
    };

    const appendChunk = (stream: 'stdout' | 'stderr', chunk: Buffer | string): void => {
      if (settled || aborting) return;
      const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, 'utf8');

      if (outputBytes + buffer.byteLength > maxOutputBytes) {
        rejectOnce(
          new CommandCaptureError('output-limit', command, outputBytes),
          true
        );
        return;
      }

      outputBytes += buffer.byteLength;
      if (stream === 'stdout') {
        stdoutChunks.push(buffer);
        stdoutBytes += buffer.byteLength;
      } else {
        stderrChunks.push(buffer);
        stderrBytes += buffer.byteLength;
      }
    };

    const onStdoutData = (chunk: Buffer | string): void => appendChunk('stdout', chunk);
    const onStderrData = (chunk: Buffer | string): void => appendChunk('stderr', chunk);
    const onSpawn = (): void => { spawned = true; };
    const absorbLateError = (): void => {};
    const onError = (_error: Error): void => {
      if (settled || aborting || spawned) return;
      rejectOnce(new CommandCaptureError('spawn', command));
    };
    const onClose = (status: number | null, signal: NodeJS.Signals | null): void => {
      closed = true;
      if (aborting && pendingFailure) {
        settleFailure(pendingFailure);
        return;
      }

      if (settled) {
        cleanup();
        return;
      }

      settled = true;
      cleanup();
      resolve({
        stdout: Buffer.concat(stdoutChunks, stdoutBytes).toString('utf8'),
        stderr: Buffer.concat(stderrChunks, stderrBytes).toString('utf8'),
        status,
        signal
      });
    };

    child.stdout?.on('data', onStdoutData);
    child.stderr?.on('data', onStderrData);
    child.once('spawn', onSpawn);
    child.on('error', onError);
    child.on('close', onClose);

    timeoutId = setTimeout(() => {
      rejectOnce(new CommandCaptureError('timeout', command, outputBytes), true);
    }, timeout);
  });
}
