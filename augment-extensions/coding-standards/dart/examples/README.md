# Dart examples

These examples use syntax available in Dart language version 3.0 and Dart SDK libraries only. They make no network requests and require no package installation. Run them with the Dart VM from the repository root. The isolate example targets native Dart runtimes; isolate support depends on the target platform.

```sh
dart run augment-extensions/coding-standards/dart/examples/catalog.dart
dart run augment-extensions/coding-standards/dart/examples/validated_config.dart
dart run augment-extensions/coding-standards/dart/examples/async_stream.dart
dart run augment-extensions/coding-standards/dart/examples/isolated_checksum.dart
dart format --output=none --set-exit-if-changed augment-extensions/coding-standards/dart/examples
dart analyze augment-extensions/coding-standards/dart/examples
```

The catalog example uses a value type and a record pattern. The configuration example validates JSON before constructing typed settings. The stream example exits early and lets `await for` cancel its subscription. The isolate example moves a deterministic checksum calculation to `Isolate.run()`.

These focused snippets are not full applications. Analysis uses the installed SDK and any analyzer options in the consuming project. A package test suite normally uses `dart test` with `package:test` declared by that package; no test dependency is needed to run these examples. Augx browses source files as static text and never runs them.
