# Follow Version Policy

## Find the source of truth

1. Read the consuming project's release and version documentation.
2. Identify the authoritative version source and required synchronized fields.
3. Confirm the supported version scheme, prerelease policy, and rules for changelog or tag updates.
4. Check scripts and release automation only when they exist and are documented as authoritative.

Do not assume that a package manifest or a conventional commit label controls the version.

If policy is missing, conflicting, or out of date, mark the proposal `NEEDS OWNER INPUT`. Do not create a competing version policy in the release-note draft.

## Propose a category only when supported

Use Major, Minor, and Patch categories only when the consuming project documents Semantic Versioning. Base a proposal on reviewed public compatibility impact and the project's documented rules. File count, commit prefixes, labels, generated summaries, and model judgment alone are not evidence of impact.

Where the project's SemVer policy calls for these distinctions, a proposal may describe an incompatible public change as Major, a backward-compatible capability as Minor, or a backward-compatible correction as Patch. The consuming project's documented definitions and exceptions take precedence. Treat prerelease identifiers, ordering, and promotion rules as project-specific.

For another version scheme, follow that scheme's documented policy without translating it into SemVer categories. If no scheme or policy can be confirmed, leave the version proposal unknown.

## Record and preserve the decision boundary

Record:

```text
Authoritative source and current value: <verified project source>
Documented policy: <path or approved policy reference>
Proposed category or value: <proposal, or UNKNOWN>
Compatibility evidence: <reviewed public changes and authoritative sources>
Rationale and uncertainty: <short explanation and unresolved impact>
Owner decision: <pending or authorized record>
```

A version proposal is not approval. Do not edit version files, tags, or release state while drafting unless the active request and the consuming project's workflow explicitly authorize the exact change. Coordinate version and changelog changes through the project's separate release process.

See [the release-pipeline workflow](../../release-pipeline/README.md) for complementary release readiness and approval guidance.
