# Tasks

## 1. Module content and sources

- [ ] 1.1 Add the ASVS module manifest, metadata, README, changelog, version, sources, numbered rules, and synthetic examples; verify file inventory, metadata parity, local links, and recursive character count.
- [ ] 1.2 Check ASVS stable-release status and chapter names against official OWASP sources; verify the source list and all version references state the selected release and check date.

## 2. CLI, GUI, and catalog integration

- [ ] 2.1 Add focused Jest coverage for canonical discovery, metadata and content validation, exact inventory, source/version pins, dispositions, relative links, search, show, and validate; verify the focused test passes.
- [ ] 2.2 Cover generic GUI static browsing, cancellation, link and unlink, and preservation of consumer state; add installed-package coverage and verify it exercises the packaged ASVS assets.
- [ ] 2.3 Update the maintained README and module catalog, regenerate `cli/MODULES.md` with the existing catalog command, and verify the generated catalog is current.
- [ ] 2.4 Record task-owned files and relationships in coordination and Beads through their supported workflows; verify unrelated pre-existing work remains unchanged.

## 3. Validation and completion

- [ ] 3.1 Run module and CLI integration checks, build, lint, strict OpenSpec validation, catalog check, and installed-package GUI verification; record exact results and unverified behavior.

## Workflow follow-up

- Close the Beads task and sync Beads after implementation and verification are complete.
- Sync the new capability and terminal-manager delta, then archive this change after all tracked tasks are complete.
