# Design

## Canonical module

Use `augment-extensions/coding-standards/ansible/` with the canonical ID `coding-standards/ansible`, the manifest name `ansible-standards`, and display name `Ansible Coding Standards`. Keep Ansible automation distinct from YAML as a general serialization format and from Python, Terraform, cloud, and operating-system rules.

Do not declare a minimum Ansible Core, Python, collection, or target platform baseline. The consuming project owns those compatibility decisions. Distinguish `ansible-core` built-in content from separately installed community and vendor collections. Use FQCNs where they identify a module or plugin unambiguously.

## Assets and browsing

The module manifest declares every shipped file and includes `sources.md` in `guiAssets`. Existing module discovery and asset browsing expose the README, rules, sources, and examples as static text. No CLI or GUI production branch is needed unless focused tests reveal a generic defect.

## Rules and examples

Seven linked rules cover YAML and compatibility, artifact responsibilities, variables and control flow, idempotency and commands, targeting and recovery, secrets and provenance, and layered validation and maintenance. Official Ansible documentation references are recorded with the review date. Mutable `latest` and `devel` pages are not treated as compatibility promises.

Static examples use built-in modules, a reserved documentation IP, and a reserved `.invalid` endpoint. They include a small role interface and handler, failure handling, and a secret reference without real credentials. The examples guide permits syntax-only validation and prohibits execution against configured or real hosts.

## Verification

The source integration test exercises canonical discovery, metadata and inventory parity, exact character counts, CLI operations, search separation, invalid content, static asset browsing, cancellation, link and unlink behavior, and preservation of pinned project configuration. The installed-package verifier repeats the module identity, assets, search, validation, and GUI lifecycle checks in a fresh consumer. Report syntax-only or simulated evidence separately from actual Ansible runtime, manual terminal, host, or deployment evidence.
