# SBOM Lifecycle

An SBOM is an inventory of a defined software subject. Its usefulness depends on what it covers, how it was produced, how it is associated with the delivered artifact, and whether consumers can interpret it. Treat it as one evidence source, not as proof that software is secure.

## Select the representation

Choose a format and version supported by the producer, validator, storage path, and intended consumers. If useful for the ecosystem, evaluate SPDX and CycloneDX against their current official specifications. Compare the information model and fields the project needs, such as package identity, relationships, licensing, provenance links, or declared completeness. Do not convert between formats unless the conversion preserves needed information and records any loss.

Pin the selected format version and validation schema in the project process. Document how consumers identify the format and version, where the SBOM is distributed, and how a replacement or update is linked to the previous release. Avoid treating a file extension or generator name as sufficient format validation.

## Generate for a release

Produce an SBOM from the source and build inputs used for the candidate release. When packaging, bundling, code generation, vendoring, or platform selection changes the delivered composition, produce or reconcile an inventory for the final artifact as well. State whether development, test, build, optional, and platform-specific components are included or excluded and why.

Use lockfiles and resolved dependency data where available, then compare them with the actual build and packaged contents. Include relevant direct and transitive dependencies. Account for vendored or generated components, plugins, embedded libraries, system dependencies, optional features, and artifacts that are supplied outside the primary package manager when these affect the release.

Capture useful metadata supported by the chosen format and evidence, such as component name and version, supplier or author when known, ecosystem package identifier, cryptographic hashes when available, declared license information, source or download reference, dependency scope, and relationships. Avoid guessing missing values. Distinguish unknown, not applicable, and not collected where the format permits; otherwise retain a separate completeness note.

## Validate content and coverage

Validate syntax and schema using a validator appropriate to the selected format version. Then review semantic coverage:

1. Confirm the SBOM identifies the product or artifact it describes and the generation context.
2. Compare package and version entries with lockfiles, build resolution, vendored content, and a sample or full inventory of the produced artifact as appropriate.
3. Check that relationships capture the relevant dependency graph and that repeated or ambiguous names are distinguishable through ecosystem identifiers, versions, hashes, or other supported metadata.
4. Record excluded scopes, missing sources, unresolved components, unsupported package types, and generation limits.
5. Have the assigned owner approve the documented scope and any known gap under project policy.

Schema validity does not prove completeness. A complete source dependency list may still omit content introduced during packaging, and a package scan may miss build-time or dynamically fetched inputs. State which view was generated and what it can establish.

## Associate, retain, and update

Associate the SBOM with an immutable source revision and the digest or other project-approved identity of the exact artifact. Record the generator and version, format and schema version, generation time, scope, validator and outcome, owner, evidence location, and any edits or transformations. Preserve the original generated output when normalization or aggregation creates a second copy.

Store the SBOM and verification record in the project's approved evidence location with access controls and retention that fit the product. Protect release evidence from silent edits. Do not include secrets, access tokens, personal data, or content that is not needed to identify software components.

Regenerate or reconcile when source, resolved dependencies, build configuration, packaging, or delivered artifacts change. Reassess released software when a relevant advisory or supplier notice affects an included component. Keep historical release inventories so teams can identify which artifacts contain an affected component.

## Handle failures honestly

If generation or validation fails, retain the observed error and affected release identity, notify the owner, and follow the project's release gate. If an inventory is incomplete, label the limitation, explain its impact, assign corrective work, and obtain only the exception approval allowed by project policy. Do not silently omit failed components, hand-edit output to make validation pass, or label an unverified inventory complete.
