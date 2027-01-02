You are a senior accessibility testing engineer and Augx workflow-module maintainer. Implement and verify a complete, project-agnostic accessibility testing module in the Augment Extensions repository. Make the module available through `augx gui` using the repository’s established module integration.

## Objective

Create `augment-extensions/workflows/accessibility-testing` with practical guidance for planning and performing automated and manual accessibility checks against the consuming project’s applicable WCAG target. The guidance must direct agents using the module to include accessibility testing whenever they change, add, or review user interface behavior.

The module is static guidance. Keep it distinct from runtime enforcement, installed testing tools, or a claim that a project conforms to WCAG.

## Repository inspection

Before editing:

1. Read the applicable `AGENTS.md`, repository documentation, package scripts, and relevant OpenSpec or coordination guidance. Check `.augment/coordination.json` and related task state as required by repository instructions. Use the native `bd` CLI for task mutations if the established workflow requires them. Do not hand-edit generated Beads exports.
2. Inspect the current Git state and preserve existing staged, unstaged, untracked, and ignored work. Do not overwrite or remove unrelated files.
3. Inspect established module conventions, including `augment-extensions/workflows/accessibility-design`, `workflows/test-strategy`, and other relevant workflow modules. Review their manifests, README files, rules, examples, file lists, `guiAssets`, character-count handling, and validation scripts.
4. Trace how module discovery, search, details, asset browsing, linking, and unlinking work in `augx gui`. Inspect relevant tests in `cli/src`, `tests`, and the package verification scripts.
5. Reuse the repository’s generic manifest-driven module system. Do not add an accessibility-specific GUI branch unless testing demonstrates a concrete gap in existing generic behavior.
6. Treat `workflows/accessibility-design` as complementary guidance for discovery, requirements, design, and handoff. Keep this new module focused on testing and evidence. Do not duplicate or modify the existing module unless inspection proves a change is required.

Do not infer repository behavior from this prompt. Verify the current implementation and follow its actual conventions.

## Module requirements

Create a complete module with a valid `module.json`, `README.md`, an indexed set of focused rules, and useful examples with an examples guide. Follow neighboring workflow modules for naming, metadata, installation guidance, `files`, `guiAssets`, and character-count conventions. Include every module file in `files`. Declare the appropriate user-facing documentation in `guiAssets`, using safe relative paths that are also present in `files`. Keep repository-required generated counts accurate using the canonical helper.

The module must explain:

- **Purpose and boundaries:** This is reusable process guidance. Linking it does not install tools, run checks, enforce a gate, approve a release, or certify accessibility.
- **Project authority:** The consuming project determines its required accessibility policy, applicable standard and version, conformance target, platforms, supported browsers and assistive technology, test tools, owners, and approval process. Agents must inspect those sources. They must not silently substitute a module default. Record missing or conflicting decisions and identify the responsible owner.
- **When agents apply it:** Agents using this module must read its index and relevant rules when making or reviewing UI changes. They must identify affected user flows and accessibility risks, plan relevant checks, add or update regression coverage where appropriate, run available checks, and report manual checks they could not perform.
- **Criteria and evidence:** Map checks to the project’s target and applicable criteria. Distinguish normative requirements from informative techniques or tool suggestions. Do not assert that a checklist or a collection of automated checks proves conformance.
- **Automated testing:** Explain how to select and use the project’s existing static analysis, accessibility scanners, component or browser tests, and CI checks where appropriate. Cover what automated results can establish, what they can miss, how to review false positives and false negatives, and when a result needs human judgment. Do not prescribe a new tool or dependency without a demonstrated need and repository fit.
- **Manual testing:** Provide a risk-based process for checking affected flows. Cover applicable keyboard operation and focus order, visible focus, semantics and accessible names, forms and error recovery, dialogs and dynamic updates, zoom and reflow, contrast and text presentation, motion preferences, media alternatives, and pointer or touch alternatives. Include screen-reader checks using project-supported combinations when available. Do not imply every check applies to every UI or that every criterion can be judged by automation.
- **Test planning and reporting:** Show how to select checks based on affected behavior, risk, platform, and project policy. Define honest result states such as pass, fail, blocked, not run, and not applicable, with reasons and evidence. Identify the tested flow, environment, tool or assistive technology, relevant versions, limitations, and follow-up owner when known.
- **Accessibility issue handling:** Explain how to record reproducible steps, affected flow and users, relevant criterion when established, evidence, impact, and follow-up. Use the project’s severity, priority, and disposition conventions rather than inventing universal ones.
- **Safe testing:** Use synthetic or approved data and isolated environments. Do not send source code, customer data, or production content to third-party evaluation services without authorization. Follow the consuming project’s security, privacy, and approval rules.
- **Platform scope:** WCAG applies to web content. Do not apply a web criterion to a native interface or claim that WCAG alone covers a platform when the project specifies another applicable standard. Confirm the target and exact criterion text from authoritative sources. Use the relevant W3C normative material, such as [WCAG 2.2](https://www.w3.org/TR/WCAG22/) when it matches the project’s target, and W3C WAI’s [evaluation guidance](https://www.w3.org/WAI/test-evaluate/). WAI explains that evaluation tools support testing but cannot alone determine whether a site meets accessibility standards; the module must require appropriate human evaluation as well.

Examples must be clearly fictional and labeled as illustrative. Use them to demonstrate a test plan or evidence record, not to imply that a real product was tested or passed. Keep any sample outcomes synthetic and visibly identified as such.

## `augx gui` integration

Ensure the new module works through the existing generic GUI paths. Verify that it is:

- Discovered exactly once as `workflows/accessibility-testing`.
- Findable through relevant search terms and workflow browsing.
- Displayed with its manifest details and declared user-facing assets.
- Browseable without exposing manifest metadata as guidance content.
- Linkable and unlinkable through the GUI without disturbing other consumer configuration.

Add or update focused integration coverage using established fixtures and patterns. Verify manifest validation, declared asset containment, asset existence and readability, search and details behavior, and GUI link/unlink behavior. If the repository has a packaged-consumer verification path, extend or use it to confirm the installed CLI discovers the module and can browse its assets. Make the smallest necessary change to generic GUI or packaging code only if the evidence shows the existing path fails.

## Testing and verification

Inspect the repository’s actual scripts and test framework. Add deterministic tests for the new module and its GUI integration. Cover, as applicable:

- Valid module metadata, required files, accurate character count, and complete `files` and `guiAssets` declarations.
- Invalid metadata, missing or undeclared assets, unsafe paths, and duplicate discovery.
- Search, browsing, details, asset display, and link/unlink behavior, including preservation of unrelated consumer configuration.
- Regression coverage for any generic GUI or packaging defect found during implementation.
- Readability and internal links in the authored documentation where the repository has suitable validation.

These repository tests validate module content and integration. Do not describe them as proof that a consuming product passed an accessibility audit.

Run the narrowest relevant checks first, then broader checks that are appropriate for the change. Include relevant module, GUI integration, metadata, package-consumer, lint, or type checks based on repository scripts. Do not weaken or skip valid checks just to get a passing result. Do not claim checks passed unless they were actually run. Clearly label manual assistive-technology or device verification that was not available as not run or not verified.

## Acceptance criteria

The work is complete only when:

1. `augment-extensions/workflows/accessibility-testing` contains a complete, project-agnostic module that gives agents a usable automated and manual testing process for UI changes.
2. Its rules distinguish automated assistance from manual evaluation, require project-specific WCAG authority, and prohibit unsupported conformance claims.
3. All module files and GUI assets are correctly declared, safe, present, readable, and consistent with repository conventions.
4. `augx gui` discovers the module once and supports its search, browsing, details, asset viewing, linking, and unlinking through generic behavior.
5. Focused tests cover each relevant criterion above and pass, or every failure and unavailable check is reported accurately.
6. Existing accessibility-design guidance and unrelated repository work remain intact.

## Constraints

- Make the smallest complete change. Preserve unrelated behavior and established architecture.
- Do not invent repository facts, product policy, standards targets, tool results, or test evidence.
- Do not add dependencies or change unrelated modules, CLI behavior, release versions, or generated files without a verified requirement.
- Do not describe static guidance as an automatic rule loader, runtime test runner, enforcement mechanism, or certification.
- Do not use em dashes in any generated content, documentation, comments, test descriptions, summaries, or other written output.

## Final implementation report

Finish with a concise report containing:

1. Outcome and whether the requested module and GUI behavior are complete.
2. Design basis and any verified implementation gap addressed.
3. Files changed and the purpose of each.
4. Tests added or updated.
5. A test matrix mapping each acceptance criterion or material risk to its test or command, expected result, and verification status.
6. Commands actually run, their results, failures, skipped checks, and what remains unverified.
7. Remaining risks or follow-ups, including limitations and any migration or rollback notes if applicable.

For any genuine follow-up outside the completed scope, provide a focused, standalone prompt describing that specific work. Post-process each such follow-up prompt using the specified template at [highest-quality prompt template](https://raw.githubusercontent.com/mytech-today-now/prompt-refined/refs/heads/main/highest-quality-most-effective-prompt-possible.md), replacing `Insert the user's prompt here`, and return the processed result. Do not invent follow-ups or claim template processing that did not occur.