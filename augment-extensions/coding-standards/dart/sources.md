# Official Sources

Checked on 2026-12-09. These primary references ground the module's version-sensitive language, SDK, package, and tooling guidance. The official Dart changelog listed Dart 3.14 as released on 2026-11-11. The module's chosen minimum is Dart 3.0.0; it is a compatibility policy, not a claim that 3.0 is the latest release.

## Language and compatibility

- [Dart changelog](https://dart.dev/changelog): release history and Dart 3.14 release date.
- [Language versioning](https://dart.dev/language/versioning): how a package's lower SDK constraint selects its default language version.
- [Dart language overview](https://dart.dev/language): type inference, objects, and language concepts.
- [Sound null safety](https://dart.dev/null-safety): non-nullable-by-default typing and Dart 3 enforcement.
- [Records](https://dart.dev/language/records): immutable typed record values and the language 3.0 requirement.
- [Patterns](https://dart.dev/language/patterns): pattern matching and the language 3.0 requirement.
- [Effective Dart](https://dart.dev/effective-dart): official style, usage, documentation, and API design guidance.

## Asynchrony and package practices

- [Asynchronous programming](https://dart.dev/language/async): Future, Stream, async/await, and cleanup examples.
- [Concurrency in Dart](https://dart.dev/language/concurrency): event loop and isolate model.
- [Isolates](https://dart.dev/language/isolates): isolate use and `Isolate.run()` behavior.
- [`Future.timeout`](https://api.dart.dev/dart-async/Future/timeout.html): timeout futures stop waiting but do not stop the source future.
- [`StreamSubscription.cancel`](https://api.dart.dev/dart-async/StreamSubscription/cancel.html): cancellation and asynchronous cleanup completion.
- [The pubspec file](https://dart.dev/tools/pub/pubspec): package metadata, dependencies, SDK constraints, and advisory fields.
- [Package dependencies](https://dart.dev/tools/pub/dependencies): dependency classes, overrides, and downloaded package integrity.
- [Package versioning](https://dart.dev/tools/pub/versioning): constraints, lockfiles, and package content hashes.
- [Security advisories](https://dart.dev/tools/pub/security-advisories): how pub surfaces dependency advisories.
- [Publishing packages](https://dart.dev/tools/pub/publishing): package contents and publish dry runs.
- [Verified publishers](https://dart.dev/tools/pub/verified-publishers): what a pub.dev verified publisher badge establishes.

## Quality tools

- [dart format](https://dart.dev/tools/dart-format): formatting paths and formatter check mode.
- [dart analyze](https://dart.dev/tools/dart-analyze): command-line static analysis.
- [dart run](https://dart.dev/tools/dart-run): running Dart source files and package programs from the command line.
- [Dart testing](https://dart.dev/tools/testing): testing types and package:test.
- [dart test](https://dart.dev/tools/dart-test): running tests in a Dart package.
