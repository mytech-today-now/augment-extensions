# Classify and Assess

## Apply useful categories

Choose one or more categories that help route the work. Adapt names to the consuming project's vocabulary.

| Category | Example question |
|---|---|
| Inconsistency | Do comparable tasks have different labels or behavior without a supported reason? |
| Duplicated pattern | Are independently maintained patterns drifting while solving the same need? |
| Obsolete guidance | Does a current implementation still follow an expired or superseded source? |
| Token or component drift | Does use diverge from the maintained token or component contract? |
| Interaction or content mismatch | Do action, feedback, state, or wording disagree with product intent? |
| Accessibility concern | Could the observed pattern block or burden access under local accessibility requirements? |
| Responsive or platform divergence | Does the difference violate a supported responsive or platform contract, or is it a useful adaptation? |
| Unclear ownership | Is there no discoverable source or decision route for a pattern that needs one? |

Classification describes the kind of condition. It does not by itself determine severity, who owns every decision, or whether the condition is confirmed debt.

## Assess dimensions separately

Record the available evidence for each dimension instead of blending it into one unexplained rating:

- **Impact:** What task or user outcome may be affected? Is the effect directly observed, supported by a project requirement, or only plausible?
- **Scope and reach:** Which flows, surfaces, components, platforms, states, and audiences are in the inspected scope? Which are unknown?
- **Recurrence:** How many relevant instances were verified, over what review sample, and with what limits? Do not translate an instance count into user reach without data.
- **Accessibility or functional risk:** Which local requirement or interaction could be affected, and what evidence supports that concern?
- **Confidence:** How well do the source and observation support the conclusion? Name contradictions, stale artifacts, and missing states.
- **Effort:** What local implementation and review work may be required? Ask the responsible team when effort cannot be inferred safely.
- **Dependencies:** Which product decision, component, content, platform owner, migration, release, or other finding must be resolved first?

Use the consuming project's established severity and effort terms. If it has none, describe evidence and unknowns in words and ask the owner to set a local convention when one is needed. Do not invent a universal score, weighting, threshold, priority formula, or product metric. A sample model is illustrative only and must be adapted to local goals and evidence.

## Separate assessment from disposition

An assessment describes evidence and risk. A disposition chooses what the project will do. Do not label a finding accepted because confidence is low, close it because it is difficult, or call an accessibility risk minor because reach is unknown. When uncertainty could change a decision, record the smallest next inspection or owner question that can reduce it.

If an issue crosses design, product, accessibility, content, and implementation ownership, identify the coordinating route and keep the separate decisions visible. For example, an accessibility specialist may assess a barrier while a product owner decides behavior and an implementation owner plans a compatible change. The record should not imply that one person authorized all three.

## Check evidence quality

Before comparing findings, confirm that each one names the relevant expectation and revision, evidence source, sample limit, impact basis, and current unknowns. Ask whether two records describe the same underlying condition or different affected journeys. Link related work and retain separate records when impacts, owners, or remedies differ.
