# Plugin Selection and Permissions

Use this rule when adding, upgrading, removing, or debugging a plugin that includes JavaScript and native code.

## Review the plugin before installation

1. Confirm the plugin provides a real requirement that the web platform cannot meet safely. Prefer the smallest maintained capability that fits.
2. Verify its current release, source repository, license, supported platforms, supported OS versions, and maintenance or security history. Do not infer quality from a name or download count.
3. Read `plugin.xml`, package metadata, platform source, install hooks, `edit-config` and `config-file` changes, transitive JavaScript packages, native package dependencies, and bundled scripts before adding it.
4. Check `plugin.xml` engine declarations and package `cordovaDependencies` against the project's Cordova CLI and each installed platform package. A plugin release can support Android but not iOS or a specific platform range.
5. Check platform-specific dependencies and tool requirements. Review native permissions, exported components, URL handling, cleartext settings, build script execution, network destinations, and data collection.
6. Record a version using the project's dependency policy, update the lockfile, and verify a clean install and prepare. Recheck the plugin's release notes before upgrades.

Capture the actual plugin and platform set with the installed CLI before and after a proposed change:

```sh
cordova plugin ls
cordova platform ls
```

Review the corresponding package lock and plugin manifest too. The short CLI listing is not a substitute for reading the plugin's native code and declarations.

Cordova plugins can execute install hooks and add native code or manifest changes. Treat installing a plugin as a code and supply-chain change, not a harmless JavaScript import. Do not allow an install hook or generated native file to modify unrelated project state without review.

## Request only necessary permissions

- Map each permission to a feature, platform, trigger, and user explanation. Remove permissions not required by the feature.
- Inspect the final generated Android manifest and iOS property list after `cordova prepare` or build. Plugin metadata alone does not prove the final permission set.
- Test first use, acceptance, denial, repeated denial, revocation in system settings, restricted-device modes, and unavailable hardware on every supported OS family.
- Follow current Android runtime permission guidance and each iOS privacy usage-description requirement. New OS releases can change the permission model and plugin implementation.
- Request permission in context, as late as the feature allows. Explain a denial and offer a useful alternative when possible. Do not repeatedly prompt without a user action or claim a permission was granted until the platform confirms it.
- Treat plugin permission APIs as version-specific. Read the plugin and platform documentation instead of copying an old manifest snippet.

## Verify behavior through each target

Use unit tests for application adapters and mocks for explicit error branches. Then test native plugin behavior on the relevant simulator or emulator and real device when hardware, permissions, app switching, OS version, or native UI is material. A browser-platform test is not a substitute for a native plugin integration check.

## References

See the [plugin development guide](../sources.md#apache-cordova), [plugin manifest reference](../sources.md#apache-cordova), [Cordova core plugin catalog](../sources.md#apache-cordova), and [Android runtime permission guidance](../sources.md#android). Sources checked 2026-12-04.
