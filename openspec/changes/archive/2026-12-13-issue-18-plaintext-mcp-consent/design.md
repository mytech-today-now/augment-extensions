# Design

## Context

See `proposal.md` for the motivation. `mcpAddCommand` validates `--env` before calling the config writer, prints its plaintext warning before saving, and requires `--allow-plaintext-env` for literal values. The shared legacy warning is used for listing and stdio execution. The writer already uses atomic replacement and POSIX mode `0600`.

## Goals / Non-Goals

**Goals:**

- Make the consent meaning clear in CLI help and before a literal value is persisted.
- Give users the safe full-reference form and explain that its value comes from the parent process environment.
- Keep add and runtime warnings independent of configured values.
- Verify no-TTY behavior, warning ordering, legacy runtime compatibility, redaction, and secure file mode.

**Non-Goals:**

- Remove compatibility for literal values or change the configuration schema.
- Add an interactive prompt or infer consent from TTY state, environment, or existing config.
- Change the existing atomic-write or permission model.

## Decisions

1. **Keep the flag as the sole consent signal.** Literal values remain rejected before the writer unless `--allow-plaintext-env` is present. In noninteractive use, that explicit flag is the consent; the CLI does not prompt or infer consent from the execution environment. This keeps automation deterministic while making plaintext storage deliberate.
2. **Use fixed, value-free warnings.** Add help, add warnings, and legacy list/runtime warnings will state that shared config may be committed and recommend full `${NAME}` references backed by variables in the parent process. Messages will not interpolate configured environment names or values.
3. **Preserve compatibility and storage protections.** Existing literals continue to be passed to stdio children with warnings, and the established atomic writer continues to enforce POSIX `0600` permissions.

## Risks / Trade-offs

- An explicitly opted-in literal can still be committed. The warning and reference guidance reduce accidental use but cannot prevent an intentional commit.
- Windows ACL behavior remains inherited from the project directory; the `0600` assertion applies on POSIX systems.

## Migration Plan

No config migration is performed. Existing literal values remain usable. Users can replace a value with a full `${NAME}` reference and provide that variable in the parent process environment.
