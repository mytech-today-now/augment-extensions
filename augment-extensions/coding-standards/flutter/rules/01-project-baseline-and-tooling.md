# Project Baseline and Tooling

Treat the consuming application's supported Flutter and Dart versions, platforms, dependencies, and repository instructions as the source of truth. The checked example baseline is Flutter 3.50.3 stable with Dart 3.14.3, reviewed on 2026-12-19. It is not a minimum SDK or a promise that every project can adopt APIs from that release. See the official [Flutter SDK archive](https://docs.flutter.dev/install/archive), [Flutter changelog](https://github.com/flutter/flutter/blob/master/CHANGELOG.md), and [Dart pubspec SDK constraints](https://dart.dev/tools/pub/pubspec).

Before changing code:

1. Read `pubspec.yaml`, the lockfile, `analysis_options.yaml`, generated-code configuration, and project documentation.
2. Record the Flutter channel and version, bundled Dart version, target platforms, native toolchains, and dependency support that the project actually tests.
3. Check local conventions for file layout, naming, generated files, formatting, tests, and CI. Do not replace an established architecture or lint set to match an example.
4. When changing an SDK constraint, check dependencies, language-version behavior, platform toolchains, and CI images together. Use the constraint syntax supported by the project's Dart and Flutter versions.

Use the repository's formatter and analyzer configuration. Typical checks are `dart format --output=none --set-exit-if-changed .`, `flutter analyze`, and `flutter test`; run the commands that the project supports and report which targets were not exercised. Resolve new analyzer errors rather than adding broad ignores. Adopt `flutter_lints` or additional rules only when the project chooses them.

Keep generated localization, model, route, and plugin files under their documented generator. Edit the source configuration, run the project's generator, review the result, and check generated files into version control only when the project convention requires it.

Augx provides guidance only. It does not install Flutter or Dart, resolve dependencies, configure IDE support, install native toolchains, or create CI services.
