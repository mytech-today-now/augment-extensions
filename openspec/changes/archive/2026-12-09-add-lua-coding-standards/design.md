# Design

## Context

Module manifests already drive source discovery, GUI search and static browsing, and package verification compares source modules with installed assets. Automatic context maps source suffixes to language metadata. Project-agnostic validation scans a maintained allowlist of text extensions and official documentation hosts; Lua files and Lua documentation hosts are not yet in that allowlist. The change extends these contracts without adding a Lua-specific GUI path.

Official Lua version history checked on 2026-12-09 identifies Lua 5.5.1, released 2026-08-03, and Lua 5.4.9, released 2026-08-25, as the current releases in those versions. It states that releases within a version are binary compatible while different versions can differ in API and ABI. Official LuaJIT documentation describes LuaJIT 2.1 as Lua 5.1 API and ABI compatible with partial Lua 5.2 features. Luau documents its own feature differences from standard Lua.

## Goals / Non-Goals

**Goals:**

- Provide project-agnostic guidance for standard Lua 5.4 and 5.5, using examples compatible with the Lua 5.4 baseline.
- Clearly describe relevant Lua 5.1 through 5.5 compatibility changes, and keep LuaJIT and Luau claims separate from the standard Lua baseline.
- Verify module discovery, metadata and file inventories, static GUI browsing, link lifecycle, `.lua` context selection, and package contents.

**Non-Goals:**

- Adding Lua runtime installation, execution, or package-management behavior to Augx.
- Adding a Lua-specific GUI branch, language registry, or external module dependencies.
- Claiming that LuaJIT or Luau are compatible with the standard Lua 5.4 and 5.5 example baseline.

## Decisions

1. **Use standard Lua 5.4 and 5.5 as the documented baseline.** Official manuals and the version history establish current release facts and feature changes. Examples use syntax available in Lua 5.4 and 5.5. Older 5.1 through 5.3 differences are labeled where they affect source or library compatibility. This avoids presenting a single historical subset as universally compatible.

2. **Document LuaJIT as a separate compatibility target and Luau as a distinct dialect.** LuaJIT's official compatibility contract is centered on Lua 5.1 API and ABI compatibility and optional or extended features. Luau's official compatibility table lists deliberate differences. The module will not mix either dialect into standard Lua examples.

3. **Use existing module discovery and GUI behavior.** A complete `module.json` with canonical path `coding-standards/lua` is sufficient for the existing scanner and manager. Tests will prove search, static browsing, linking, unlinking, and preservation of unrelated configuration before any shared GUI changes are considered.

4. **Treat module files as static content.** Examples will be dependency-free and local. GUI and package checks will inspect or display files without executing them. Lua validation commands will be documented for consumers but will only be reported as run when an interpreter is already available.

5. **Extend the established extension map and its tests.** Map `.lua` to the module's actual language metadata tags, then verify direct relevance and post-compaction restoration using the real discovered module. Do not alter unrelated suffixes.

6. **Keep package and count validation exact.** Declare every module file in both inventories, verify that the npm tarball contains the same static assets as the source tree, and calculate the self-inclusive recursive count with the built CLI utility. Apply a module-scoped LF rule so the count is stable on Windows.

7. **Include Lua in project-agnostic source validation.** Add `.lua` to the existing text-source extension allowlist and exact Lua, LuaJIT, and Luau documentation hosts to the URL allowlist. Test absolute paths, official references, and lookalike hosts so the extension is scanned without trusting domain suffix lookalikes.

## Risks / Trade-offs

- **[Risk]** Runtime behavior cannot be inferred from static module or CLI tests. **Mitigation:** Keep the examples small and dependency-free, document exact commands, and report Lua interpreter execution as not run if no interpreter is installed.
- **[Risk]** A rule may accidentally rely on a newer standard Lua feature. **Mitigation:** Label version-specific APIs and keep all runnable examples within the declared Lua 5.4 and 5.5 common subset.
- **[Risk]** LuaJIT's optional build flags and extensions vary by consumer. **Mitigation:** Describe only documented compatibility behavior and require consumer-specific runtime testing for LuaJIT targets.
