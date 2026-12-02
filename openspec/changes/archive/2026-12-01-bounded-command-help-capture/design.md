# Design

## Context

See `proposal.md` for the motivation and `specs/cli-runtime/spec.md` for observable behavior. `captureCommand` is the shared shell-free process helper, while command-help extraction currently catches probe failures and can turn them into empty help nodes.

## Goals / Non-Goals

**Goals:**

- Enforce the combined byte budget before retaining each stdout or stderr chunk.
- Make overflow and timeout distinguishable from ordinary help-discovery failures.
- Stop retaining output after a failure, drain the pipes, and give the direct child a bounded termination escalation.
- Keep generated help untouched until every fatal capture condition has been ruled out.

**Non-Goals:**

- Managing process groups or terminating descendants of wrapper processes.
- Changing MCP process output budgets or adding a process supervisor.
- Changing command tokenization, cross-spawn wrapper handling, or shell policy.

## Decisions

- Use `maxOutputBytes` as a per-call capture option with a default of 262144 bytes. Count stdout and stderr together from raw chunk bytes before storing a chunk. This keeps accounting correct for multibyte UTF-8 split across chunks and allows an exact-limit capture to succeed.
- On overflow or timeout, reject once, stop storing output, resume the streams to drain and discard remaining bytes, send `SIGTERM`, then make one `SIGKILL` attempt after a short fixed grace period if the direct child has not closed. Clear the timeout as soon as capture fails and clear escalation timers when the child closes.
- Represent capture failures with a typed error containing only a failure stage and executable identity. Do not attach the underlying spawn error or environment. Overflow and timeout propagate through recursive help discovery and prevent file generation; ordinary missing or unsupported help continues to follow existing discovery behavior.
- Generate the complete Markdown in memory and write only after extraction succeeds. The existing file therefore remains untouched on overflow or timeout.

## Risks / Trade-offs

- [A command wrapper may launch descendants that outlive its direct child] → Termination targets the process Augx spawned only. Keep shell-free argv and document the process-tree limitation; do not add platform-specific process-group infrastructure here.
- [A previously accepted help command may emit more than 256 KiB] → The option is configurable for callers, and the failed capture is explicit while existing generated help remains available.
- [Streams may continue producing data while termination is in progress] → Remove capture listeners and resume both streams in discard mode immediately after failure.

## Migration Plan

No data migration is needed. Re-run `augx init` after upgrading to replace generated help only when all required probes complete without overflow or timeout. If a regression is found, revert the focused capture and extraction changes; generated project help remains preserved on rejected captures.
