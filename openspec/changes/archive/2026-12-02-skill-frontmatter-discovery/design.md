# Design

## Context

See `proposal.md` for motivation. `parseSkillContent` already accepts LF and CRLF delimiter lines, but currently reports a single generic parse error. `discoverSkills` catches and warns with raw errors, while the GUI suppresses those warnings. Keep existing array-returning callers compatible and avoid touching skill content or checkout line-ending settings.

## Goals / Non-Goals

**Goals:**
- Define and implement frontmatter normalization and safe error categories.
- Give command and GUI callers structured skipped-file diagnostics.
- Preserve existing valid-skill discovery and provide a retry path with the prior category and skill selected.

**Non-Goals:**
- Rewrite or normalize checked-in skill files.
- Infer metadata for legacy Markdown stubs.
- Change metadata validation rules or add a YAML dependency.

## Decisions

1. **Keep the existing delimiter parser and accept one initial BOM.** Match LF and CRLF at each structural delimiter independently, including mixed combinations. Remove exactly one U+FEFF only when it is the first character, before delimiter matching. Do not normalize the body or any other characters. A second BOM or a BOM elsewhere remains content and is not specially interpreted. This keeps the change small and preserves the current `js-yaml` behavior; replacing the parser library would broaden compatibility changes without helping line-ending handling.

2. **Use categorized parser/read errors with safe messages.** Missing delimiters and YAML syntax failures receive distinct categories. File read failures use a separate category. Do not forward `js-yaml` messages or raw filesystem errors to terminal output because they may include excerpts or absolute paths. Discovery formats paths relative to `skills/`, converts separators to `/`, and removes terminal control characters.

3. **Add a structured discovery result without breaking existing callers.** A new discovery function returns valid skills plus one diagnostic per rejected file. The existing `discoverSkills()` remains array-returning and emits safe summary/details for callers that rely on warnings. The skill list and optional-argument validator use the structured result so valid entries remain available and rejected files can be inspected by relative path.

4. **Report partial and total discovery failures in the GUI.** The GUI displays the skipped count and safe categories. If files were rejected and no valid skills remain, it reports that no skills could be loaded because files were rejected, not that no skill files exist. Returning to browsing supplies the previous category and skill as prompt defaults when they remain available.

## Risks / Trade-offs

- **YAML parser errors can contain source excerpts.** Map parser failures to a fixed category message and test that output excludes secret fixture text.
- **Unusual filenames can contain terminal control characters.** Sanitize only the displayed relative path; leave the actual filesystem name unchanged.
- **The GUI is exercised through prompt mocks, not a physical terminal.** Test messages and recovery at 80 and 120 columns, and report manual TTY/accessibility inspection as unverified.
