# Project baseline and style

## Let the repository define supported versions

Read `pubspec.yaml`, SDK manager files, CI workflows, platform declarations, deployment configuration, and dependency constraints before using a language feature. A library's lower SDK constraint selects its default Dart language version. Applications should commit the resolved lockfile; reusable packages generally declare supported ranges and avoid locking consumers to one resolution.

This module uses Dart 3.0 as its teaching baseline. Do not infer that a consuming project supports Dart 3 from the module version. Change a project's minimum only when its maintainers have reviewed the source, dependencies, deployment targets, and compatibility impact.

## Follow the existing package structure

Keep code under the package's current `lib/`, `bin/`, `test/`, or other established layout. Use `package:` imports for public package libraries and do not import another package's `src/` implementation. Keep executable entry points small, and avoid network access or other effects during library loading.

Use the package's declared name and supported SDK range in `pubspec.yaml`. Do not introduce a pub workspace, generated directory, or extra package layer for a small, coherent library.

For example, a package that intentionally supports Dart 3.x can express its language baseline in the package metadata:

```yaml
environment:
  sdk: '>=3.0.0 <4.0.0'
```

## Format and name code consistently

Run `dart format` and follow the repository's checked-in analyzer and formatter configuration. Do not rely on editor defaults or reformat unrelated code. Effective Dart uses `lowercase_with_underscores` for package, directory, source-file, and import-prefix names; `UpperCamelCase` for types; and `lowerCamelCase` for other identifiers. Use leading underscores for library-private declarations only.

Prefer clear names over type prefixes. Keep import sections ordered by SDK, package, and relative imports. Use curly braces for flow-control bodies, and write doc comments for public API behavior and constraints.

## Configure analysis with project-owned lints

Run `dart analyze` using the analyzer options the project already owns. Add lints only when the package can support and maintain the configuration dependency. Treat analyzer changes as reviewed code changes: first examine findings, then make focused fixes rather than suppressing warnings broadly.

```sh
dart format --output=none --set-exit-if-changed .
dart analyze
```

## Review checklist

- Is the minimum SDK consistent with the syntax, APIs, dependencies, and deployment targets?
- Does the code follow the repository's layout, imports, formatter, and analyzer policy?
- Are package loading and command entry points free of surprising side effects?
- Are SDK and dependency changes visible in CI and release notes?
