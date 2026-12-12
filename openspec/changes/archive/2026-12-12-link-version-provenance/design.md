# Design

## Context

`linkModule` resolves a module from the local installation. Mirror generation also reads that local module tree. The current `--version` path can assign a caller-provided version to the linked record without selecting different content. The repository already depends on `semver` and uses `semver.valid` for explicit version inputs.

## Goals / Non-Goals

**Goals:**

- Validate a link version against the actual local module source before persisting linked configuration or mirror ownership.
- Preserve normal links and reuse the existing mirror transaction for accepted requests.

**Non-Goals:**

- Fetching module versions from a registry or adding a version-source selector.
- Changing `pin`, `use`, or `update` behavior.

## Decisions

- Normalize the optional requested version and the local module version with `semver.valid`. Reject malformed values and valid versions that do not match the local source. Store the normalized local source version.
- When mirroring, resolve the module before any write and require its version to agree with the module metadata used for linking. A mismatch means the local source is inconsistent, so fail closed.
- Keep the existing transactional mirror and config persistence path. Version validation runs before it, so a rejected request cannot reach config writes, mirror materialization, or mirror ownership persistence.
- Update CLI help to explain that `--version` identifies the locally bundled source and does not retrieve another version.

Alternatives considered: allowing any valid version preserves the provenance defect; adding registry resolution introduces unsupported behavior and a new source of content; removing the option would also reject an exact local-version assertion. The exact local-source contract is the smallest supported behavior.

## Risks / Trade-offs

- Existing tooling that passed a different version to label the current local rules will now fail. The diagnostic will state the local version and safe next steps without echoing malformed user input.
- Existing links remain governed by their prior config unless the user explicitly relinks or updates them; this change prevents new false provenance claims.
