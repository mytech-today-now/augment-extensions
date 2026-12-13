# Proposal

## Why

A process crash bypasses the lock release in `finally`, leaving a coordination lock that blocks later manifest updates. Recovery must distinguish a confirmed dead owner from a live or ambiguous one so it can restore updates without allowing concurrent writers into the critical section.

## What Changes

- Recover a coordination lock only when its owner record is valid and process liveness confirms that the recorded owner is absent.
- Serialize competing recovery attempts with an atomic, owner-token-specific recovery marker; preserve exclusive lock acquisition, bounded waiting, and atomic manifest replacement.
- Fail closed with the lock path and safe manual recovery steps when the owner record, process state, or filesystem recovery support is ambiguous.
- Add child-process crash, recovery race, live-owner, token-mismatch, malformed-owner, and persistence regression coverage.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `coordination-manifest-persistence`: Specify safe recovery for confirmed dead lock owners and actionable fail-closed behavior for ambiguous ownership.

## Impact

- `cli/src/utils/coordination-manifest.ts`, its Beads sync diagnostic wrapper, and focused persistence, race, and sync tests.
- No public CLI/API change or new dependency. Existing lock records without the fields required for validated recovery remain untouched and receive actionable recovery guidance.

## Related Beads

- `bd-gyyv` — A crashed writer leaves a coordination lock that blocks updates (P2, in progress).
