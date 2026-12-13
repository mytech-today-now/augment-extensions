# Spec Delta

## ADDED Requirements

### Requirement: Export replaces a destination only after complete output is staged
Augx MUST keep a destination's existing bytes unchanged when staging or replacing generated output fails, and MUST remove any temporary output it created for the failed write.

#### Scenario: Temporary output write fails
- **WHEN** writing staged export content fails before replacement
- **THEN** the destination retains its prior bytes and the staged temporary file is removed

#### Scenario: Destination replacement fails
- **WHEN** replacing an export destination with fully staged content fails
- **THEN** the destination retains its prior bytes and the staged temporary file is removed

#### Scenario: Successful output uses LF bytes
- **WHEN** export content contains CRLF or CR line endings and the destination is replaced successfully
- **THEN** the destination contains the same generated content with LF line endings only

## MODIFIED Requirements

### Requirement: Export reports exact progress after a write failure
If a destination write fails after commit begins, Augx MUST stop later writes and report completed output paths, the failed path as unchanged from before this export, and unprocessed paths with safe recovery steps. Diagnostics MUST identify paths without exposing raw exception stacks.

#### Scenario: Second target write fails
- **WHEN** the second destination write fails during a multi-target export
- **THEN** the command reports the completed first path, the unchanged second path, and all unprocessed paths, then explains how to fix the path or permissions and rerun safely

#### Scenario: First target write fails
- **WHEN** the first destination write fails before any output is completed
- **THEN** the command identifies the failed path, reports that no earlier output completed and that the failed path is unchanged, and provides recovery steps
