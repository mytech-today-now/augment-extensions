# Dependency Scanning and Exceptions

Dependency scanning supports decisions about known vulnerabilities and license obligations in software components. Results depend on inventory quality, advisory coverage, package identity, scan time, and project context. A clean result is not proof that a dependency is safe.

## Inventory resolved dependencies and sources

Identify direct and transitive dependencies used at runtime and during build, test, packaging, or release. Include lockfiles and resolved versions when the ecosystem supports them. Record optional, platform-specific, generated, vendored, plugin, container, and system dependencies when they affect the artifact or build environment.

Use project-approved package sources and namespaces. Protect dependency names from substitution or namespace confusion. Pin and review resolved versions, source registries, commit references, digests, and integrity checks according to ecosystem capabilities and local policy. Do not assume a package name and version uniquely establish origin.

For each release, preserve the relevant lockfiles, source resolution, inventory, scanner or advisory source, tool and database versions, scan time, artifact identity, and exclusions. Keep build-time inputs visible even if they are not included in the runtime SBOM.

## Scan and triage findings

Run applicable vulnerability and license checks on the dependency resolution used for the candidate artifact. Review direct and transitive paths, component identity, vulnerable version range, affected usage, available fixes, exploitability evidence, deployment exposure, compensating controls, supplier support, and the project's impact model. Check the authoritative advisory or license source when a scanner result is ambiguous or material.

Use scanner severity and automated reachability as evidence, not as the complete decision. Record which advisory version or license text was reviewed, the finding scope, date, owner, validation, and disposition. Resolve duplicate or disputed results with documented evidence rather than silently suppressing them.

For license findings, verify the package's license metadata against the actual license files and notices where applicable. Have the project's authorized legal or compliance owner decide obligations and compatibility. A scanner classification is not a legal determination.

## Remediate and verify

Prefer supported updates that remove the vulnerable or unacceptable component. Review the dependency change, source, transitive effects, compatibility, lockfile update, and tests. If no safe update is available, assess a mitigation such as disabling an affected feature, reducing exposure, removing the dependency, replacing it, or restricting the release under local policy.

After remediation or mitigation, rescan the resolved dependency set and the release artifact as appropriate. Verify that the intended component and version changed, that the affected dependency path is addressed, and that the original evidence is linked to the replacement result. Revisit the result when advisories, exploit information, project exposure, dependency resolution, or the artifact changes.

## Record time-bounded exceptions

An accepted exception must follow project policy and include:

- The component, version, dependency path, artifact, and affected release scope.
- The finding or obligation, evidence reviewed, and reason for the temporary decision.
- The named accountable owner and authorized approver.
- Residual risk and compensating controls, if any.
- A remediation or mitigation plan and owner.
- An expiry date or specific review condition, plus the event that will reopen the decision.

Do not suppress a finding globally when only one artifact or use is affected. Do not treat a previous approval as current after a dependency, advisory, exposure, or release change. Keep scanning active so new evidence can reopen a decision.

## Handle scanner and source failures

If a scanner, advisory feed, registry, or license source is unavailable, record the missing coverage, affected scope, time, owner, and fallback path. Follow the project's gate and escalation policy. Do not disable checks, remove findings, substitute an unrelated clean scan, or edit generated reports solely to make a pipeline pass. Mark an unrun or incomplete check as unavailable or partial.
