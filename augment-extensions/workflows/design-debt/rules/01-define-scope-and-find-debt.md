# Define Scope and Find Debt

## 1. Find the local sources first

Before reviewing screens or proposing a fix, inspect the consuming project's instructions and discover:

- Product goals, user tasks, requirements, and current terminology.
- Current design and content sources of truth, including the revision that applies.
- Shared components, tokens, patterns, platform guidance, and exception records when present.
- Accessibility, privacy, evidence-retention, release, and review policies.
- The people or process authorized to decide product intent and accept exceptions.
- Existing design-debt, product, accessibility, and technical-debt tracking practices.

Do not infer that a design system, tool, owner, approval board, or metric exists. If sources conflict or are missing, record the gap and the project path for resolving it.

## 2. State a bounded review scope

Write down the product area, user journey, screen or artifact set, platforms, supported versions, states, locale or content variant, and revision to inspect. Name the question the review should answer. Identify why the selected sample is representative enough for this question and what it leaves out.

Choose a proportionate sample. It might follow a user journey across a small set of screens, compare repeated components in selected areas, or inspect a risky flow across supported breakpoints. Include relevant conditions such as loading, empty, error, success, disabled, focus, touch, zoom, motion preference, localization, and permission states when they apply. Record which were actually observed and which were not checked.

An audit should not imply completeness just because many screens were reviewed. Record sampling method, source revision, review time when useful, and limitations such as unavailable platform builds, inaccessible evidence, or missing content variants. Expand the sample when evidence suggests an unreviewed path could change the conclusion.

## 3. Identify candidate mismatches

Compare what the product does with a current applicable expectation. Candidate debt may involve repeated patterns that behave differently without rationale, duplicate components that have drifted, obsolete guidance still in use, tokens or components diverging from a maintained source, content that promises a different action, interaction states that vary without a product reason, an accessibility barrier, platform behavior outside the documented contract, or unclear ownership that leaves users with conflicting experiences.

For each candidate, capture the concrete observation and the source that makes it a mismatch. A personal preference, unfamiliarity, aesthetic difference, old screenshot, or implementation smell is not by itself evidence of design debt. Technical debt may contribute to the cost, but keep the experience mismatch and implementation cause distinct.

## 4. Check for intentional variation

Look for an explicit product decision, experiment, audience need, platform convention, regulatory constraint, accessibility accommodation, responsive rule, migration stage, or documented exception that explains the difference. Verify that the source applies to the reviewed area and revision. A variation that appears deliberate is not automatically approved; record the evidence and decision state accurately.

When the source supports the variation, record it as intentional and note any documentation or discovery gap. When rationale is absent or contradictory, keep the finding unresolved and route the question through the local decision process. Do not normalize away a useful platform adaptation merely to make every surface visually identical.

## 5. Preserve evidence safely

Prefer references to authorized source files, test cases, versioned designs, or redacted screen captures over copying sensitive content into a tracker. Follow local access and retention rules. Remove customer details, personal data, credentials, unreleased business information, and unrelated record content from screenshots and examples. Record enough context to reproduce the observation without exposing data.

## 6. Report the review boundary

State what was inspected, what expectation was used, what was observed, what remains unknown, and what the sample cannot establish. If no mismatch is supported, record that scoped result without calling the whole product consistent. If an immediate accessibility, safety, legal, or functional concern is found, follow the consuming project's escalation process while preserving the evidence boundary.
