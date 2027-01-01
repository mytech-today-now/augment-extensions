import * as path from 'path';
import { resolveDownloadsDirectory } from '../downloads-directory';

describe('resolveDownloadsDirectory', () => {
  it('reads and expands the current Windows Downloads registry value', () => {
    const executeFile = jest.fn(() =>
      '    {374DE290-123F-4565-9164-39C4925E467B}    REG_EXPAND_SZ    %USERPROFILE%\\Downloads\\Custom\r\n'
    );

    const result = resolveDownloadsDirectory('win32', {
      homeDirectory: 'C:\\Users\\tester',
      environment: { SystemRoot: 'C:\\Windows', USERPROFILE: 'C:\\Users\\tester' },
      executeFile,
    });

    expect(result).toBe('C:\\Users\\tester\\Downloads\\Custom');
    expect(executeFile).toHaveBeenCalledWith(
      path.win32.join('C:\\Windows', 'System32', 'reg.exe'),
      [
        'query',
        'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Explorer\\User Shell Folders',
        '/v',
        '{374DE290-123F-4565-9164-39C4925E467B}',
      ]
    );
  });

  it('fails clearly when Windows settings cannot be read or expanded', () => {
    expect(() => resolveDownloadsDirectory('win32', {
      homeDirectory: 'C:\\Users\\tester',
      environment: {},
      executeFile: () => { throw new Error('registry details'); },
    })).toThrow('Could not read the current user Downloads folder');

    expect(() => resolveDownloadsDirectory('win32', {
      homeDirectory: 'C:\\Users\\tester',
      environment: {},
      executeFile: () =>
        '{374DE290-123F-4565-9164-39C4925E467B} REG_EXPAND_SZ %MISSING%\\Downloads',
    })).toThrow('unavailable environment variable: MISSING');
  });

  it('uses xdg-user-dir on Linux when available', () => {
    const executeFile = jest.fn(() => '/home/tester/Incoming files\n');
    const exists = jest.fn(() => false);

    const result = resolveDownloadsDirectory('linux', {
      homeDirectory: '/home/tester',
      environment: {},
      executeFile,
      exists,
    });

    expect(result).toBe('/home/tester/Incoming files');
    expect(executeFile).toHaveBeenCalledWith('xdg-user-dir', ['DOWNLOAD']);
    expect(exists).not.toHaveBeenCalled();
  });

  it('uses the Linux user-dirs setting when xdg-user-dir is unavailable', () => {
    const readText = jest.fn(() => 'XDG_DOWNLOAD_DIR="${HOME}/Shared Downloads"\n');
    const result = resolveDownloadsDirectory('linux', {
      homeDirectory: '/home/tester',
      environment: { XDG_CONFIG_HOME: '/home/tester/.config' },
      executeFile: () => { throw new Error('not installed'); },
      exists: () => true,
      readText,
    });

    expect(result).toBe('/home/tester/Shared Downloads');
    expect(readText).toHaveBeenCalledWith('/home/tester/.config/user-dirs.dirs');
  });

  it('uses the Linux Downloads fallback and resolves macOS Downloads settings', () => {
    const linux = resolveDownloadsDirectory('linux', {
      homeDirectory: '/home/tester',
      environment: {},
      executeFile: () => { throw new Error('not installed'); },
      exists: () => false,
    });
    const macosExecute = jest.fn(() => '/Volumes/Shared/User Downloads/');
    const macos = resolveDownloadsDirectory('darwin', {
      homeDirectory: '/Users/tester',
      executeFile: macosExecute,
    });

    expect(linux).toBe('/home/tester/Downloads');
    expect(macos).toBe('/Volumes/Shared/User Downloads');
    expect(macosExecute).toHaveBeenCalledWith('osascript', ['-e', 'POSIX path of (path to downloads folder)']);
    expect(() => resolveDownloadsDirectory('darwin', {
      homeDirectory: '/Users/tester',
      executeFile: () => { throw new Error('AppleScript details'); },
    })).toThrow('Could not resolve the current user Downloads folder on macOS');
  });

  it('rejects malformed Linux settings, relative homes, and unsupported platforms', () => {
    expect(() => resolveDownloadsDirectory('linux', {
      homeDirectory: '/home/tester',
      environment: {},
      executeFile: () => { throw new Error('not installed'); },
      exists: () => true,
      readText: () => 'XDG_DOWNLOAD_DIR="$(touch /tmp/nope)"\n',
    })).toThrow('unsupported shell syntax');

    expect(() => resolveDownloadsDirectory('linux', {
      homeDirectory: 'relative',
      environment: {},
    })).toThrow('User home directory did not resolve to an absolute directory');

    expect(() => resolveDownloadsDirectory('freebsd' as NodeJS.Platform, {
      homeDirectory: '/home/tester',
    })).toThrow('not supported on freebsd');
  });
});
