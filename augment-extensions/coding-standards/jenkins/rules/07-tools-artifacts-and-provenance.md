# Tools, Artifacts, and Provenance

## Make tool selection reproducible

Use versions declared by the consuming project or selected through its controlled agent image and Jenkins tool configuration. Print non-sensitive tool versions in build diagnostics. Do not rely on whichever executable happens to be first on a shared agent's `PATH`.

When a build downloads a tool or archive, use an approved source and verify a checksum or signature through a trusted channel before execution. Avoid piping an unverified network response directly to a shell. Apply finite download limits and keep package-manager trust settings intact.

For containerized builds, document the required agent and runtime. Pin image digests when supported by the consumer's registry and update process. Do not mount a controller directory, host credential socket, or privileged container interface into an untrusted build without an explicit reviewed design.

## Keep caches within a trust boundary

Caches are performance hints, not trusted build outputs. Partition them by repository, dependency lock, platform, toolchain, and trust level as appropriate. Do not allow an untrusted pull request to seed a cache later consumed by a privileged release build. Avoid storing secrets in caches. Provide a way to invalidate stale or poisoned entries.

Do not depend on shared workspace residue as a cache unless the isolation, keying, cleanup, and ownership are explicit. When those properties are unclear, prefer a clean build over reuse.

## Record artifact provenance

Identify artifacts by immutable build and source revision metadata. Preserve the commit, selected tools, relevant configuration version, and a digest or checksum where the artifact workflow supports it. Separate transient workspace files from retained release outputs. Verify the artifact before a privileged deployment and deploy the same artifact that was reviewed or tested.

Use the artifact archiving and retention features available on the consuming controller. Plugin-provided fingerprinting, storage, signing, and upload steps are optional integrations. Confirm their version, permissions, retention, and access controls rather than assuming a Jenkins core default.

Never include credentials, environment dumps, private configuration, or unrelated workspace files in published artifacts. Limit retention to the project's audit and recovery needs.
