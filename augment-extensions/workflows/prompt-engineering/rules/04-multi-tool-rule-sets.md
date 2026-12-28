# 04. Multi-Tool Rule Sets

Keep one canonical, tool-agnostic source for shared intent. Treat each tool-specific file or configuration as a derived adapter with its own scope and evidence. For Augx export and mirror behavior, follow the [Cross-Platform Distribution workflow](../../cross-platform/README.md).

## 1. Separate canonical intent from adapters

Store shared purpose, acceptance criteria, trust rules, and permission boundaries in the canonical source. For each target, record its identifier, destination, syntax requirements, supported capabilities, limitations, generation or mirror method, and source revision.

An adapter may translate file placement, front matter, includes, formatting, or supported scope metadata. It must preserve the meaning and priority of canonical instructions. It may narrow where guidance applies, but it must not silently broaden tool access, data access, autonomy, or authority. If the target cannot express a requirement, document the gap and do not claim equivalent protection.

## 2. Map capabilities explicitly

Maintain a small target matrix when several tools are supported:

| Target | Destination and syntax | Scope controls | Capability gap or adaptation |
| --- | --- | --- | --- |
| Target identifier | Exact file path and required wrapper | How files or tasks receive the rule | What changes and what cannot be represented |

Prefer generated or mirrored output from the canonical source. If a target requires a hand-maintained adapter, identify its owner and review it whenever the canonical source changes. Keep tool-specific syntax out of the canonical rule body unless the syntax itself is the subject of the rule.

## 3. Review drift before distribution

For each target adapter, compare it with the current canonical revision and check:

1. Required guidance is present and no stale version remains.
2. Scope and instruction priority are preserved.
3. No rule contradicts another target or the canonical source.
4. Permissions and data boundaries are equal or narrower.
5. Target-specific syntax is valid for the declared target version and location.
6. Generated or mirrored files are reviewed as static content and are not mistaken for runtime evidence.

Record the canonical revision, target, checker or reviewer, date, findings, and disposition. Fix drift or mark the target unsupported until the gap is resolved.

## 4. Separate distribution from behavior

An exported file or mirror proves only that content was materialized at a location. It does not prove that a host loaded the file, resolved includes, prioritized rules as expected, granted or denied a tool call, or behaved correctly. Track static packaging, host recognition, provider evaluation, user approval, and deployment as separate evidence levels.

Do not execute examples or templates to browse them. Do not put credentials or real private context into generated rule files. For prompt-focused target coverage, retain an evaluation record for each relevant target or state clearly which target was not tested.
