# Design

## Context

Claude export and Claude mirror both target `CLAUDE.md`. Export already has a managed-block writer for user-authored files, and mirror operations already snapshot targets and roll back file changes with mirror ownership metadata. The shared file must retain these boundaries while adding integrity protection for the include list. See `proposal.md` and `specs/cross-platform/claude-file-ownership/spec.md` for motivation and behavior.

## Goals / Non-Goals

**Goals:**

- Keep aggregate content and module include stubs in distinct regions, using the existing aggregate managed-block format.
- Use one parser and mutation helper from export, mirror, and unlink so all paths validate both regions before writing.
- Preserve valid UTF-8 bytes outside the region being changed, and atomically replace `CLAUDE.md` once per operation.
- Migrate canonical legacy include lines. Migrate an old aggregate only when it matches current inputs; otherwise provide an explicit safe refusal and recovery guidance.
- Keep aggregate-only `--force` behavior scoped to the aggregate region; never force through malformed include ownership.

**Non-Goals:**

- Changing the project-root aggregate path or `.claude/rules/<module>/` mirror paths.
- Changing other adapters, their managed-block format, or the mirror transaction journal.
- Rewriting arbitrary invalid UTF-8 or trying to infer ownership from hand-written text.

## Decisions

### One shared Claude file model

Add a Claude-specific file helper that parses and validates the existing aggregate managed block plus a separate include-stub block. The include block stores canonical, sorted stub lines and a SHA-256 digest over those lines. Export calls the helper to assess the aggregate and return a combined file; mirror and unlink call it to update only the include list. All three paths reject duplicate, malformed, or digest-mismatched markers before mutation.

The adapter marks Claude aggregate output as a managed block. The export command uses the coordinated helper only for the adapter's default root `CLAUDE.md`; a custom `--output` remains an ordinary managed-block export because it does not share the mirror destination.

**Alternative considered:** Treat the full file as one export target and teach mirror to append after it. That leaves exported output vulnerable to mirror edits and cannot validate which producer owns a changed line.

### Preserve exact bytes and keep the existing transaction boundary

Decode the file as valid UTF-8 and retain all text outside the changed region, including its existing line endings. A malformed encoding or ambiguous ownership produces a path-specific refusal. Export uses the existing atomic file writer. Mirror uses the same writer for the single combined `CLAUDE.md` replacement while its current snapshot and journal logic continues to roll back module targets and metadata if a later transaction step fails.

**Alternative considered:** Normalize the whole file to LF on each mirror operation. That changes unrelated user bytes and violates the ownership boundary.

### Handle legacy content conservatively

Exact legacy include lines outside a managed include block are recognized and folded into the new block when their module paths are unique. An unmarked historical aggregate can be moved into the managed region only when it is bounded by the known export banner and footer and its body is equivalent to the current aggregate. If it has source drift or content edits, normal export refuses without writing; `--force` can replace only that identified aggregate span after the include block validates. Mirror refuses to change a file that still has an unmarked legacy aggregate and tells the user to run the migration export first. Unknown or incomplete legacy markers always refuse with backup and manual recovery steps.

**Alternative considered:** Treat every unmarked file as owned and replace it. That can delete user-authored instructions or legacy include lines.

### Keep timestamp no-op behavior

When aggregate content and source hash are unchanged, retain its existing `generated-at` value before assessing the block. This keeps repeat exports byte-identical despite the normal timestamp factory advancing between runs.

## Risks / Trade-offs

- [Legacy aggregate content cannot be proven from an old source hash alone] → Migrate automatically only when its current body matches; otherwise refuse and give a backup-first `--force` or manual recovery path.
- [An include block edit prevents unlink] → Preserve the complete file and mirror state, name the conflicting path, and explain that the owner must restore or manually reconcile the block before retrying.
- [Invalid UTF-8 prevents automatic preservation] → Refuse before writes and require the user to convert or restore the file themselves.

## Migration Plan

1. New projects and existing user-authored `CLAUDE.md` files gain managed regions while existing bytes remain outside them.
2. Canonical old include lines are migrated the first time a successful coordinated operation runs.
3. A verifiable old aggregate is migrated on export. For unverified or edited legacy content, the command leaves the file untouched and describes the backup-first recovery path; mirror asks the user to run that export migration first.
4. If a mirror transaction fails after replacing `CLAUDE.md`, the existing transaction rollback restores its exact prior snapshot.
