# Runnable Node examples

These are two independent private fixtures, not Augx modules. Copy either directory to a disposable directory outside the Augx checkout before installing or running it. Keep every file in that directory at the same relative path. No test uses the network, production data, an environment secret, DOM or a provider.

## JavaScript baseline

Place `javascript/package.json`, `jest.config.cjs`, `cart.cjs`, `cart.spec.cjs`, `reminder.cjs` and `reminder.spec.cjs` together in the disposable fixture root. Use Node 18.14, 20, 22 or 24 and newer, matching Jest 30.5.2's supported releases, and npm. Inside that directory:

```sh
npm install
npm test
```

`npm test` runs `jest --config jest.config.cjs --ci --runInBand`. Expected: two passing suites and 16 passing tests, including expected invalid-input throws and dependency rejections. The cart uses integer cents and an injected repository. The reminder exercises promise microtasks, bounded fake-time advancement, cancellation and restoration of a real spy target. No real wait or external service is needed. Review and retain the generated dependency lock when adopting this as a real project.

## TypeScript baseline

Place all five files in `typescript/` together in another disposable root. This fixture pins Jest and `@jest/globals` 30.5.2, ts-jest 29.4.15 and TypeScript 5.9.3. It uses CommonJS output, strict typing, explicit Jest imports, `types: []` to avoid ambient runner conflicts and `skipLibCheck` for library declarations. The explicit application/test type check remains enabled.

```sh
npm install
npm run typecheck
npm test
```

Expected: type checking exits 0 and one suite with six passing tests. Invalid runtime inputs reject even when TypeScript callers normally prevent them. The explicit transform uses ts-jest; the separate type-check step also protects projects that later switch to a type-stripping transform. No `@types/jest` ambient dependency or ts-node config loader is needed.

## Maintainer execution with existing compatible tooling

Do not install dependencies inside the shipped examples. For repository verification, copy each fixture to an OS temporary directory and make the checkout's existing `node_modules` available through a temporary directory junction/symlink. Then execute the existing local Jest binary with `--config <absolute-fixture>/jest.config.cjs --ci --runInBand` and the existing `tsc` binary with `--noEmit --project <absolute-fixture>/tsconfig.json`. This uses only existing dependencies and must not rewrite their versions. Remove the temporary fixture, including its link, after execution.

The integration test automates these steps, verifies the declared dependencies are compatible, and checks that a deliberate TypeScript mismatch fails the type checker. Packaged guidance linking and asset browsing never perform these steps. Tests are named `.spec.cjs`/`.spec.ts` and are outside Augx's default test collection. Keep fixture coverage/caches outside source assets.

For a new Jest major, native ESM or a DOM/framework environment, start a separate fixture and verify its complete dependency/configuration matrix. The supplied examples do not claim those combinations.
