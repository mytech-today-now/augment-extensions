# Platform Validation Matrix Template

Copy this template into the consuming project's review record and replace each placeholder with checked project evidence. Empty or pending cells mean the behavior is not verified.

| Target | Cordova CLI and Node | Platform package | Native toolchain | Supported OS and WebView range | Plugins and permissions checked | Test evidence and revision |
|---|---|---|---|---|---|---|
| Android | `<version and source>` | `cordova-android@<resolved version>` | `<JDK, SDK, Gradle, AGP, Kotlin>` | `<minimum and supported API levels>` | `<plugins, manifest permissions, runtime flows>` | `<unit, emulator, device, build>` |
| iOS | `<version and source>` | `cordova-ios@<resolved version>` | `<macOS, Xcode, SDK, CocoaPods if used>` | `<minimum iOS and supported devices>` | `<plugins, usage descriptions, entitlements>` | `<unit, simulator, device, build>` |
| Browser, if targeted | `<version and source>` | `cordova-browser@<resolved version>` | `<browser and host OS>` | `<browser versions>` | `<browser-compatible plugins only>` | `<web behavior, excluded native behavior>` |

## Release evidence

- Source revision and lockfile digest: `<value>`
- Release command and build mode: `<command>`
- Artifact digest and signing method: `<value>`
- Device installation or store checks: `<result or not run>`
- Known unsupported behavior: `<explicit list>`
