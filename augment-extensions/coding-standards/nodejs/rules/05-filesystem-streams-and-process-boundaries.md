# 5. Filesystem, streams, and process boundaries

## Keep filesystem access contained

- Use the consumer's existing filesystem abstraction and asynchronous APIs for routine application work. Synchronous file calls block the event loop and belong only in startup or short, bounded scripts when that choice is deliberate.
- Treat every path from a request, archive, plugin, or configuration file as untrusted. Resolve it under an allowed root and confirm the resolved relative path remains inside that root.
- Account for symlinks and filesystem races. If containment must survive an attacker changing directory entries, use an operating-system-appropriate design with file handles and permissions rather than a string-prefix check alone.
- Use `path.join()` or `path.resolve()` instead of concatenating platform paths. Do not assume slash, drive, case, or Unicode behavior is identical across operating systems.
- Handle expected system error codes such as missing files and permission failures deliberately. Do not retry every filesystem error as though it were temporary.
- Close `FileHandle` instances in `finally` blocks or another clear owner. Use exclusive creation and least-privilege permissions when files contain sensitive or shared data.

## Bound bytes and buffers

- Set limits for request bodies, file sizes, decompressed data, and decoded text before buffering them in memory.
- Specify encodings where bytes cross into text. Validate decoded content and reject malformed or oversized input before expensive parsing.
- Avoid copying large buffers unnecessarily. Measure allocation and memory pressure before introducing pooling or zero-copy optimizations.
- Do not log arbitrary file content, headers, environment values, or buffer dumps. Diagnostics should identify the boundary and size without exposing private data.

## Invoke child processes safely

- Prefer `execFile()` or `spawn()` with a fixed executable and an array of validated arguments. Keep shell interpretation disabled unless a shell is an explicit requirement.
- Never concatenate untrusted input into `exec()` or a shell command. Validate each argument for the target program's own option and file semantics; avoiding shell parsing alone does not prevent argument injection.
- Use an executable allowlist, working-directory policy, restricted environment, timeouts, output bounds, and explicit `stdio` behavior.
- Handle spawn errors, exit codes, termination signals, timeout, and output truncation as separate outcomes. Clean up listeners and terminate owned children during cancellation or shutdown.
- On Windows, `.bat` and `.cmd` files require special handling. Verify the exact platform behavior and avoid passing untrusted values through a command shell.
- Do not use synchronous child-process APIs in request or event-loop paths. Keep them limited to short, bounded setup work when justified.

```js
const { stdout } = await execFileAsync(process.execPath, ['--version'], {
  shell: false,
  timeout: 2000,
  maxBuffer: 1024,
});
```

The executable and argument are fixed. For caller-controlled values, add validation for the target program's option and path semantics.

The [safe child-process example](../examples/safe-child-process.cjs) invokes the current Node executable with a fixed `--version` argument. It does not accept a command or arguments from a caller.

## Review checklist

- Can a path escape its allowed root or follow a symlink outside it?
- Are input bytes, files, stream buffers, and process output bounded?
- Are file handles and streams closed on success, error, cancellation, and timeout?
- Is the child executable fixed, its argument list validated, and shell use avoided?
- Are environment, permissions, logs, and process lifetime restricted to the required scope?
