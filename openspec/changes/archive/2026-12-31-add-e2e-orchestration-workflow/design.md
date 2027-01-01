# Design

## Context

The CLI discovers modules from `module.json`, uses explicit `files` for package inventory and `guiAssets` for browsable content, and routes workflow modules through shared search, display, and link flows. Test Strategy covers portfolio choices, Flaky Test covers investigation of observed intermittent failures, Test Review covers review of individual tests, and Quality Gates covers configured pre-action checks.

## Goals and Non-Goals

**Goals:** Provide actionable, framework-neutral guidance for critical end-to-end browser and API journeys, safe setup and cleanup, failure evidence, and suite maintenance. Make the module discoverable and usable through the existing CLI and GUI, and verify its packaged consumer path.

**Non-Goals:** Install a test runner, execute a consuming project's tests, connect to a live service, configure CI, introduce a GUI-specific workflow, or define universal release policy.

## Decisions

- Organize the module as an overview, a numbered rule index, six focused rules, an examples index, and fictional browser, API, planning, and triage material. Keep runnable claims out of tool-neutral pseudocode.
- Declare every module file in `files` and every Markdown browsing asset in `guiAssets`. Calculate the self-inclusive character count with the existing module helper.
- Use generic workflow discovery and GUI browsing, linking, and unlinking. Add no module-specific branch or dependency.
- Add focused Jest coverage for source discovery, validation, CLI commands, assets, GUI actions, and consumer-file preservation. Extend the installed-package verifier for packed inventory and GUI lifecycle behavior.
- Update only the maintained README summary and curated catalog entry, regenerate the CLI catalog with its existing generator, and record the task in the existing coordination manifest shape.

## Risks and Trade-offs

- End-to-end results cover only the boundaries, data, environment, and dependencies used by a run. The module requires those limits to be recorded.
- Retries can hide defects if treated as proof of reliability. The guidance frames them as bounded diagnostic evidence and requires visible ownership for temporary quarantine.
- Automated GUI prompts do not establish a manual TTY session. Package verification checks the installed consumer separately from source tests.
