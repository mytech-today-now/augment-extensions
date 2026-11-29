# Baseline and configuration

Apply configuration changes only after establishing how the target project runs tests.

1. Read package scripts and the lockfile. Record the package manager and resolved Jest, Node, TypeScript, environment and transformer versions. Use the project's local executable; avoid an unpinned `npx` fallback that downloads tooling.
2. Identify package `type`, `.cjs`/`.mjs`/`.ts` extensions, framework presets and build-time aliases. Check the framework's supported Jest combinations before replacing a preset.
3. Run the narrow existing test command, inspect `--showConfig` and `--listTests`, and preserve that baseline. Determine whether failures arise before transformation, during resolution or during execution.
4. Keep test files close to the behavior they verify unless the repository has an established integration layout. Give unit, integration and slow external tests distinct patterns or Jest projects.
5. Exclude generated, built, vendored and fixture trees deliberately. Keep Jest and Vitest collection disjoint when both are present. Changing suffixes can silently move tests between runners.

For a plain CommonJS Node fixture with `.spec.cjs` tests:

```js
// jest.config.cjs
module.exports = {
  rootDir: __dirname,
  testEnvironment: 'node',
  testMatch: ['<rootDir>/*.spec.cjs'],
  transform: {},
  clearMocks: true,
  restoreMocks: true,
};
```

This is a baseline for untransformed CommonJS, not a configuration for TypeScript, JSX or native ESM. Use either `testMatch` or `testRegex`, not both. `rootDir` anchors `<rootDir>` substitutions; `roots` limits where Jest looks for tests and source. Avoid anchoring paths to the invoking shell's current directory. A `.cjs` config remains CommonJS even inside a package with `type: module`.

- Use `setupFiles` for initialization before the test framework exists. Use `setupFilesAfterEnv` for matchers and hooks that require Jest APIs. Restore global state changed by either.
- Keep `moduleNameMapper` regexes anchored and narrow, for example `'^@app/(.*)$': '<rootDir>/src/$1'`. Match TypeScript/build aliases intentionally. Mapping assets to stubs is a unit-test choice, not proof that production bundling works.
- Resolver settings choose modules; transforms compile selected file contents. Do not use one to disguise a problem in the other. `transformIgnorePatterns` normally excludes dependencies. Allow transformation only for the dependency paths that need it, accounting for the package manager's real directory structure.
- For a monorepo, use `projects` with an explicit config and distinct `displayName` per project. Confirm each project's resolved roots, setup and environment. Do not assume top-level settings inherit identically in every layout.
- Put caches, coverage and emitted TypeScript outside maintained guidance assets. Commit configuration and dependency locks, not transient outputs.

Verify with the exact project-local runner and an explicit configuration:

```sh
node node_modules/jest/bin/jest.js --config jest.config.cjs --showConfig
node node_modules/jest/bin/jest.js --config jest.config.cjs --listTests --runInBand
```

Use [Jest 29.7 configuration](https://jestjs.io/docs/29.7/configuration) for option semantics. Newer-major defaults can discover additional file extensions; inspect the [Jest 30 migration guide](https://jestjs.io/docs/upgrading-to-jest30) before upgrading.
