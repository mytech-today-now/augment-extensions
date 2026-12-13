# Spec Delta

## ADDED Requirements

### Requirement: Scope OpenSpec cleanup to the scanned root
OpenSpec reconciliation MUST resolve source and archive paths within the supplied source root and MUST remove coordination metadata only after a complete scan confirms that neither source nor archive file exists in that root.

#### Scenario: Preserve an existing source under a non-default root
- **GIVEN** a manifest entry uses a project-relative OpenSpec path and its source file exists under an absolute non-default root
- **WHEN** migration scans that root and discovers a new spec
- **THEN** it preserves the existing entry, adds the new spec, and reports accurate reconciliation counts

#### Scenario: Resolve an archived counterpart under the supplied root
- **GIVEN** a manifest entry points to a missing change spec and its archived counterpart exists under the supplied root
- **WHEN** migration reconciles the complete tree
- **THEN** it updates the entry to the archived path and archived status instead of removing it

#### Scenario: Keep the manifest intact when an OpenSpec scan is incomplete
- **GIVEN** a source directory or file in the supplied OpenSpec tree cannot be read
- **WHEN** migration is requested
- **THEN** it reports the affected OpenSpec path and leaves the prior coordination manifest bytes unchanged
