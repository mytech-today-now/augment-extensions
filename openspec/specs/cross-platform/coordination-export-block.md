---
id: cross-platform/coordination-export-block
status: active
relatedTasks: [bd-xplat1, bd-xplat1-1, bd-xplat1-2]
relatedRules: [coordination-system.md, module-development.md, no-em-dash.md]
priority: high
labels: [augx, cli, cross-platform, coordination, schema, configuration, non-breaking]
---

# Spec: Coordination Manifest `export` and `mirrors` Blocks

## Purpose

Define two new optional top-level keys in `.augment/coordination.json` that let the `cross-platform` feature read project defaults and persist materialization state across runs.

## Schema

### `export` (object, optional)

```json
{
  "export": {
    "targets": ["claude-code", "cursor"],
    "ignore": ["**/examples/**"],
    "mirror": false
  }
}
```

| Key | Type | Default | Description |
|---|---|---|---|
| `targets` | `string[]` | `[]` | Default target list for `augx export` when `--target` is omitted. Each element is one of `claude-code`, `cursor`, `windsurf`, `copilot`. |
| `ignore` | `string[]` | `["**/examples/**"]` | Nonempty glob patterns excluded from aggregation, relative to each module root. Forward-slash paths. |
| `mirror` | `boolean` | `false` | When `true`, `augx link` runs the mirror hook for all `targets` without requiring `--mirror`. |

Validation:
- `targets` MUST be an array of unique names from the closed enumeration above.
- Consumers MUST validate the entire `targets` array when using it and reject the value if it is malformed, contains a duplicate, or contains an unsupported name; they MUST NOT silently filter entries.
- Export validation failures MUST identify `export.targets` and occur before output destinations are written.
- `ignore` MUST be an optional array of nonempty strings. Consumers MUST reject malformed shapes and empty entries before source resolution or output changes; accepted patterns are passed unchanged to the existing matcher.
- `mirror` MUST be a boolean.

Absence of the entire `export` block preserves current behavior exactly.

### `mirrors` (object, optional)

```json
{
  "mirrors": {
    "<module-id>": [
      {
        "tool": "cursor",
        "sourcePath": "augment-extensions/modules/typescript-standards/rules/naming.md",
        "targetPath": ".cursor/rules/augx-typescript-standards.mdc",
        "mode": "symlink"
      }
    ]
  }
}
```

| Key | Type | Description |
|---|---|---|
| `<module-id>` | `string` | Module ID as resolved by `augx link`. |
| `tool` | `enum` | One of `claude-code`, `cursor`, `windsurf`, `copilot`. |
| `sourcePath` | `string` | Forward-slash path relative to project root, pointing into `augment-extensions/modules/`. |
| `targetPath` | `string` | Forward-slash path relative to project root, inside one of the per-tool conventional locations. |
| `mode` | `enum` | `"symlink"` or `"copy"`. Recorded by the mirror hook based on what actually succeeded. |

The `mirrors` block is written and maintained by the CLI; it should not be hand-edited. `augx unlink` removes a module's entire entry when every target is removed or already absent.

## Reader Behavior

- Loaders that do not recognize `export` or `mirrors` MUST ignore them silently. The coordination manifest schema is forward-compatible by convention.
- The CLI MUST treat missing keys as `undefined`, never raise on absence.
- Writers MUST preserve unknown top-level keys when round-tripping the file.

## Writer Behavior

- Keys are serialized in alphabetical order at each object level.
- File ends with a trailing newline.
- Two-space indentation, LF line endings.

## Migration

Existing `.augment/coordination.json` files require no migration. The new keys appear lazily the first time `augx export` or `augx link --mirror` runs.

## Interaction with `augx unlink`

When `augx unlink <module>` is invoked, the CLI:

1. Preflights every target recorded in `mirrors[<module>]` and any Claude include stub before mutation.
2. Fails without changing linked-module config, targets, or ownership if a target has hand edits.
3. Removes managed targets and updates ownership only after cleanup succeeds; commits `.augment/extensions.json` last.
4. Rolls back earlier target and ownership changes on filesystem or persistence failure when possible, and reports any incomplete recovery with exact paths.
5. Treats collection unlink as one operation across all linked members.

When every target is removed or already absent, the CLI removes `mirrors[<module>]`. If no module entries remain, it removes the `mirrors` key. A hand-edited target prevents unlink, so its linked-module record and ownership entry remain together until the target is restored or removed.

## Interaction with `augx export`

When `augx export` is invoked without `--target`:

1. CLI reads `export.targets`.
2. If empty or missing, exits with usage error.
3. Otherwise runs the export for each listed target, applying `export.ignore`.

`export.mirror` is only consulted by `augx link`; `augx export` ignores it.

## Example: Full `.augment/coordination.json` Excerpt

```json
{
  "specs": { ... },
  "tasks": { ... },
  "export": {
    "targets": ["claude-code", "cursor"],
    "ignore": ["**/examples/**", "**/CHANGELOG.md"],
    "mirror": true
  },
  "mirrors": {
    "typescript-standards": [
      {
        "tool": "claude-code",
        "sourcePath": "augment-extensions/modules/typescript-standards/rules/naming.md",
        "targetPath": ".claude/rules/typescript-standards/naming.md",
        "mode": "symlink"
      },
      {
        "tool": "cursor",
        "sourcePath": "augment-extensions/modules/typescript-standards/rules/naming.md",
        "targetPath": ".cursor/rules/augx-typescript-standards.mdc",
        "mode": "copy"
      }
    ]
  }
}
```
