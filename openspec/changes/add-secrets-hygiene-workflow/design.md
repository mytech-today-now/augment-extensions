# Design

## Context

Workflow modules are discovered from `module.json`. The CLI validates declared files, searches manifest metadata, displays module files, and the GUI browses manifest-declared `guiAssets` and manages links through shared behavior. The npm package includes the module tree. See [proposal.md](proposal.md) for motivation and [the capability spec](specs/workflows/secrets-hygiene/spec.md) for behavior.

Existing security-review guidance covers change-level secret checks; incident response covers a general incident lifecycle; vulnerability management covers software and asset vulnerabilities. This module keeps a credential-specific lifecycle without replacing those workflows or the existing data-protection implementation guidance.

## Goals / Non-Goals

**Goals:**

- Make credential ownership, detection, response, rotation, removal, verification, and recurrence work navigable and adaptable to local policy.
- Keep records and examples safe by excluding secret values and using unmistakably synthetic placeholders.
- Verify source discovery and CLI behavior separately from installed-package assets and GUI behavior.

**Non-Goals:**

- Run scanners, query secret stores, contact providers, inspect unrelated user data, or determine whether a live environment contains a secret.
- Revoke, replace, rotate, remove, or validate credentials.
- Add GUI-specific registration, vendor integrations, policy thresholds, or new dependencies.

## Decisions

1. **Organize guidance by lifecycle decisions.** Provide an index, then separate rules for scope and ownership, detection and prevention, triage, containment and rotation, removal and storage, verification, and records. A template and one synthetic end-to-end example make the workflow adaptable without embedding a required tracker schema.

2. **Use the consuming organization's authority and systems.** Describe common detection layers and credential actions without prescribing a vendor, response deadline, storage product, or universal rollout order. Teams use their approved scope, incident process, access controls, records, and service owners.

3. **Treat a potentially live candidate as compromised until assessed.** Keep suspected and confirmed exposure distinct, preserve a safe evidence reference, and make authorized containment independent of Git history cleanup. Never include the candidate value in reports or examples.

4. **Reuse the generic module and GUI contract.** Declare every shipped file in `files` and each readable guide in `guiAssets`, excluding the manifest from browse choices. Add no GUI code unless focused coverage demonstrates a generic defect. Test source CLI and simulated GUI behavior separately from installed-package browsing.

5. **Keep the recursive count stable and catalogs accurate.** Add the module-scoped LF rule, compute the count with the repository's `calculateModuleCharacterCount` utility, update maintained catalogs, and regenerate the CLI catalog through its supported command.

6. **Track only this module's work.** Associate its capability, task, applicable rules, and output files in coordination while preserving the checkout's existing staged, unstaged, untracked, and ignored work.

## Risks / Trade-offs

- [A passing repository scan may be mistaken for proof that no credential exists] -> State the scanned scope and limits, include artifact and periodic checks where relevant, and bound every verification claim to evidence.
- [A written rotation sequence may be applied without local authority or dependency knowledge] -> Require authorized owners, local change controls, dependency planning, and evidence that the old credential is invalid.
- [A synthetic example may be copied and changed into a real secret record] -> Use only `EXAMPLE_ONLY_NOT_A_SECRET`, omit candidate values, and instruct readers to keep adapted examples synthetic.
- [History cleanup may be treated as containment] -> Require credential invalidation first and repository-specific authorization for history or copy recovery.

## Migration Plan

No migration is needed. The module is opt-in through `augx link workflows/secrets-hygiene`. Removing the module directory and its catalog, verification, coordination, and specification entries reverses the change without modifying a consuming project's links or credentials.
