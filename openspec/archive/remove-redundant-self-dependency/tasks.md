# Tasks

## 1. Remove and guard the self-dependency

- [x] 1.1 Add a focused Jest regression for the source manifest and npm lockfile, and add a packed-consumer assertion for the installed manifest; verify the focused test detects the current self-reference and passes after removal.
- [x] 1.2 Remove `@mytechtoday/augment-extensions` with npm and verify `npm ls @mytechtoday/augment-extensions --depth=1` has no redundant dependency and the lockfile has no installed self-package entry.

## 2. Validate the distributable CLI

- [x] 2.1 Run `npm run build` and `npm pack --dry-run --json --ignore-scripts`; confirm the existing `main` and `bin` targets are included.
- [x] 2.2 Pack and install the package into a new empty consumer; verify `npm ls` shows only one Augx package and `--help`, `list --json`, and `search typescript` work. Run the broad GUI package verifier and record unrelated existing failures.

## Verification note

The clean packed consumer and CLI checks passed. `npm run verify:gui-package` passed the package self-dependency assertion, then stopped at the existing Node.js module character-count check: calculated 38,775 characters, declared 38,144.
