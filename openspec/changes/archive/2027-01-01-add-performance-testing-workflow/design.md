# Design

## Context

Module discovery recursively reads `module.json` files under `augment-extensions/`. The GUI filters discovered metadata, displays declared `guiAssets`, and delegates link and unlink operations to the generic module manager. The package already includes the full module tree. The module character-count helper includes every file in its directory, including `module.json` and the README count, so the module needs stable LF line endings.

## Goals / Non-Goals

**Goals:**

- Keep the performance workflow as readable, optional, static module guidance.
- Make its manifest, assets, catalogs, GUI behavior, and packaged availability verifiable with existing tools.
- Keep project-owned thresholds and authorizations explicit in both guidance and examples.

**Non-Goals:**

- Execute or orchestrate performance workloads.
- Add GUI-specific discovery logic, dependencies, project SLOs, test tools, or CI configuration.
- Treat an example measurement as a recommendation or acceptance target.

## Decisions

1. **Use the standard manifest as the sole discovery declaration.** The manifest will declare the workflow identity, tags, all files, and readable Markdown assets. Existing module discovery and GUI filtering already support this shape. A special registry or GUI branch would duplicate the generic path and create additional maintenance.

2. **Organize the guidance around the test lifecycle.** An index and focused rules will cover question and authorization, reproducible scenarios, criteria and dispositions, safe execution, baseline comparison, and reporting. A synthetic decision record will show separate load and stress objectives plus an inconclusive soak result. This makes outcomes concrete without prescribing consuming-project thresholds.

3. **Verify the manifest at source and in a packed consumer.** Source tests will validate the module inventory, links, content boundaries, search, GUI asset browsing, and reversible GUI and CLI linking. The existing package verifier will check the installed module and its assets, metadata, search, validation, and generic GUI lifecycle so source discovery is not mistaken for package evidence.

4. **Register the module with maintained catalogs and stable line endings.** Update the root README inventory and curated `modules.md`, regenerate `cli/MODULES.md` with the catalog command, extend the package verifier's canonical module list, and add a module-scoped LF rule. The same repository helper will calculate the recursive self-inclusive character count after the README is final.

## Risks / Trade-offs

- [Synthetic thresholds could be mistaken for recommendations] → Mark the complete example and every invented measurement as synthetic and state that real criteria require project approval.
- [Noisy or shifted environments could appear comparable] → Require the record to identify material conditions and use an inconclusive disposition when evidence cannot support comparison.
- [A passing stress objective could be confused with normal-load acceptance] → Record normal-load and stress outcomes separately and state that capacity discovery does not establish the load-test criteria.
- [Source checks could overstate consumer behavior] → Run the installed-package verifier and report its result separately from source tests.

## Migration Plan

No migration is required. Linking the module is opt-in. Rollback removes the module and its catalog, test, verifier, coordination, and specification references; no consumer configuration or generated runtime state is changed.
