# Authority and Tokens

## Find the project's source of truth

Before defining or changing tokens, inspect the consuming project's design-system documentation, source files, manifests, contribution rules, and ownership records. Identify which location is authoritative for definitions, usage, themes or modes, approvals, and lifecycle state. The authoritative location may be a repository, a design tool, generated documentation, or more than one connected source chosen by the project.

Record how sources relate and which one controls when records disagree. Do not assume that the newest file, a generated output, an exported design, or an AI-suggested value is authoritative without project evidence.

If a source or owner is missing, record the gap. Use the established project process to ask for the needed decision before creating a competing token source.

## Separate values from meaning

Projects may use different token layers. Where useful, distinguish:

- **Primitive or raw values:** values available for reuse before a product role is assigned.
- **Semantic tokens:** names that describe an intended role or meaning in the interface.
- **Component-specific tokens:** narrower choices used when a component needs a separately governed contract.

These layers are optional. Do not impose a hierarchy when the project has not selected one. Explain the purpose and relation of each adopted layer so contributors know which level to use and where a change should be reviewed.

Prefer a meaningful role over a name that only describes a current appearance or implementation location. Avoid naming that implies permanence when the value is likely to change. Follow the project's naming rules for case, separators, categories, and aliases.

## Document a token contract

For each governed token, document the applicable details in the project's chosen format:

- Stable identifier, human meaning, intended usage, and owner.
- Value type and units, allowed values or range, and validation rule where applicable.
- Related primitive, semantic, or component token and whether the relation is an alias.
- Theme, brand, mode, contrast, density, or platform behavior that applies.
- Known consumers, examples, do-not-use cases, and meaningful limitations.
- Lifecycle state, approval reference, and any planned replacement or review trigger.

Do not repeat this list mechanically when a field does not apply. Do not conceal a one-off value inside an alias and then present it as a shared decision.

## Themes, modes, and value changes

Use themes or modes only when the product has a reason to represent distinct conditions, such as brand, contrast, platform, or appearance. Define the difference in meaning and selection behavior. Check that semantic roles remain clear across every supported mode and that no mode relies on color alone to communicate state.

Changing a value can affect many consumers even when the token name remains stable. Identify representative consumers, expected impact, review ownership, and the project-required checks. A name or meaning change also needs a compatibility decision, not only a search-and-replace.

## Avoid unexplained one-off values

When a suitable token exists, use it consistently and do not copy its raw value into a new place. When no token fits, check the source of truth and relevant patterns, then propose a token or document a justified local exception. State the owner and scope of any exception. Do not invent token names or public APIs and describe them as established.

## Deprecate and migrate deliberately

Before removal or replacement, identify known consumers and provide the new meaning, replacement, owner, compatibility period or rule, migration guidance, validation approach, and removal approval. Keep aliases only when their semantics remain accurate and the project permits them. A deprecated token still needs a visible status and supported path until the project authorizes removal.

For a fictional example, see [Token deprecation and migration](../examples/token-deprecation-migration.md).
