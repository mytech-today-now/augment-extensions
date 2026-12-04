import { EventEmitter } from 'events';
import type { ChildProcess } from 'child_process';
import { spawnCommand } from '../process';
import { initializeOpenSpecProject } from '../init-integrations';

jest.mock('../process', () => {
  const actual = jest.requireActual('../process');
  return { ...actual, spawnCommand: jest.fn() };
});

const mockSpawnCommand = spawnCommand as jest.MockedFunction<typeof spawnCommand>;

function createChildProcess(): ChildProcess {
  return new EventEmitter() as ChildProcess;
}

describe('OpenSpec initialization helper', () => {
  beforeEach(() => jest.clearAllMocks());

  it('runs only the OpenSpec project initializer without configuring agent tools', async () => {
    const child = createChildProcess();
    mockSpawnCommand.mockReturnValueOnce(child);
    const projectRoot = 'C:\\fixtures\\project';

    const initialized = initializeOpenSpecProject(projectRoot);
    child.emit('close', 0, null);

    await expect(initialized).resolves.toBeUndefined();
    expect(mockSpawnCommand).toHaveBeenCalledWith(
      'openspec',
      ['init', '--tools', 'none', '--scope', 'project', '--no-animation'],
      { cwd: projectRoot, stdio: 'inherit' }
    );
  });

  it('reports a missing OpenSpec CLI with a manual next step', async () => {
    const child = createChildProcess();
    mockSpawnCommand.mockReturnValueOnce(child);
    const initialized = initializeOpenSpecProject('C:\\fixtures\\project');
    const error = Object.assign(new Error('not found'), { code: 'ENOENT' });
    child.emit('error', error);

    await expect(initialized).rejects.toThrow(
      'The OpenSpec CLI is required for `augx init openspec`. Install OpenSpec using its official setup instructions'
    );
  });

  it('reports an OpenSpec initialization failure without retrying', async () => {
    const child = createChildProcess();
    mockSpawnCommand.mockReturnValueOnce(child);
    const initialized = initializeOpenSpecProject('C:\\fixtures\\project');
    child.emit('close', 2, null);

    await expect(initialized).rejects.toThrow('OpenSpec initialization failed with exit code 2');
    expect(mockSpawnCommand).toHaveBeenCalledTimes(1);
  });
});
