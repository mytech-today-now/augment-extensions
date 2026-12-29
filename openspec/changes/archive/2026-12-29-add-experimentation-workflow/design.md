# Design

## Context

Module discovery follows `module.json` under `augment-extensions/`. The GUI reads the manifest's declared assets, and `verify:gui-package` keeps an explicit list of selected modules. Existing workflow manifests declare browsable assets separately from the full file inventory. The curated root `modules.md` and generated `cli/MODULES.md` have different maintenance paths.

## Goals / Non-Goals

**Goals:** Add concise, project-agnostic experiment guidance, a synthetic example, and evidence that standard source and packaged paths can discover, browse, and link the module.

**Non-Goals:** Add an experiment runner, assignment service, provider integration, telemetry, live-user workflow, or GUI-specific discovery code.

## Decisions

- Add a Markdown-only module at `augment-extensions/workflows/experimentation/` with one manifest, README, rule index, focused rules, examples index, and a provider-free illustrative example. Do not add `metadata.json` unless current schema validation requires it.
- Treat every metric, threshold, and study design as project-specific. Explain statistical tools and failure modes without promising that statistical significance establishes correctness or rollout safety.
- Declare all module files in `files` and only readable guidance in `guiAssets`. Keep `module.json` out of browsable assets. Reuse the standard module loader, CLI commands, and GUI link lifecycle.
- Extend the existing installed-package verifier with a narrow canonical ID and asset, search, show, validation, browse, link, and unlink check. Add source-level integration coverage for manifest validity and generic GUI behavior.
- Regenerate `cli/MODULES.md` with the existing catalog command and add the module to the maintained curated `modules.md` using its existing entry format.

## Risks / Trade-offs

- [Risk] Readers could overgeneralize an illustrative metric or sample size. Mitigate by labeling every fabricated value and decision rule as example-specific and illustrative.
- [Risk] Offline and shadow results may not predict production outcomes. Mitigate by documenting their evidence limits and requiring consuming-system controls for live exposure.
- [Risk] Package verification is broad and may expose unrelated existing failures. Report each command outcome separately and retain focused module evidence.

## Migration Plan

No migration is required. The new module is opt-in through the existing link command. If its guidance or catalog metadata proves incorrect, update the module sources, regenerate the CLI catalog, and rerun focused and package verification.
