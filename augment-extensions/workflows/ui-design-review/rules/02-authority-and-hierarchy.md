# Product Authority and Information Hierarchy

Establish the consuming product's design authority before judging consistency. Compare the changed interface with user goals and existing product patterns rather than with a reviewer’s preferred style.

## Find applicable sources

Locate the sources that govern this interface. Depending on the project, these may include design-system documentation, token definitions, component usage and states, content guidance, product requirements, platform conventions, and approved exceptions. Record the source and version or revision when available.

Follow the consuming project's documented precedence when sources conflict. If ownership, applicability, or precedence is unclear, record the specific gap and use its decision process. Do not invent token names or values, component APIs, visual thresholds, platform behavior, or requirements.

## Compare the user-facing structure

For the affected task, inspect the applicable parts of:

- Information grouping, sequence, navigation, labels, and wayfinding.
- Visual and semantic hierarchy, including whether primary actions and important status are easy to locate.
- Typography, spacing, layout, color, icons, imagery, and content density.
- Consistency with existing components, patterns, platform conventions, and interaction feedback.
- Whether content order and emphasis support the user's stated goal and likely next action.

Compare like with like: account for the role and state of the component, available content, viewport, locale, theme, and input method. Do not call a difference a defect just because it is unfamiliar. State the observed mismatch, the applicable source or user goal, and its likely impact. Label unsupported preference as a recommendation.

## Keep governance out of a UI finding

This workflow evaluates how a concrete change uses established design authority. Proposals to create, rename, or govern shared tokens, components, or patterns belong in the consuming project's design-system process. Record the missing or proposed foundation and link the applicable process instead of resolving ownership or lifecycle policy in the UI review.
