# Proposal

## Why

`createAiPromptsArchive` currently accepts a symbolic link at the `ai-prompts` root. The ZIP reader resolves that root and rejects links below it, so a root link can redirect a lifecycle archive to files outside the project. Beads tracking: `bd-l83a` (P1, in progress).

## What Changes

- Define a lifecycle archive source boundary that keeps the resolved `ai-prompts` directory inside the resolved project root.
- Reject a symbolic-link or junction root before creating archive output, while preserving nested-link rejection and existing ZIP path and destination safeguards.
- Give a safe diagnostic that identifies the project-visible source path and tells the user to replace the link with an in-project directory before retrying.

## Capabilities

### New Capabilities

- `lifecycle-archive`: lifecycle archive creation is restricted to an in-project `ai-prompts` directory.

### Modified Capabilities

None.

## Impact

The change affects `cli/src/utils/lifecycle.ts` and its lifecycle/ZIP utility tests. It adds no dependencies or archive format changes. Existing in-project archives remain compatible.
