# TypeScript, ESM and environments

Choose execution settings from the consumer's actual module format and framework. Preserve its build contract; a test-only transform should not silently redefine production resolution.

## JavaScript and TypeScript execution

- Plain Node-compatible CommonJS can use `.cjs` and `transform: {}`. JSX, syntax outside the chosen runtime and TypeScript need an appropriate transform or a separate compilation step.
- For ts-jest, match its supported Jest/TypeScript/Node ranges. Configure an explicit `transform` tuple with the chosen tsconfig. Do not combine a custom transform and a competing preset without understanding the resulting configuration.
- Babel with the TypeScript preset removes types; it does not prove type correctness. The same limitation applies to transpile-only transformer modes. Run the project's real `tsc --noEmit` or framework type-check command separately.
- Import `describe`, `test`, `expect` and `jest` from `@jest/globals` for explicit APIs and matching types. If using ambient globals, scope `@types/jest` to the correct test tsconfig. Do not expose Vitest and Jest ambient globals together.
- TypeScript `paths` does not rewrite runtime imports. Align Jest mappings intentionally and verify a real import through the mapped path when aliases are in scope.

The supplied CommonJS TypeScript fixture uses:

```js
module.exports = {
  rootDir: __dirname,
  testEnvironment: 'node',
  testMatch: ['<rootDir>/*.spec.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: '<rootDir>/tsconfig.json' }],
  },
  clearMocks: true,
  restoreMocks: true,
};
```

It has its own strict tsconfig and a separate `tsc --noEmit` command. It does not inherit the consuming project's config or require a TypeScript-config loader. See [ts-jest 29.4 options](https://kulshekhar.github.io/ts-jest/docs/getting-started/options) and [Jest's TypeScript choices](https://jestjs.io/docs/29.7/getting-started).

## Native ESM is a separate configuration

1. Confirm package `type` and extensions select ESM in the application. Do not enable ESM only because source uses `import`; a transform may emit CommonJS.
2. For Jest 29.7, follow its experimental VM-module instructions, including `node --experimental-vm-modules` and either disabled transforms or a transform that emits ESM. Configure `extensionsToTreatAsEsm` only for appropriate non-default extensions.
3. Import the `jest` object explicitly. Set up `jest.unstable_mockModule` before dynamically importing the consumer; static imports are evaluated too early for CommonJS-style mock hoisting.
4. Verify framework, transformer and dependency support for the precise versions. Do not copy the supplied CommonJS fixture and expect native ESM mocking semantics. This module does not ship an executable ESM fixture.

See [Jest 29.7 ESM](https://jestjs.io/docs/29.7/ecmascript-modules). Its experimental behavior and newer-major changes require independent verification.

## Node, DOM and framework boundaries

- Use `testEnvironment: 'node'` for server/domain code. Select `jsdom` only for tests needing DOM APIs. Since Jest 28, `jest-environment-jsdom` is a separate dependency; select a version compatible with the Jest major.
- A DOM emulator is not browser layout, rendering, device or accessibility proof. Retain real browser tests where those behaviors matter.
- When Testing Library is already appropriate, test roles, accessible names and user behavior; initialize its Jest matchers in `setupFilesAfterEnv`. Install the relevant library and matcher packages explicitly in the consumer. They are optional and are not installed by guidance linking.
- Preserve framework presets for React Native, Next.js, Angular or other adapters. Check their current official compatibility guidance before combining transforms. Test only the smallest necessary integration, using local substitutes for network/filesystem boundaries.
- Restore environment variables and document/global mutations. Do not install broad polyfills just to hide an environment mismatch; identify which production API is actually required.

The supplied runnable fixtures deliberately use Node and CommonJS. DOM, browser and framework combinations require their own dependencies/configuration and are not claimed as executed examples. See [Jest environment configuration](https://jestjs.io/docs/29.7/configuration#testenvironment-string).
