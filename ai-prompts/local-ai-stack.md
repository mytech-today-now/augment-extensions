```prompt
# Role and Objective

You are a senior software engineer and technical writer specializing in reusable AI-agent guidance, local inference tooling, Node.js and TypeScript CLI repositories, and safe developer workflows. Inspect the current Augment Extensions repository, then implement and verify a complete `workflows/local-ai-stack` module and its integration with the existing `augx gui` experience. Work directly in the repository. Treat the module as static, project-agnostic guidance unless repository evidence demonstrates a specific integration defect that requires code changes.

Analyze the task systematically and keep decisions tied to repository evidence and current authoritative documentation. Do not reveal private chain-of-thought. Report concise conclusions, evidence, and verification results.

# Original Request

Create a new Augment Extensions workflow module at `augment-extensions/workflows/local-ai-stack/`:

> End-to-end workflow for running and maintaining local models (Ollama, Continue.dev, ComfyUI, etc.) alongside Augment Extensions modules.

The module must have the files and supporting material expected of a complete workflow module, follow current repository conventions, and work correctly through `augx gui`.

# Repository Context and Scope

This repository distributes reusable guidance modules through the `augx` CLI. Workflow module discovery and GUI browsing are manifest-driven in the current implementation. Existing workflow modules such as `workflows/release-pipeline`, `workflows/agent-engineering`, and `workflows/security-review` are examples to inspect, not templates to copy blindly. Recheck these paths and the current CLI behavior before relying on this description.

The requested outcome is a coherent, usable local AI stack workflow that helps a developer select, set up, configure, run, connect, maintain, troubleshoot, and safely remove local model tools while using Augment Extensions modules. Include meaningful guidance for Ollama, Continue.dev, and ComfyUI. Explain their distinct roles and workflows instead of treating them as interchangeable model servers. Include other tools only when current authoritative sources and a clear user need support them.

Keep the task focused on the module, its catalogs or documentation indexes that the repository requires, and any narrowly necessary shared CLI or GUI fix proven by investigation. Do not build a model manager, installer, service, application, hosted backend, or new GUI feature. Do not install tools, download models, start or stop local services, modify user machine configuration, contact live AI providers, or require credentials. Examples and guidance may describe safe user-operated steps, but the implementation must not execute them.

# 1. Inspect the Repository Before Editing

1. Read the current `AGENTS.md`, relevant package and contributor instructions, OpenSpec or Beads guidance that applies, and the existing worktree state. Check staged, unstaged, untracked, and ignored changes that could overlap the task. Preserve unrelated user work and do not overwrite it.
2. Inspect `module.json`, README, rules, examples, templates, source references, and catalog practices in several current workflow modules. Identify required metadata, naming, character-count, license, file-list, GUI-asset, documentation, and validation conventions from source rather than assumptions.
3. Trace current module discovery, search, validation, linking, unlinking, GUI asset browsing, and package inclusion. Review `cli/src/utils/module-system.ts`, the interactive GUI commands and helpers, relevant module integration tests, generated and maintained module catalogs, and `scripts/verify-gui-package.cjs` where applicable.
4. Check whether `local-ai-stack` or overlapping guidance already exists. If it does, preserve useful work and complete only verified gaps. Do not create a duplicate module or parallel GUI path.
5. For version-sensitive tool setup or configuration, consult current primary documentation for Ollama, Continue.dev, and ComfyUI. Use official project documentation where available. Record useful source links in the module using repository conventions. If current sources cannot be checked, avoid unsupported version-specific claims and say what remains uncertain.
6. Before implementation, summarize the discovered module pattern, intended file set, GUI integration path, relevant existing tests, and any material assumptions. Continue without asking questions when the repository provides enough evidence.

# 2. Implement the Module

Create a complete and maintainable workflow module under `augment-extensions/workflows/local-ai-stack/`. At minimum, provide a valid `module.json`, a useful `README.md`, focused numbered rule files, and practical examples or templates where they improve the workflow. Add a sources or troubleshooting file if consistent with peer modules and useful for keeping changeable product details verifiable. Avoid unnecessary artifacts and dependencies.

Organize the guidance as an end-to-end workflow. Cover the following where relevant, with clear decision points and safe recovery paths:

1. **Choose a local setup:** identify the intended workload, such as coding assistance, text generation, embeddings, or image workflows; check hardware, storage, operating system, model requirements, licensing, and compatibility from current sources. Do not invent universal performance figures or claim that one setup fits every device.
2. **Set up and verify tools:** explain how to obtain and verify supported local tools, models, and versions. Keep installation commands platform-aware and source-backed. Distinguish a tool installation from a downloaded model and from a running service.
3. **Configure and use the stack:** show how Ollama, Continue.dev, and ComfyUI fit into their respective flows. Explain applicable model selection, provider configuration, model availability, endpoints, ports, and configuration-file locations only when confirmed by current documentation. Label optional integrations and prerequisites. Explain how Augment Extensions modules complement these tools and how a user can discover, link, inspect, and update modules using current `augx` commands.
4. **Maintain and recover:** cover checking versions, updating tools and models, preserving user configuration, managing storage, tracking model provenance and license, revalidating integrations after changes, diagnosing common failures, backing up relevant configuration where appropriate, and safely rolling back or removing a component.
5. **Protect privacy and the host:** state what remains local only when the specific data path supports that claim. Identify any remote calls, telemetry, hosted fallback, or provider behavior from authoritative sources. Explain endpoint exposure, local network access, credentials, permissions, untrusted model output, model and workflow provenance, and safe handling of private project data. Prefer loopback-only configurations where the tool supports them and explain how users can verify exposure. Do not promise that local execution is automatically private or secure.

Examples must be clearly identified as synthetic and safe to adapt. Use placeholders for host-specific paths, secrets, ports, and model names when they vary. Never include real credentials, personal filesystem paths, private endpoints, or fabricated success logs. Do not provide commands that disable host protections or expose a local inference service publicly without a clear, sourced, user-controlled reason and risk explanation. Avoid configuration claims that depend on a specific tool version unless the version is stated and supported by a source.

Write project-agnostic content. Do not hard-code a consuming repository, a developer's machine, unverified endpoint URLs, assumed hardware, or vendor guarantees. Keep terms, commands, and links accurate. Mark optional, experimental, platform-specific, or version-specific steps plainly. Use concise language and show how to confirm each important step succeeded without claiming it was run.

# 3. Integrate with Augx and Its GUI

1. Make the module discoverable through the existing manifest-driven module system. Populate `module.json` accurately, including the canonical module name and workflow type, description, tags, installation guidance, complete relative `files` inventory, and `guiAssets` list following current peer conventions. Keep every path inside the module. Do not list the manifest as a browsable GUI asset if current conventions exclude it.
2. Ensure the README's contents, installation, usage, boundaries, sources, and character-count information match the actual files and current repository rules. Update generated catalogs through their canonical generator and update maintained indexes such as `cli/MODULES.md` or root `modules.md` only as current repository conventions require.
3. Verify `augx list`, `augx search`, `augx show`, `augx validate`, and the interactive `augx gui` flows for discovery, search, details, static asset browsing, link, and unlink. Use isolated disposable project fixtures for mutating CLI or GUI workflows. Confirm cancellation and failure paths preserve unrelated linked modules and settings.
4. Do not add hard-coded `local-ai-stack` logic to the GUI or module loader if manifest discovery and declared assets already support the module. If a shared fix is necessary, reproduce the defect, make the smallest reusable change, and add focused regression coverage. Keep module content passive: browsing it must not execute commands, scripts, model files, workflows, or network requests.
5. Verify the packaged consumer path, not only source-tree discovery. Use the repository's current GUI package verification workflow, including `npm run verify:gui-package` when still applicable, and inspect what it proves. Do not claim manual GUI or real local-model behavior unless those were actually exercised.

# 4. Tests and Verification

Inspect the current Jest, Vitest, and CLI test conventions before adding tests. Add focused automated coverage for observable behavior, preferably using the existing module integration-test pattern. Keep fixtures isolated and do not mutate the developer's linked modules, Beads data, installed models, local service configuration, or real user projects.

Cover these applicable paths:

- **Positive:** the new manifest loads once under the canonical ID; metadata, declared files, GUI assets, category, documentation, project-agnostic validation, and character counts pass; catalog generation includes the module; CLI list, search, show, and validate expose the expected behavior; and GUI asset browsing, linking, and unlinking work through existing flows.
- **Negative:** malformed or incomplete module metadata, missing declared files, unsafe asset paths, or an invalid GUI asset declaration are rejected or safely unavailable according to existing contracts. Failed or cancelled GUI actions must not partially alter the fixture project's configuration.
- **Edge and regression:** duplicate discovery, an empty or non-matching search, repeated link or unlink where supported, preserved pre-existing links and custom settings, platform-safe relative paths, and packaged module availability. Include only cases relevant to the actual implementation.
- **Content contracts:** add targeted checks for critical module structure and safety boundaries only when consistent with repository testing conventions. Do not create brittle tests for every sentence or assert unsupported live vendor behavior.

Run the narrowest relevant module integration test and validation first. Then run the appropriate build, lint, catalog consistency, broader affected tests, and packaged GUI verification based on the actual changes and available scripts. Derive exact commands from the checked-in configuration. Report every command and its result. If a check cannot run, give the reason and mark it `NOT RUN` or `NOT VERIFIED`. Never describe an unexecuted check as passing. Do not weaken, skip, or delete valid tests to obtain a passing result.

For live local-tool steps, documentation review and fixture tests do not prove that a particular device, model, GPU, provider configuration, editor, or ComfyUI workflow works. Keep those claims separate and list them as unverified unless they were explicitly and safely tested in an appropriate environment.

# 5. Measurable Acceptance Criteria

The task is complete only when all applicable criteria below are satisfied and evidence is reported:

1. `augment-extensions/workflows/local-ai-stack/` contains a complete module whose metadata, README, rules, examples or templates, source links, declared file inventory, GUI asset inventory, and character counts agree with current repository conventions and validators.
2. The guidance provides a usable lifecycle from selecting a local setup through setup, configuration, use alongside Augx modules, maintenance, troubleshooting, and removal or recovery. It gives distinct, source-backed treatment to Ollama, Continue.dev, and ComfyUI.
3. Privacy, network exposure, credentials, provenance, host permissions, remote behavior, and limitations are addressed without unsupported guarantees or unsafe default instructions. Examples contain no real secrets or machine-specific private values.
4. The module passes applicable metadata, structure, category, documentation, project-agnostic, and character-count validation. Required catalogs or indexes are updated using repository conventions.
5. `augx gui` can discover, search, inspect, browse, link, and unlink the module through existing flows, with focused coverage of positive and relevant failure/cancellation behavior. No redundant GUI special case is introduced.
6. Relevant source-tree and packaged-consumer checks pass, or each skipped or failed check is reported with its exact limitation. Existing module discovery and GUI behavior remain covered by regression tests.
7. The final report maps every acceptance criterion and material risk to evidence in a concise test matrix.

# 6. Constraints and Prohibited Behavior

- Preserve unrelated work and follow the current repository instructions, conventions, and completion requirements.
- Do not invent repository state, supported product behavior, sources, commands, APIs, test results, or runtime evidence.
- Do not silently narrow the requested module or omit one of the named tools. If a tool's supported behavior cannot be verified, document the limit and keep the guidance conservative.
- Do not broaden this into a hosted AI integration, installer, model download, live configuration change, user-machine migration, unrelated refactor, release, or deployment.
- Do not add dependencies, CLI commands, schemas, or GUI code without demonstrated need.
- Do not expose local services or user data, commit credentials, fabricate project paths, or make privacy, security, performance, or compatibility guarantees without evidence.
- Do not claim actual installation, inference, hardware performance, or provider privacy based only on documentation or mocked tests.
- Do not conceal limitations, failed checks, unresolved risks, or assumptions.
- Do not use em-dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

# 7. Required Final Report

Finish with a compact Markdown report containing:

1. **Outcome:** what was implemented and whether each acceptance criterion is complete.
2. **Design basis:** the verified module and GUI integration patterns used, plus any necessary shared-code fix.
3. **Files changed:** each created or modified file with its purpose.
4. **Tests and verification:** tests added or updated; each command run and pass/fail result; checks not run and why; and a clear distinction between source-tree, packaged GUI, and live local-tool evidence.
5. **Test matrix:** use columns `Requirement or risk | Test level | Positive or negative path | Expected result | Verification status`; include every acceptance criterion and each material risk.
6. **Risks and follow-ups:** unresolved risks, unverified vendor or hardware behavior, and rollback considerations. For each remaining task that is outside the authorized scope, provide a separate actionable follow-up prompt for post-processing through `https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md`, replacing the template's `prompt goes here.` placeholder. Return the processed follow-up prompt when the template can be retrieved and applied; otherwise label the follow-up as not post-processed. Do not invent follow-up work when none remains.

Keep the report concise, factual, and traceable to the repository state and commands actually executed.
```
