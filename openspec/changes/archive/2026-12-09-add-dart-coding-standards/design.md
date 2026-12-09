# Design

## Context

Module manifests under `augment-extensions/` drive CLI discovery, search, display, and GUI category browsing. The GUI exposes contained README, rules, and examples as static text. The npm package already ships the full module tree. The maintained terminal-manager spec enumerates coding-standard IDs, while `cli/MODULES.md` is generated and `modules.md` is curated.

## Goals / Non-Goals

**Goals:**

- Provide language-specific rules and dependency-free examples for Dart 3.0 and later.
- Keep manifests, inventories, counts, catalogs, specs, and packaged assets verifiable.
- Exercise the existing search, browse, and link lifecycle with isolated fixtures.

**Non-Goals:**

- Add Flutter UI standards, an SDK installer, a GUI registry, or runtime dependencies.
- Change the repository's root version or publish a package.
- Claim that local static checks prove behavior on an installed Dart SDK.

## Decisions

- Use the canonical ID `coding-standards/dart`, internal manifest name `dart-standards`, and module version `1.0.0`, following current language-module conventions.
- Set Dart 3.0.0 as the examples' and guidance's minimum baseline. Dart 3 requires sound null safety, and records and patterns are available from language version 3.0. The consuming project's constraints remain authoritative; do not use syntax introduced after 3.0 in shipped examples.
- Declare every shipped module file in `module.json`. Keep shared identity, version, description, language, tags, and compatibility values aligned with `metadata.json`; calculate the recursive count with the built module-system utility after all content changes.
- Keep examples offline and standard-library-only. Document `dart format`, `dart analyze`, and direct example commands for a compatible SDK. Record SDK-based checks as not run when `dart` is unavailable.
- Extend the existing project-agnostic scanner to inspect `.dart` files and recognize the official `dart.dev` and `pub.dev` documentation hosts. Do not add GUI-specific production code because the current manager derives coding standards from discovered manifests.
- Add module integration coverage alongside the existing language-module tests, update the installed-consumer verifier, regenerate `cli/MODULES.md` with the current catalog utility, and update the curated module catalog and OpenSpec indexes.

## Risks / Trade-offs

- [Dart SDK unavailable in the implementation environment] -> Keep examples deterministic and dependency-free, and report format, analysis, and runtime checks as not run.
- [Release guidance can become stale] -> Separate the stable Dart 3.0 baseline from the dated latest-release snapshot and list official references with the verification date.
