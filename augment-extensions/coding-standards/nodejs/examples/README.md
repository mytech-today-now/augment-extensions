# Node.js examples

These files are small source examples for inspection and local validation. Augx displays them as static text and does not execute them while discovering, searching, showing, linking, or unlinking the module.

## Baseline and dependencies

- Examples use built-in Node.js modules only and declare no package dependencies.
- The consuming project's runtime and module settings remain authoritative. The module does not impose a Node.js minimum.
- `modules/package.json` demonstrates explicit conditional package entry points. It is illustrative and does not recommend dual-format output for every package.
- `config.cjs` validates non-secret environment values. It prints only the validated port and mode when run directly.
- `safe-child-process.cjs` uses the current Node executable and a fixed `--version` argument with shell execution disabled, a timeout, and a small output bound.

## Files

- `modules/package.json`, `modules/index.mjs`, and `modules/index.cjs` demonstrate separate ESM and CommonJS entry points for one package contract.
- `config.cjs` validates an integer port and an allowlisted runtime mode.
- `safe-child-process.cjs` demonstrates a bounded child-process call without accepting a command from input.

## Validation

From the repository root, check the syntax of the JavaScript examples:

```bash
node --check augment-extensions/coding-standards/nodejs/examples/config.cjs
node --check augment-extensions/coding-standards/nodejs/examples/safe-child-process.cjs
node --check augment-extensions/coding-standards/nodejs/examples/modules/index.mjs
node --check augment-extensions/coding-standards/nodejs/examples/modules/index.cjs
```

Run the package and configuration examples from their directory when validating manually. The child-process example prints the current Node version only. It does not contact the network, write files, or run a shell command.
