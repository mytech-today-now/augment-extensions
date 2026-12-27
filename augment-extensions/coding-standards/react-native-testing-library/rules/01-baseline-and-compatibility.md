# Baseline and compatibility

RNTL APIs and peer requirements vary by major. Before applying a setup or example, inspect the consuming project's lockfile and verify its React Native, React, RNTL, Test Renderer, Node.js, runner, preset, and transform versions against current official documentation.

## Checked compatibility snapshot

The documentation snapshot dated 2026-12-26 identifies RNTL 14.1.1 as the current release checked for this module. Its package metadata declares React 19 or newer, React Native 0.78 or newer, `test-renderer` `^1.0.0`, and Node.js `^22.13.0 || >=24`. Jest `>=29.0.0` is an optional peer. Test Renderer releases are matched to React minor releases. Verify the current official compatibility table before changing any of these versions.

The RNTL project documents the React Native Jest preset (`react-native`) as its supported preset. Other runners or preset combinations may work but are not an RNTL support promise. Check the app's actual Babel transform, module format, React Native preset, and runner together rather than installing a runner solely because an example uses it.

## Keep major-version APIs separate

| Version line | Compatibility and API boundary |
|---|---|
| RNTL v13 | Use the project's compatible `react-test-renderer` line. The standard `render`, `renderHook`, and event APIs are synchronous by default. RNTL 13.3 also introduced opt-in async variants. Verify the precise v13 minor documentation. |
| RNTL v14 | React 19 and React Native 0.78 or newer are required by the checked migration guide. Install `test-renderer` matched to the React minor. `render`, `renderHook`, `fireEvent`, `act`, `rerender`, and `unmount` use async APIs. |

Do not combine snippets from different majors. In v14, await the async rendering and update operations even when a simple example appears to finish immediately. For an older project, use the matching versioned guide or plan a separately reviewed migration.

## Package identity and role

The maintained package is `@testing-library/react-native`. RNTL provides queries, user interactions, render helpers, and matchers for React Native component tests. It is not a general Jest module, an application architecture module, or a device automation tool. Use the existing React and Jest guidance for their broader topics and a device-level module for native app automation.

Before adding or upgrading RNTL:

- Record the installed React, React Native, RNTL, Test Renderer, Node.js, and Jest versions.
- Match the RNTL major to the documented React Native support line and async API shape.
- Match `test-renderer` to the React minor, then recheck the complete peer matrix.
- Keep the example snapshot separate from the application's declared support range.

For example, the checked snapshot is represented as follows. These values explain the rule and are not a suggested upgrade for an existing project.

```json
{
  "@testing-library/react-native": "14.1.1",
  "react": "19.3.1",
  "react-native": "0.89.1",
  "test-renderer": "1.3.4"
}
```

Linking this Augx module provides static rules only. It does not add or upgrade packages, modify Jest configuration, choose a package manager, or promise that the consuming app's dependency matrix is supported.

See [official sources](../sources.md#package-identity-and-compatibility) and the [version-aware examples](../examples/README.md#version-baseline).
