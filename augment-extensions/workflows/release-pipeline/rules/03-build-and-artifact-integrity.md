# Build and Artifact Integrity

## Build the Candidate Deliberately

Use the repository's documented clean-build process and pinned dependency inputs. Record the source commit, configuration, toolchain, lockfile, and exact build or package check. Avoid reusing local outputs unless the repository proves they are generated from the same candidate.

Before promotion:

1. Build from the exact candidate in a clean checkout or the project's isolated CI environment.
2. Inspect generated files and package contents against the repository's intended allowlist.
3. Confirm version metadata and release notes match the candidate.
4. Compare the artifact tested by CI with the artifact proposed for publication. Use a digest or provenance record when the project supports it.
5. Verify any signature, attestation, checksum, or reproducibility requirement defined by the project.

Do not invent provenance or claim a build is reproducible without evidence. If the project does not provide a checksum or provenance mechanism, record that limitation instead of fabricating one.

## Keep Candidate States Separate

The following states require separate evidence:

| State | Evidence required |
|---|---|
| Local verification | Exact commands, candidate commit, and outputs from the developer environment |
| CI validation | Required jobs completed for the same candidate, with results and logs |
| Repository tag or release | The approved tag points to the validated commit and release assets match it |
| Registry publication | The registry reports the expected version and artifact identity |
| Deployment | The target environment reports the intended version and passes its health checks |

A successful local build is not CI approval. A tag is not proof of a registry publication. A published package is not proof that a service was deployed. Report only the states that were verified.

## Keep a Candidate Record

```text
Candidate commit: <full commit identifier>
Build inputs: <lockfile, toolchain, and documented configuration>
Required CI run: <run identity and result>
Artifact: <filename, version, and digest when supported>
Release approval: <record or pending>
Publication and deployment: <separate state for each destination>
```

- Reject mismatched commits, changed artifacts, stale metadata, or missing required evidence.
- Preserve the candidate artifact used by the successful checks.
- Rebuild after a relevant source, dependency, configuration, or generated-file change.
- Keep signing credentials and private provenance inputs outside the artifact and logs.
