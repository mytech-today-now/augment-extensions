# Official sources

Node.js documentation checked on 2026-12-11. Use the current documentation for the consumer's selected runtime because release status, APIs, flags, and defaults change over time.

## Releases, packages, and module formats

- [Node.js release schedule](https://nodejs.org/en/about/previous-releases): Current release lines, LTS phases, and production recommendations. Recheck the page before making a version decision.
- [Modules: Packages](https://nodejs.org/api/packages.html): Package scopes, `type`, `main`, `exports`, conditional exports, and package imports.
- [ECMAScript modules](https://nodejs.org/api/esm.html): ESM activation, file extensions, import specifiers, and CommonJS interoperability.
- [CommonJS modules](https://nodejs.org/api/modules.html): CommonJS loading, caching, package resolution, and interoperability.
- [Node.js security best practices](https://nodejs.org/en/learn/getting-started/security-best-practices): Runtime-specific threat model, dependency risks, and defensive practices.

## Asynchronous work and errors

- [Don't block the event loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop): Event-loop and worker-pool impact of CPU-bound work.
- [Events](https://nodejs.org/api/events.html): EventEmitter behavior and event listener contracts.
- [Streams](https://nodejs.org/api/stream.html): Stream lifecycle, buffering, backpressure, and `pipeline()`.
- [Errors](https://nodejs.org/api/errors.html): Error propagation, Node.js error codes, and error causes.
- [Process](https://nodejs.org/api/process.html): Environment variables, signals, process events, exit status, and shutdown behavior.

## I/O, subprocesses, tests, and diagnostics

- [File system](https://nodejs.org/api/fs.html): Promise and callback APIs, file handles, and streams.
- [Child processes](https://nodejs.org/api/child_process.html): `spawn()`, `execFile()`, shell behavior, output bounds, and process lifecycle.
- [Worker threads](https://nodejs.org/api/worker_threads.html): CPU-bound JavaScript work and worker lifecycle.
- [Test runner](https://nodejs.org/api/test.html): Built-in test APIs, mocks, timers, and execution. Use it only when the consumer's supported runtime includes the required APIs.
- [Diagnostics Channel](https://nodejs.org/api/diagnostics_channel.html): Diagnostic events and subscriber boundaries.
- [Command-line API](https://nodejs.org/api/cli.html): Runtime flags and environment-file behavior. Verify support and semantics against the target runtime.
