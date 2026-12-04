# Platform Compatibility and Builds

Use this rule when adding a platform, selecting supported operating systems, changing the native toolchain, or evaluating browser-platform results.

## Start with the installed platform matrix

- Record the Cordova CLI and each platform package version separately. `cordova platform ls` reports installed platforms; inspect `package.json`, the lockfile, and the platform package's current guide to confirm the resolved version.
- Check official Cordova support tables and release notes for the minimum and maximum OS versions, WebView assumptions, SDK levels, Node engine, JDK, Gradle, Android Gradle Plugin, Kotlin, Xcode, CocoaPods, and deployment targets that apply to the installed package.
- Run `cordova requirements <platform>` where supported. This checks local prerequisites, not compatibility of every plugin, device, or CI image.
- Compare the project's own minimum OS and store target requirements with the selected Cordova platform. An SDK target used to compile an app does not by itself define the minimum OS the app supports.
- Pin platform packages according to the repository's reproducibility policy. Verify the package manager resolves the same versions in a clean CI install.

## Treat Android, iOS, and browser as different targets

Android uses a platform-specific WebView and Android SDK build chain. Check the versioned Cordova Android requirements, API support, permission model, cleartext policy, AndroidX or native library requirements, and behavior on the oldest supported device. Android builds can run on Windows, macOS, or Linux when the required SDK and toolchain are installed, but path and shell forwarding can differ.

iOS builds require Apple's tools on macOS. Confirm the Xcode, iOS SDK and deployment target requirements for the installed `cordova-ios` package. Review the generated Xcode project, entitlements, privacy usage descriptions, signing team, and plugin native code. Simulator coverage is useful, but sensors, permission behavior, backgrounding, notifications, and other hardware-dependent flows may still need real devices.

The browser platform can provide fast feedback on web UI and platform-independent logic without the native SDKs. It does not make the browser plugin-equivalent to Android or iOS and does not prove native plugin APIs, OS permissions, native navigation, signing, WebView lifecycle, hardware, or store behavior. Consult the plugin's supported platform list before treating a browser run as applicable.

Do not copy Android configuration to iOS or vice versa. Plugins can expose different capabilities, permission prompts, callback behavior, storage behavior, and failure modes on each platform.

## Build from the project contract

Use the project's documented scripts and select the intended platform explicitly where ambiguity exists. Before a release build, record the effective CLI and platform package versions, Node version, OS image, toolchain versions, and build mode. Pass platform-specific flags only through the installed CLI's documented separator and shell syntax. Verify Windows PowerShell quoting independently when platform arguments are forwarded.

For example, a review may use these read and build commands after confirming the project's selected platform version and local prerequisites:

```sh
cordova requirements android
cordova prepare android
cordova build android
```

The command sequence is not a platform compatibility test. A successful build only proves that this build environment produced an artifact for the selected configuration.

When CI or a developer build fails, inspect `cordova requirements`, package manager output, platform release notes, plugin compatibility metadata, native build logs, and generated manifests before changing tool versions. Avoid broad upgrades that hide the incompatible dependency.

## Validate platform support claims

The module's dated documentation snapshot is a navigation aid, not a default. For example, on 2026-12-04 the Cordova Android guide listed 15.0.x with API 24 through 36 and JDK 17, while the iOS guide covered the 8.x line. Re-read the current tables for the exact project package before relying on any such value.

## References

See the [platform support and Android guides](../sources.md#apache-cordova), [iOS guide](../sources.md#apache-cordova), [CLI workflow](../sources.md#apache-cordova), and [Android permission guide](../sources.md#android), checked 2026-12-04.
