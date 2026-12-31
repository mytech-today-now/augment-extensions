# Compatibility and Strategy

Use exact project versions and evidence to decide what can change safely. A name, current vendor page, generated diff, or successful build does not establish compatibility with the consuming project's pinned release.

## Verify the version set

1. Read the consuming project's package manifest and lockfile, language and runtime pins, compiler and build tool versions, plugins, deployment image, and CI matrix.
2. Identify the exact source release and proposed target release, including transitive components when their compatibility is material.
3. Read official migration notes, API references, support matrices, and security advisories that match those releases. If docs describe a later version, do not silently apply those APIs to the pinned version.
4. Record the URL or local evidence, checked date, relevant section, and what it establishes. If authoritative evidence is unavailable, mark the claim uncertain.
5. Verify provider, plan, model, platform, and deployment availability for the exact account and environment when those affect the migration. Do not infer availability from a product name.

Classify every material compatibility concern:

- **Verified**: evidence for the exact source and target versions supports the behavior, and a relevant check confirms it where possible.
- **Uncertain**: evidence is incomplete, version-mismatched, ambiguous, or not yet exercised.
- **Unsupported**: the target or policy does not provide the required capability, or an authoritative source rules it out.
- **Owner decision required**: a tradeoff, exception, downtime, contract change, cost, retention rule, or risk acceptance belongs to a named owner.

Do not advance a dependent phase while a blocking item is uncertain, unsupported, or awaiting an owner decision. Identify what evidence or decision would clear it.

```text
risk: <behavior or dependency>
status: <verified, uncertain, unsupported, or owner decision required>
evidence: <version-matched source or missing evidence>
gate: <what must be true before dependent work starts>
```

## Compare strategies against constraints

Choose the smallest strategy that meets the verified constraints. Record why alternatives were rejected and what evidence could change the choice.

| Strategy | Consider it when | Check before choosing |
|---|---|---|
| Staged or route-by-route | Source and target can coexist safely and each unit can be validated independently. | Version-specific coexistence, route or resource ownership, shared state, boundary behavior, and duplicate resolution. |
| Adapter or compatibility layer | Consumers need a stable contract while internals change over time. | Translation completeness, error semantics, performance, lifecycle, and a removal plan for the adapter. |
| Parallel operation | The same inputs can be evaluated by both paths before a cutover. | Data isolation, side effects, reconciliation, privacy, and which result is authoritative. |
| Feature flag or traffic split | Both paths can run concurrently and routing can be changed quickly. | Flag scope, exposure, telemetry, kill switch, user consistency, and failure behavior. |
| Direct cutover | The change is atomic or concurrency adds unacceptable risk, and recovery is rehearsed. | Downtime, data reversibility, deployment ordering, owner approval, and a tested recovery path. |

These are options, not guarantees. Some systems cannot safely run both versions, and some data changes cannot be undone. State those limits explicitly.

## Preserve behavior deliberately

Compare behavior and contracts, not filenames or configuration shapes. Include defaults, timing, caching or freshness, errors, retries, permissions, data visibility, rendering, accessibility, telemetry, and user expectations when they apply. Keep an intentional behavior change separate from migration parity work and obtain the project's required approval for it.

For framework or runtime work, map source APIs and assumptions to the exact candidate version. For AI coding tools, map the intent and activation semantics of each rule, prompt, skill, integration, model, and permission. See [the AI coding-tool rule](05-ai-coding-tool-migration.md).

## Stop conditions

Pause when source or target versions cannot be confirmed, an essential feature is unsupported, a security boundary would widen, target behavior contradicts a contract, or an owner decision is missing. Do not copy a newer API, widen permissions, or silently remove a source capability to make the plan appear complete.
