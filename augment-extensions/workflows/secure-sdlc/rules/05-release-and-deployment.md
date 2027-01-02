# Release and Deployment

Apply this rule when a change moves to a new environment, becomes externally available, or alters security-relevant configuration. Use the consuming project's release policy to determine required evidence and decisions.

## Compare the candidate with what was reviewed

Identify the source revision and candidate artifact using the project's normal provenance mechanism. Confirm that the artifact, generated output, dependencies, and security-relevant configuration correspond to the change and checks that were reviewed. Identify material differences, environment-specific settings, and any steps that can modify the running system.

Review the applicable deployment context, including identity and permissions, secret references, network or exposure settings, data movement, logging, backup, migration, and rollback or containment behavior. Check only the areas relevant to the change and policy. A code review alone does not establish that a deployment's actual configuration matches the design.

## Release review steps

1. Identify the reviewed source revision and candidate artifact using the project's provenance process.
2. Compare relevant artifact and configuration details with the design and verification records.
3. Find open questions and findings, then record their disposition through project policy.
4. Note recovery or containment options that matter to the changed behavior.
5. After deployment, record only the observations actually made.

## Preserve local disposition

Check the current status of findings, exceptions, and open questions that affect the candidate. Record their disposition through the consuming project's process. Do not invent a mandatory severity, approver, deadline, release gate, or risk acceptance authority.

If a finding remains open, preserve its scope, affected requirements, current mitigation, uncertainty, decision reference, and follow-up condition. If the release is deferred, record what evidence or change would allow reassessment. Link to workflows/vulnerability-management when deeper finding disposition is needed.

## Prepare for relevant failure

For changes with meaningful deployment or availability impact, identify a practical rollback, disablement, containment, or recovery option and what evidence would indicate it is needed. Consider migration reversibility, partial completion, dependency unavailability, and effects on data or permissions. Keep the plan proportionate and use project-specific operational procedures.

## Record and hand off

Record the candidate identifier, relevant configuration or deployment evidence, checks and findings, local dispositions, known differences, and recovery considerations in the project's release record. After deployment, confirm only the observations actually made. Carry remaining verification and operational follow-up into the existing issue or service process.
