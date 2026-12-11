# Proposal

## Why

Several Augx commands update `.augment/coordination.json` from an in-memory snapshot. Concurrent Beads, OpenSpec, mirror, skill-registration, or file-tracking work can overwrite independent changes, and an interrupted direct write can make the shared manifest unreadable.

## What Changes

- Serialize coordination manifest updates across Augx processes and reread the latest manifest before applying each update.
- Persist the updated JSON through a same-directory temporary file and atomic replacement so write failures preserve the previous manifest.
- Route all CLI coordination writers through one shared persistence primitive while retaining unrelated and unknown manifest keys.
- Add isolated cross-process race and persistence-failure regression coverage for the shared store and its writer integrations.

## Capabilities

### New Capabilities
- `coordination-manifest-persistence`: Shared, serialized, atomic persistence for coordination manifest updates.

### Modified Capabilities

## Impact

Affected CLI utilities include Beads and OpenSpec synchronization, mirror persistence, skill registration, and file tracking. No dependencies or user-facing command syntax changes are expected.
