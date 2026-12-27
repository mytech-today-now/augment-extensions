# React Native Testing Library Standards Sources

Sources were checked on **2026-12-26**. RNTL releases and compatibility details can change independently. These first-party references document the checked snapshot, not a promise that every React Native app, renderer, runner, transform, or platform combination is compatible.

## Package identity and compatibility

- [RNTL introduction](https://oss.callstack.com/react-native-testing-library/docs/start/intro): project scope, runtime simulation, and officially supported runner setup.
- [RNTL quick start](https://oss.callstack.com/react-native-testing-library/docs/start/quick-start): current package identity, peer renderer setup, Jest matchers, and optional ESLint plugin.
- [RNTL v14 migration](https://oss.callstack.com/react-native-testing-library/docs/start/migration-v14): React and React Native minimums, Node.js range, Test Renderer migration, and async API changes.
- [RNTL release history](https://github.com/callstack/react-native-testing-library/releases): release-specific behavior and migration notes.
- [RNTL package metadata](https://raw.githubusercontent.com/callstack/react-native-testing-library/main/package.json): package name and version, peer dependencies, Node.js engine, and the repository's checked example dependency snapshot.
- [RNTL source repository](https://github.com/callstack/react-native-testing-library): source, issues, releases, and maintained documentation.

## Rendering, queries, and interactions

- [Render API](https://oss.callstack.com/react-native-testing-library/docs/api/render): async v14 `render`, `wrapper`, and text validation behavior.
- [Screen API](https://oss.callstack.com/react-native-testing-library/docs/api/screen): shared queries, async rerender and unmount, and cleanup behavior.
- [Queries](https://oss.callstack.com/react-native-testing-library/docs/api/queries): available query methods and matching behavior.
- [How should I query?](https://oss.callstack.com/react-native-testing-library/docs/guides/how-to-query): query variants, role and label predicates, semantic priorities, and test ID trade-offs.
- [User Event API](https://oss.callstack.com/react-native-testing-library/docs/api/events/user-event): realistic interaction sequences and when to prefer user events.
- [Fire Event API](https://oss.callstack.com/react-native-testing-library/docs/api/events/fire-event): event-handler control for interactions not covered by user events.
- [Async utilities](https://oss.callstack.com/react-native-testing-library/docs/api/misc/async): `findBy*`, `waitFor`, and element-removal helpers.
- [Jest matchers](https://oss.callstack.com/react-native-testing-library/docs/api/jest-matchers): built-in matcher setup and what each matcher checks.
- [Other helpers](https://oss.callstack.com/react-native-testing-library/docs/api/misc/other): `act`, `cleanup`, and automatic cleanup conditions.
- [Common mistakes](https://oss.callstack.com/react-native-testing-library/docs/guides/common-mistakes): async queries, retries, side effects, and user events.

## React Native testing boundaries

- [React Native testing overview](https://reactnative.dev/docs/testing-overview): component-test categories, default Jest setup, user-oriented checks, and the fact that Node component tests do not exercise iOS or Android native code.
- [RNTL accessibility API](https://oss.callstack.com/react-native-testing-library/docs/api/misc/accessibility): the accessibility helpers exposed by the rendered test tree.
- [RNTL testing environment](https://oss.callstack.com/react-native-testing-library/docs/advanced/testing-env): how the library constructs its JavaScript testing environment.

Check the versioned official documentation again when changing a project's lockfile or applying an API example to a different RNTL major.
