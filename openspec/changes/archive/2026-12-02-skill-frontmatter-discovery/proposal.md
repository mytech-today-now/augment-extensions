# Proposal

## Why

Skill discovery currently drops files when parsing fails, and the GUI suppresses parser warnings. A malformed or unreadable file can therefore look like a missing skill, while raw parser errors may expose absolute paths or YAML excerpts. The earlier CRLF delimiter fix addressed the original Windows failure, but the parser still needs a documented BOM policy and regression coverage for mixed endings and body preservation.

## What Changes

- Accept LF and CRLF frontmatter delimiters in any combination, accept one leading UTF-8 BOM as an encoding marker, and preserve body text.
- Report missing frontmatter, invalid YAML, and file read failures as distinct, safe diagnostics with relative paths and no content excerpts.
- Expose skipped-file counts and useful diagnostics in skill listing and the interactive GUI, including when every discovered file is rejected.
- Keep GUI category and selected-skill context available when returning from a validation or injection failure.
- Add parser, discovery, command, and GUI regression coverage without rewriting skill files or changing repository line-ending policy.

## Capabilities

### New Capabilities

None.

### Modified Capabilities

- `skill-dependency-resolution`: define portable frontmatter parsing, safe discovery diagnostics, and GUI recovery behavior.

## Impact

Affected code is in `cli/src/utils/skill-system.ts`, `cli/src/commands/skill.ts`, and `cli/src/commands/gui.ts`. Tests cover the parser and discovery in `tests/unit/utils/skill-system.test.ts`, CLI validation in `cli/src/commands/__tests__/skill.test.ts`, and interactive recovery in `cli/src/commands/__tests__/gui.test.ts`. The existing `js-yaml` dependency is sufficient.
