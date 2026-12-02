import { EventEmitter } from 'events';
import { PassThrough } from 'stream';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const mockCrossSpawn = vi.hoisted(() => Object.assign(vi.fn(), { sync: vi.fn() }));

vi.mock('cross-spawn', () => ({ default: mockCrossSpawn }));

import {
  captureCommand,
  CommandCaptureError,
  DEFAULT_CAPTURE_MAX_OUTPUT_BYTES
} from '@cli/utils/process';

class FakeChild extends EventEmitter {
  stdout = new PassThrough();
  stderr = new PassThrough();
  kill = vi.fn(() => true);
}

function useChild(child: FakeChild): void {
  mockCrossSpawn.mockReturnValue(child);
}

describe('captureCommand', () => {
  beforeEach(() => {
    mockCrossSpawn.mockReset();
    vi.useRealTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('documents a conservative default combined output limit', () => {
    expect(DEFAULT_CAPTURE_MAX_OUTPUT_BYTES).toBe(256 * 1024);
  });

  it.each([
    ['stdout-only', (child: FakeChild) => child.stdout.write(Buffer.from('four')), 0, 3],
    ['stderr-only', (child: FakeChild) => child.stderr.write(Buffer.from('four')), 0, 3],
    [
      'alternating stdout and stderr',
      (child: FakeChild) => {
        child.stdout.write(Buffer.from('ab'));
        child.stderr.write(Buffer.from('cd'));
        child.stdout.write(Buffer.from('e'));
      },
      4,
      4
    ]
  ])('rejects %s once the combined byte limit is exceeded', async (_name, emit, expectedBytes, limit) => {
    const child = new FakeChild();
    useChild(child);

    let settlementCount = 0;
    const capture = captureCommand('synthetic-tool', [], { maxOutputBytes: limit });
    capture.then(() => { settlementCount += 1; }, () => { settlementCount += 1; });
    emit(child);

    child.emit('error', new Error('PATH=private-value'));
    child.emit('close', null, 'SIGTERM');
    const error = await capture.catch((failure: unknown) => failure);
    expect(error).toBeInstanceOf(CommandCaptureError);
    expect(error).toMatchObject({
      stage: 'output-limit',
      executable: 'synthetic-tool',
      capturedOutputBytes: expectedBytes
    });
    expect((error as CommandCaptureError).capturedOutputBytes).toBeLessThanOrEqual(limit);
    expect(child.kill).toHaveBeenCalledWith('SIGTERM');

    child.emit('close', null, 'SIGTERM');
    child.emit('error', new Error('late error'));
    await Promise.resolve();

    expect(settlementCount).toBe(1);
    expect((error as Error).message).not.toContain('private-value');
  });

  it('counts multibyte UTF-8 bytes across chunk boundaries and accepts an exact-limit capture', async () => {
    const child = new FakeChild();
    useChild(child);

    const capture = captureCommand('synthetic-tool', ['literal arg'], { maxOutputBytes: 4 });
    child.stdout.write(Buffer.from([0xc3]));
    child.stdout.write(Buffer.from([0xa9, 0xc3]));
    child.stdout.write(Buffer.from([0xa9]));
    child.emit('close', 7, null);

    await expect(capture).resolves.toEqual({
      stdout: 'éé',
      stderr: '',
      status: 7,
      signal: null
    });
    expect(mockCrossSpawn).toHaveBeenCalledWith(
      'synthetic-tool',
      ['literal arg'],
      expect.objectContaining({
        windowsHide: true,
        stdio: ['ignore', 'pipe', 'pipe']
      })
    );
  });

  it('clears timeout and termination timers when an overflowed child closes', async () => {
    vi.useFakeTimers();
    const child = new FakeChild();
    useChild(child);

    const capture = captureCommand('synthetic-tool', [], {
      timeout: 500,
      maxOutputBytes: 1
    });
    child.stdout.write(Buffer.from('too much'));

    expect(vi.getTimerCount()).toBe(1);

    child.emit('close', null, 'SIGTERM');
    await expect(capture).rejects.toMatchObject({ stage: 'output-limit' });
    expect(vi.getTimerCount()).toBe(0);
  });

  it('reports spawn failures with only the stage and executable identity', async () => {
    const child = new FakeChild();
    useChild(child);

    const capture = captureCommand('synthetic-tool', []);
    child.emit('error', new Error('PATH=private-value HOME=private-value'));

    const error = await capture.catch((failure: unknown) => failure);
    expect(error).toMatchObject({
      name: 'CommandCaptureError',
      stage: 'spawn',
      executable: 'synthetic-tool'
    });
    expect((error as Error).message).toContain('synthetic-tool');
    expect((error as Error).message).not.toContain('private-value');
    child.emit('close', null, null);
  });
});
