# Design

## Context

See `proposal.md` for motivation. Module discovery reads manifests under the canonical module tree, and the terminal manager derives its coding-standards browse list from discovered manifests. `scripts/verify-gui-package.cjs` and the terminal-manager inventory specification contain explicit module lists. Existing Flutter documentation now uses the standalone `material_ui` and `cupertino_ui` packages for new projects.

## Goals / Non-Goals

**Goals:**

- Add a complete static module that existing CLI and GUI paths can inspect and manage.
- Keep framework-specific search metadata separate from the Dart language module.
- Verify source-level and installed-package behavior using existing test harnesses.

**Non-Goals:**

- Add a Flutter context scanner, module registry, GUI renderer, runtime dependency, or SDK installer.
- Prescribe a state management, router, network, persistence, or code-generation package.
- Change root package versions or publish a release.

## Decisions

1. **Use the manifest as the only registration point.** `coding-standards/flutter/module.json` and its synchronized `metadata.json` remain the source of identity, compatibility, tags, and assets. Existing module discovery and GUI code already handle valid coding-standards manifests. The alternative, adding a Flutter-specific registry or menu branch, would duplicate discovery and create another inventory to maintain.

2. **Give Flutter its own searchable metadata.** Use canonical ID `coding-standards/flutter`, module name `flutter-standards`, language `flutter`, and Flutter-specific tags. Do not add Flutter terms to the Dart manifest. Search tests will assert both directions so searches for Flutter do not return Dart and Dart-specific searches do not return Flutter.

3. **Treat SDK constraints as project-owned and examples as a dated reference baseline.** The Flutter stable release metadata checked on 2026-12-19 identifies Flutter 3.50.3 with Dart 3.14.3. Examples use stable APIs from that baseline, including the current standalone Material UI import, while the module declares no consuming-project minimum version. The alternative, hard-coding a support range, would imply framework and platform guarantees that the module cannot establish for each application.

4. **Accept exact official Flutter documentation hosts in project-agnostic validation.** The source file will cite official Flutter and Dart documentation. Add the exact `docs.flutter.dev` and `api.flutter.dev` hosts to the validator allow-list and add lookalike-host tests. Keeping the validator unchanged would report every authoritative Flutter source as a project-specific URL.

5. **Extend only explicit package and spec inventories.** Update the installed-package verifier, generated catalogs, and the existing terminal-manager capability delta. The alternative, changing general GUI code, is unsupported because discovery, asset browsing, and linking are already manifest-driven.

6. **Reuse the Dart integration-test shape with Flutter-specific assertions.** A focused Jest test will verify inventories, metadata, search isolation, list/show/validation, missing and unsafe assets, injected GUI browsing, and repeatable link/unlink behavior. The installed-package verifier will exercise packaged assets and GUI lifecycle. Existing Dart integration remains a regression check.

## Risks / Trade-offs

- **Documentation may change after the checked release.** Record source URLs and checked dates, keep the project's declared SDK and platform support authoritative, and avoid promising a fixed minimum.
- **Flutter and Dart SDK checks cannot run in this checkout.** Check SDK availability, run repository-level validation, and report formatting, analysis, compilation, and example execution as unverified if Flutter remains unavailable.
- **Adding official URL hosts slightly broadens accepted validation links.** Keep the allow-list exact and retain negative tests for lookalike and unknown hosts.

## Migration Plan

No consumer migration is required. The module is additive and is linked through the existing `augx link coding-standards/flutter` flow. Existing Dart links and metadata remain unchanged.
