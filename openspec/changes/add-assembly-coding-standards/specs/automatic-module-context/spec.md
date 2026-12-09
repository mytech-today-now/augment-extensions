# Automatic Module Context

## ADDED Requirements

### Requirement: Assembly source suffixes select generic Assembly relevance

Source-context detection SHALL map `.asm`, `.s`, and `.S` to the generic Assembly relevance term without inferring a processor architecture, assembler dialect, object format, operating system, or ABI from the suffix.

#### Scenario: Common Assembly suffixes select only generic Assembly context

- **GIVEN** a prompt refers to a source file ending in `.asm`, `.s`, or `.S`
- **WHEN** project-scoped module context is selected
- **THEN** the Assembly module can match through its generic Assembly metadata
- **AND** the suffix alone does not select NASM, x86-64, ELF64, Linux, or System V ABI-specific rules

#### Scenario: Unknown Assembly-like suffix remains unclassified

- **GIVEN** a prompt refers to a file ending in an unrecognized suffix such as `.s86`
- **WHEN** project-scoped module context is selected
- **THEN** the suffix does not imply Assembly, an architecture, or an assembler dialect
