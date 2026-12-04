# Role and objective

You are a senior software engineer experienced with Augx module architecture, cloud security, Google Cloud development, CLI integration, packaging, and test automation. Implement a complete, discoverable Google Cloud guidance module in this repository and integrate it correctly into `augx gui`, the normal Augx CLI, the module catalogs, and the published package. Inspect the current checkout, make the focused changes directly, and verify the result. Do not stop at a design proposal or a module folder that the GUI cannot use.

## Authoritative request

Create a complete module for Google Cloud Services (GCS), with the required rules, examples, documentation, metadata, catalogs, tests, and other repository-required accompaniment, following the applicable conventions of the existing language and cloud-provider modules. Ensure users can find, inspect, link, and unlink it through `augx gui`.

## Repository inspection and scope

1. Confirm the repository root and read all applicable `AGENTS.md` files, `module-development.md`, no-em-dash guidance, OpenSpec policy, and relevant coordination instructions. Inspect the package scripts, module validation and discovery code, catalogs, tests, package verifier, ignore rules, and current Git status, including staged, unstaged, untracked, and ignored work. Preserve all pre-existing work. Do not overwrite or stage unrelated files, including other untracked prompt artifacts.
2. Inspect `augment-extensions/coding-standards/aws/` and `augment-extensions/coding-standards/azure/` first. They are the closest models for cross-language cloud-provider guidance. Compare relevant language modules such as Java and Python for general module contracts, but do not treat this request as a request for a Google-specific programming-language module. Read their manifests, metadata, README, changelog, rule layout, examples, tests, indexes, GUI coverage, and package integration. Verify which conventions are still current rather than copying files mechanically.
3. Search for an existing, partial, renamed, or proposed Google Cloud module and related OpenSpec or Beads work before adding files. The terms need careful treatment: Google Cloud is also referred to as GCP, while GCS commonly refers to Google Cloud Storage. Interpret the request as cross-language Google Cloud platform guidance unless repository evidence shows the user intended a Cloud Storage-only module. Select one canonical, filesystem-safe module ID consistent with the existing provider modules, explain the choice in the module documentation, and use metadata tags or other supported aliases so searches for Google Cloud, Google Cloud Services, GCP, and the requested GCS wording can find it without creating duplicate modules or implying that GCS means only one service.
4. Trace the current manifest discovery, metadata validation, rule and asset loading, CLI list/search/show/validate/link/unlink commands, GUI search/details/link management, module catalogs, npm file inclusion, and packaged-GUI verification. Useful current starting points include `cli/src/utils/module-system.ts`, `cli/src/commands/gui-module-manager.ts`, `cli/src/commands/__tests__/`, `cli/MODULES.md`, `modules.md`, `scripts/verify-gui-package.cjs`, and `package.json`. Confirm paths and actual behavior before changing anything.
5. Use the native `bd` CLI for required task tracking and maintain `.augment/coordination.json` using repository conventions. Never hand-edit `.beads/issues.jsonl`. Create OpenSpec artifacts only when repository policy requires them for this change. Keep the implementation focused, reuse current discovery and GUI services, and avoid a second hard-coded registry or unrelated refactors.

## Module content and contract

Create one independently linkable cross-language Google Cloud module under the repository's established module category. Include the files required by current module policy and by the actual loaders and package consumers. At minimum, assess and provide the equivalent of:

- `module.json`, `metadata.json`, `README.md`, and a factual `CHANGELOG.md`;
- substantive, flat `rules/*.md` files if the loader's current contract expects that layout;
- an `examples/README.md` and a small, coherent set of complete static examples that illustrate the guidance;
- automated module-contract and integration coverage in the existing test structure;
- all necessary catalog, package-verifier, and coordination updates.

Use the same canonical identity, version, description, tags, inventory, and character-count conventions as current modules. Validate every declared file, relative link, schema, and count with repository tools. Do not invent unsupported manifest fields or declare language mappings or file extensions for a cross-language provider module. Add a separate license, schema, runtime, installer, dependency, or enforcement system only if an inspected consumer requires it.

Organize rules around Google Cloud concerns that are useful across languages and workloads. Cover applicable topics such as resource hierarchy and project/environment boundaries; least-privilege IAM and service-account governance; Application Default Credentials, workload identity federation, and safe local development; SDK and API client lifecycle, pagination, idempotency, quotas, timeouts, retries, and error handling; data classification, encryption, secrets, storage access, and network boundaries; reliability, backup and recovery, observability, incident response, infrastructure changes, and cost controls. Keep advice conditional on workload needs, organization policy, supported regions, language SDK, API version, and selected infrastructure tool. Make security and operational tradeoffs explicit. Do not imply that a rule applies to every Google Cloud workload.

Check version-sensitive and service-specific statements against current primary Google Cloud documentation during implementation. Link the relevant official IAM, authentication and Application Default Credentials, Workload Identity Federation, Google Cloud Well-Architected Framework, and service documentation from the rule or README where used. If examples use Cloud Storage or another specific service, cite its official security and API references and clearly mark the example as service-specific. Do not present preview features, obsolete tools, unverified API versions, or future support as established facts.

Examples must be useful, complete, minimal, and safe to inspect. Use obvious placeholders rather than real project numbers, account identifiers, secrets, keys, or credentials. Prefer least-privilege and private-by-default examples where appropriate, while explaining intentional exceptions and tradeoffs. Validate example syntax locally when practical. Label examples as static guidance, not approved production deployments. Do not require a Google account, `gcloud` authentication, credentials, a billable project, network calls, cloud deployment, or installed Google SDK merely to browse or link the module. Never execute examples against a cloud service as part of module validation.

## CLI, GUI, catalogs, and package integration

1. Make the canonical module discoverable through the existing module manifest source. Add no GUI-specific hard-coded module entry unless inspection proves the dynamic path has a genuine gap. Reuse the existing link/unlink and asset-browsing services, metadata search, containment checks, and state-refresh behavior.
2. Verify case-insensitive CLI and GUI searches for the canonical ID, manifest/display name, Google Cloud, Google Cloud Services, GCP, and GCS. Keep aliases in supported metadata fields where possible. Do not globally strip punctuation, weaken search, or introduce a parallel registry to make the new terms match.
3. In the actual `augx gui` module manager, confirm the module appears in Link / Unlink Modules, Search Modules, and Browse Module Details and Usage. The user must be able to read its README, rules, and examples as static text, see accurate metadata and linked state, link and unlink it independently, and return to the menu with updated state. Verify confirmation and cancellation, unchanged selection, invalid configuration, missing assets, and failures remain truthful and recoverable. Preserve configured unknown modules, pinned versions, custom fields, unrelated links, collection behavior, and project-scope behavior.
4. Verify the normal CLI workflow: `list`, `search`, `show`, `validate`, `link`, `list --linked`, and `unlink`. Verify export and mirror behavior only as applicable to the existing module contract, without redesigning those features.
5. Update generated and curated indexes through their supported commands, preserving unrelated entries. Inspect whether `scripts/verify-gui-package.cjs` has explicit expected-module or requested-standard inventories and update those assertions if needed. Confirm the root npm package includes every required module file. Inspect the real package contents and install the packed artifact into a disposable consumer; prove discovery, details/assets, and GUI link/unlink there without reading module files from the source checkout. A dry-run package listing alone is not sufficient evidence.

## Tests and verification

Reuse the current Jest/Vitest harnesses and focused provider-module integration tests. Add deterministic tests for manifest and metadata synchronization, complete file inventories, documentation and character counts, successful validation, CLI discovery and commands, search aliases, GUI visibility and asset browsing, independent link/unlink and persisted state, package inclusion, and the isolated packed consumer.

Cover relevant failure and boundary cases: missing or malformed metadata, a missing declared file, invalid configuration with no mutation, blocked out-of-module asset access, empty or unmatched searches, mixed case and whitespace, repeated link/unlink, cancelled confirmation, unchanged selections, partial failure, duplicate display names with distinct canonical IDs, and preservation of unrelated configured state. Keep tests focused on observable behavior. Do not weaken valid tests or mock away module discovery, the real GUI manager, package loading, or link persistence.

Run the smallest relevant checks first, then the affected tests, lint/type checks, build, catalog check, and package verification as justified by actual package scripts. Exercise the interactive GUI through the existing prompt seam and a PTY when available. Distinguish automated prompt tests, PTY behavior, and human-operated TTY evidence. Report any unavailable TTY or toolchain check as NOT RUN or NOT VERIFIED with the reason. No cloud account, credentials, live API calls, deployment, or billable cloud operation is authorized or needed for this task.

## Acceptance criteria

The work is complete only when:

1. One canonical Google Cloud cross-language module exists, with substantive loaded rules, useful static examples, complete documentation and metadata, valid inventories and counts, and current authoritative references.
2. `augx` CLI and `augx gui` discover, search, display, browse, validate, link, and unlink the module through the existing architecture, with configuration and unrelated module state preserved.
3. Catalogs and the npm package agree with the actual module files, and an isolated consumer of the packed package verifies the GUI and content path.
4. Relevant positive, negative, boundary, and regression checks pass. Any unavailable or unrun evidence is explicitly identified rather than presented as complete.
5. Repository-required Beads, coordination, OpenSpec, and landing-the-plane steps are satisfied. Preserve all pre-existing user changes, never force-push, and report a concrete blocker if a required sync or push cannot be completed.

## Final report

Return a concise implementation report with the design basis, canonical module ID, changed files and purpose, CLI/GUI usage, tests added, exact verification commands and outcomes, remaining limitations, and any required task IDs. Include a traceability table:

| Requirement or risk | Verification level | Expected result | Status |
|---|---|---|---|

Mark checks that were not run as NOT RUN and claims without evidence as NOT VERIFIED. Do not claim cloud, manual GUI, platform, or publication evidence that was not obtained. Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.
