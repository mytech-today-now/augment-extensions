# Spec Delta

## Purpose

Defines how automatic coordination sync maintains complete OpenSpec directory coverage with bounded watcher resources and reliable cleanup.

## ADDED Requirements

### Requirement: Bound OpenSpec fallback watcher setup
When recursive watching is unavailable, Augx MUST preflight the OpenSpec directory tree and either watch every directory when the count is at most 512 or refuse before opening any OpenSpec fallback watcher when the count exceeds 512. The refusal MUST identify the affected path, limit, and safe next steps.

#### Scenario: Tree is at or below the fallback limit
- **GIVEN** recursive watching is unavailable and the OpenSpec tree has at most 512 directories
- **WHEN** `augx sync watch` starts
- **THEN** Augx watches every OpenSpec directory and continues syncing Markdown changes

#### Scenario: Tree exceeds the fallback limit
- **GIVEN** recursive watching is unavailable and the OpenSpec tree has more than 512 directories
- **WHEN** `augx sync watch` starts
- **THEN** Augx refuses fallback setup before opening any OpenSpec directory watcher and reports the path, limit, and safe next steps

### Requirement: Close watchers after setup failure
If watcher setup fails, Augx MUST close every watcher opened by that setup before returning the error.

#### Scenario: A fallback watcher fails midway through setup
- **GIVEN** fallback setup has opened watchers for some OpenSpec directories
- **WHEN** opening a later directory watcher fails
- **THEN** Augx closes every watcher already opened and reports the affected path

### Requirement: Stop watching when the fallback limit is exceeded
If a watched OpenSpec tree grows beyond the fallback limit, Augx MUST stop the watch session and close all active watchers rather than continue with incomplete directory coverage.

#### Scenario: A new directory exceeds the fallback limit
- **GIVEN** a fallback watch session currently covers 512 OpenSpec directories
- **WHEN** a new directory causes the tree to exceed the limit
- **THEN** Augx closes all active watchers and reports that complete watching stopped with the affected path and safe next steps
