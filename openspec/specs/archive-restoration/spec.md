# archive-restoration Specification

## Purpose

Define how Augx restores project archives while bounding input and expanded output, preserving existing project files, and retaining recovery sources.

## Requirements

### Requirement: Archive restore resource budgets

The CLI MUST bound archive input bytes, entry count, expanded bytes per file, and aggregate expanded bytes using documented defaults. Any explicit per-call override MUST remain within documented hard ceilings. Declared ZIP sizes and compression ratios MAY reject an archive early, but MUST NOT replace counting actual expanded bytes as they stream from the inflater.

#### Scenario: Archive is within the configured budgets

- **WHEN** an archive's actual entries and expanded output remain within the selected budgets
- **THEN** the CLI restores the files successfully
- **AND** it preserves the existing `force` behavior

#### Scenario: Archive crosses an actual expanded-byte budget

- **WHEN** a streamed output chunk would exceed the per-file or aggregate expanded-byte budget
- **THEN** extraction stops before forwarding that chunk to disk
- **AND** the destination retains its pre-restore content
- **AND** the input archive remains available
- **AND** the CLI reports `Archive exceeds safe restore limits; existing files were preserved.`
- **AND** the CLI offers selective manual recovery into a new directory

#### Scenario: Archive crosses an entry or compressed-input budget

- **WHEN** the streaming parser observes an entry or archive-input byte beyond its budget
- **THEN** extraction stops without committing staged files
- **AND** the destination and input archive remain unchanged

### Requirement: Staged archive restore

The CLI MUST validate archive paths, duplicate and file/directory conflicts, existing destination conflicts, and symlink ancestors before committing extracted files. It MUST stage expanded output outside the destination tree and MUST NOT leave a partially restored destination after a rejected archive or a recoverable commit failure.

#### Scenario: Archive contains an unsafe path or destination conflict

- **WHEN** preflight detects traversal, a duplicate or incompatible path, a disallowed overwrite, or a symlink ancestor
- **THEN** the archive is rejected before destination files are modified
- **AND** only staging files owned by that extraction are removed

#### Scenario: Destination write fails during commit

- **WHEN** a write or rename fails after commit begins
- **THEN** the CLI restores replaced files and removes newly installed files where rollback operations succeed
- **AND** it reports the failed phase and any rollback failure

### Requirement: Retain recovery inputs and receipts

Archive restore MUST NOT delete the source archive or modify lifecycle receipts as part of extraction, whether extraction succeeds or fails.

#### Scenario: Restore is rejected

- **WHEN** an archive fails resource, path, conflict, or I/O validation
- **THEN** the source archive and lifecycle receipts remain available for manual recovery
