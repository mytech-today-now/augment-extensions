# Design

## Context

See `proposal.md` for the motivation and `specs/lifecycle-archive/spec.md` for the creation limits and publication guarantees. The current ZIP writer is synchronous and materializes source buffers, compressed buffers, and a final concatenated ZIP. Lifecycle restore accepts at most 10,000 entries, 64 MiB per expanded file, 512 MiB total expanded data, a 128 MiB ZIP, and a 1,000:1 compression ratio.

## Goals / Non-Goals

**Goals:**

- Bound lifecycle creation memory to stream and compression high-water marks plus capped entry metadata.
- Keep new archives readable by the existing extractor and preserve CRC32 and SHA-256 validation.
- Keep a previous destination archive intact if source reads, ZIP writes, or publication fail.
- Refuse source and output sizes that the default lifecycle restore path cannot accept.

**Non-Goals:**

- Add ZIP64 support or change the archive format accepted by restore.
- Change extraction staging, overwrite, or rollback behavior.
- Raise restore limits or add a user-configurable limit override.

## Decisions

1. **Stream directory entries in deterministic path order.** Enumerate directories asynchronously, validate file count and stat sizes before opening file contents, then sort the capped metadata list by normalized archive path. Read each file with a 64 KiB high-water mark. The existing entries API will also write and compress one entry at a time; its caller-owned input buffers remain the caller's responsibility.

2. **Spool each compressed entry and the central directory.** The existing `unzipper` restore parser uses local-header sizes for its preflight checks. Compress one source file into a temporary sibling file while calculating CRC32 and expanded size, then write a local header with the known CRC and sizes and stream the compressed spool into the archive. Store central records in a second temporary sibling file so the writer does not retain compressed data or central-directory buffers in memory. Append that spool and the end record only after local records complete.

3. **Use the existing restore defaults as creation ceilings.** Reject more than 10,000 files, any file over 64 MiB, or more than 512 MiB expanded data during metadata preflight. While writing, stop if the ZIP exceeds 128 MiB or any file exceeds a 1,000:1 compression ratio. This keeps published archives compatible with default lifecycle restore.

4. **Stage and publish atomically.** Create unique same-directory archive and central-directory temporary files with exclusive creation. Hash each final archive chunk as it is successfully written. Close completed output, remove the central-directory spool, then rename the completed archive over the destination. On any error, close streams and remove staging files without changing the previous destination.

5. **Make archive creation asynchronous and keep lifecycle errors safe.** Directory enumeration and I/O require async APIs. Lifecycle backup callers will await archive creation. Translate the specific resource-limit failure into guidance that names the in-project `ai-prompts` path and safe next steps; keep unexpected filesystem details and stacks out of user diagnostics.

## Risks / Trade-offs

- **Data descriptors vary across ZIP readers** → Keep the existing `unzipper` extractor as the compatibility check and cover CRC, checksum, extraction, and restore round trips.
- **A source file changes after preflight** → Enforce per-file and total byte limits again while streaming; discard staged output on any violation.
- **Central-directory temporary storage adds disk I/O** → Cap entry count and clean the spool on success and every failure path.
- **The default restore ceilings reject larger existing prompt trees** → Report the visible source path and supported limits; preserve prior archives and source files so users can back up or reduce the tree and retry.

## Migration Plan

No migration is needed. New lifecycle archives use the same ZIP method and entry paths. Existing archives continue through the unchanged restore path. If creation fails, the destination archive is not replaced and temporary files are removed.
