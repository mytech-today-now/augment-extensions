# Optional TypeScript Project Reference Example

This static configuration shows a small build graph made from TypeScript project references. It demonstrates compiler boundaries only. It does not configure package resolution, workspace linking, a runtime, a bundler, or a task runner.

The shared [tsconfig.base.json](tsconfig.base.json) contains type-checking choices only. Each project selects its own emit options. The [solution config](tsconfig.solution.json) lists the projects, and the app project references the core project.

With a compatible TypeScript compiler installed, run from this directory:

```sh
tsc --build tsconfig.solution.json
tsc --build tsconfig.solution.json --clean
```

The first command emits JavaScript, declarations, and build metadata under dist/. The second removes those generated files. The example uses NodeNext resolution for its package-free fixture; a consuming project must select module and moduleResolution for its actual runtime or bundler.
