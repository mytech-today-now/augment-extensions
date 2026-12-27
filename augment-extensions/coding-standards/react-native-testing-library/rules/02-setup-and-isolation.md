# Setup and isolation

Keep test setup aligned with the consuming application's existing React Native toolchain. Begin with its current React Native Jest preset and Babel configuration. RNTL documents the `react-native` preset as supported; other preset combinations need separate compatibility evidence.

## Install compatible packages

Use the package name `@testing-library/react-native`. For RNTL v14, install the Test Renderer package named `test-renderer` at the release matching the project's React minor. Check the selected RNTL version's peer dependencies and Node.js engine before installation. The module's example versions are dated reference values, not upgrade instructions.

Do not replace an app's preset, transform, module resolver, or package manager to make a copied example fit. Keep the React Native preset's transforms intact and add only setup required by the actual module under test.

## Keep setup small

RNTL supplies its Jest matchers when a test imports from `@testing-library/react-native`. Avoid adding a second matcher setup that duplicates or conflicts with this behavior. Keep native module mocks in the consuming project's established test setup only when they are needed across tests; otherwise keep the mock close to its test.

Before changing test setup:

- Check the app's existing preset and transforms.
- Add only the matcher, mock, or cleanup setup the installed version needs.
- Keep reusable setup free of scenario-specific state.

Some packages depend on native modules that Node cannot load. Mock that external native boundary using the package's current documented test setup. Prefer supported public mock entry points over copying internal React Native paths that may change between releases.

## Reset state between tests

Create fresh provider values, stores, mock data, and mutable fixtures for each test. Clear or restore spies and mocks according to the runner's lifecycle. Do not share a mutable component tree or store between tests unless shared state is the behavior under test.

The default RNTL entry point registers `cleanup` after each test when the runner provides an `afterEach` global. If using `@testing-library/react-native/pure`, explicitly await `cleanup` in teardown. Avoid duplicate cleanup hooks without a specific reason.

When the pure entry point is required, make its cleanup explicit in the local setup file:

```ts
import { cleanup } from '@testing-library/react-native/pure';

afterEach(async () => {
  await cleanup();
});
```

Run one test alone and the focused file as a group when diagnosing leaked state. A passing test that depends on another test's order is not isolated.

See the [RNTL quick start](https://oss.callstack.com/react-native-testing-library/docs/start/quick-start) and [cleanup API](https://oss.callstack.com/react-native-testing-library/docs/api/misc/other).
