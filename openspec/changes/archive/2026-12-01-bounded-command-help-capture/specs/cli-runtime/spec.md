# Spec Delta

## ADDED Requirements

### Requirement: Command help capture has a combined byte limit
Augx MUST retain no more than a configurable combined number of stdout and stderr bytes for each command-help probe. The default limit MUST be 262144 bytes. A probe that exceeds its limit MUST fail instead of returning a successful-looking prefix.

#### Scenario: Help output stays within the limit
- **WHEN** a command-help probe exits after writing no more than its configured combined byte limit
- **THEN** Augx returns the complete stdout, stderr, exit status, and signal metadata

#### Scenario: Help output exceeds the limit
- **WHEN** a command-help probe writes more than its configured combined stdout and stderr byte limit
- **THEN** Augx fails the probe, stops retaining output, and terminates the direct child with bounded escalation
- **AND** Augx reports that the output limit was exceeded

### Requirement: Incomplete command help does not replace generated help
Augx MUST preserve an existing generated command-help file when a command-help probe exceeds its output limit or times out. It MUST report the failed capture without presenting partial help as complete documentation.

#### Scenario: Output overflow during help generation
- **WHEN** initialization encounters a command-help probe that exceeds its output limit
- **THEN** Augx reports "Command help exceeded the output limit; existing help was retained."
- **AND** Augx leaves the existing command-help file unchanged

#### Scenario: Timeout during help generation
- **WHEN** initialization encounters a command-help probe that reaches its timeout
- **THEN** Augx reports a bounded timeout message stating that existing help was retained
- **AND** Augx leaves the existing command-help file unchanged
