# Sources

Checked on 2026-12-19. Source selection favors official Flutter and Dart documentation and API references. Current stable metadata checked for this module was Flutter 3.50.3 with bundled Dart 3.14.3. This is the example reference baseline only. A consuming project's SDK constraints and supported targets remain authoritative.

## Versions and project constraints

- [Flutter SDK archive](https://docs.flutter.dev/install/archive) - Stable channels, SDK release metadata, and the included Dart version.
- [Flutter framework changelog](https://github.com/flutter/flutter/blob/master/CHANGELOG.md) - Current stable hotfixes and bundled Dart SDK updates.
- [Flutter 3.50.0 release notes](https://docs.flutter.dev/release/release-notes/release-notes-3.50.0) - Framework and tool changes in the 3.50 stable release family.
- [Dart pubspec and SDK constraints](https://dart.dev/tools/pub/pubspec) - Dart and Flutter environment constraints.

## UI, architecture, and lifecycle

- [Flutter app architecture guide](https://docs.flutter.dev/app-architecture/guide) - Views, view models, repositories, services, and optional domain layers.
- [Flutter architecture recommendations](https://docs.flutter.dev/app-architecture/recommendations) - Adaptable recommendations for app structure, state, and testing.
- [Flutter widget UI overview](https://docs.flutter.dev/ui) - Widget families and the standalone Material and Cupertino UI packages.
- [Migrate to standalone Material and Cupertino packages](https://docs.flutter.dev/release/breaking-changes/material-ui-and-cupertino-ui) - Current imports and localization delegate migration.
- [`State` class](https://api.flutter.dev/flutter/widgets/State-class.html), [`State.build`](https://api.flutter.dev/flutter/widgets/State/build.html), and [`State.dispose`](https://api.flutter.dev/flutter/widgets/State/dispose.html) - Widget state lifecycle and resource ownership.
- [`Key` class](https://api.flutter.dev/flutter/foundation/Key-class.html) - Widget and element identity.
- [`BuildContext.mounted`](https://api.flutter.dev/flutter/widgets/BuildContext/mounted.html) - Context validity across asynchronous work.
- [Adaptive and responsive design](https://docs.flutter.dev/ui/adaptive-responsive) - Constraints, window sizes, input, and platform adaptation.
- [Navigation and routing](https://docs.flutter.dev/ui/navigation) - Navigator, Router, deep links, and browser history.
- [Form validation](https://docs.flutter.dev/cookbook/forms/validation) - Material form and field validation.
- [Internationalization](https://docs.flutter.dev/ui/internationalization) - Localization and generated application strings.

## Asynchronous work and platform integration

- [`Future` API](https://api.dart.dev/dart-async/Future-class.html) and [`StreamSubscription.cancel`](https://api.dart.dev/dart-async/StreamSubscription/cancel.html) - Asynchronous results and subscription cleanup.
- [Flutter concurrency and isolates](https://docs.flutter.dev/perf/isolates) - Isolate use and target-specific behavior.
- [Flutter networking](https://docs.flutter.dev/data-and-backend/networking) - Network access and platform configuration requirements.
- [Choose persistence for Flutter](https://docs.flutter.dev/data-and-backend/persistence/choose-a-database) - Storage choices and their limits.
- [Platform channels](https://docs.flutter.dev/platform-integration/platform-channels) - Native messaging, codecs, and host-platform boundaries.
- [Flutter security](https://docs.flutter.dev/security) and [Dart code obfuscation](https://docs.flutter.dev/deployment/obfuscate) - Flutter security posture and client-side secret limitations.

## Accessibility, performance, and testing

- [Flutter accessibility](https://docs.flutter.dev/ui/accessibility) - Screen reader, contrast, interaction, and release checklist guidance.
- [Accessible UI design and styling](https://docs.flutter.dev/ui/accessibility/ui-design-and-styling) - Text scaling, contrast, and target sizing.
- [Accessibility testing](https://docs.flutter.dev/ui/accessibility/accessibility-testing) - Flutter accessibility guidelines and platform inspection.
- [Adaptive input and accessibility](https://docs.flutter.dev/ui/adaptive-responsive/input) - Keyboard, focus, pointer, and custom input behavior.
- [`MediaQueryData.disableAnimations`](https://api.flutter.dev/flutter/widgets/MediaQueryData/disableAnimations.html) and [`MediaQueryData.textScaler`](https://api.flutter.dev/flutter/widgets/MediaQueryData/textScaler.html) - Motion and platform text scaling signals.
- [Flutter web accessibility](https://docs.flutter.dev/ui/accessibility/web-accessibility) - Semantics exposed to browser assistive technology.
- [Performance best practices](https://docs.flutter.dev/perf/best-practices) and [DevTools](https://docs.flutter.dev/tools/devtools) - Lazy lists, rebuilds, profiling, and debugging.
- [Flutter testing overview](https://docs.flutter.dev/testing/overview) - Unit, widget, integration, and CI testing levels.
- [Integration testing concepts](https://docs.flutter.dev/cookbook/testing/integration/introduction) - Device and application integration tests.
