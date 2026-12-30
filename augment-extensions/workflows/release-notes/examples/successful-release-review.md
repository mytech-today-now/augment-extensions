# Successful Evidence-Backed Review

**Illustrative example only.** Lantern Notes, all names, revisions, paths, test results, versions, configuration, and artifact details below are fabricated. No real repository was inspected and no release action occurred.

## Structured inputs

| Field | Fictional value |
|---|---|
| Candidate range | `v2.3.0` through candidate revision `2f9a1c0` |
| Version source | `VERSION`, documented as authoritative in `RELEASING.md` |
| Version policy | `RELEASING.md` uses SemVer and classifies backward-compatible behavior corrections as Patch |
| Audience and format | Lantern Notes users; existing `CHANGELOG.md` headings and concise user-facing bullets |
| Required checks | Search filter unit tests, integration checks, and package build |
| Relevant export | Augx Cursor aggregate export, enabled by this fictional project's current configuration |

## Claim and check evidence

| Draft claim | Fabricated supporting evidence | Outcome |
|---|---|---|
| Search keeps the selected filter after results refresh | Reviewed diff in `src/search/filter-state.ts`, candidate revision `2f9a1c0`, and `tests/search-filter.test.ts` | Confirmed by the reviewed behavior and test |
| Existing search parameters remain compatible | Reviewed API call sites and the fictional integration suite | No incompatible public contract change found in the reviewed range |

| Required check | Fictional candidate result |
|---|---|
| Search filter unit tests | PASS on candidate `2f9a1c0` |
| Integration checks | PASS on candidate `2f9a1c0` |
| Package build | PASS on candidate `2f9a1c0` |

## Version proposal

```text
Authoritative source and current value: VERSION, 2.3.0
Documented policy: RELEASING.md, SemVer; backward-compatible corrections use Patch
Proposed category or value: Patch, proposed 2.3.1
Compatibility evidence: reviewed search state change retains the existing request contract
Rationale and uncertainty: behavior correction; no incompatible public change found in this reviewed range
Owner decision: pending
```

This is a proposal, not a version file edit or an approved version.

## Export artifact review

The fictional repository configuration names Cursor as a relevant aggregate export target. The maintainer checks the installed Augx CLI and current project settings, then uses the documented preview:

```sh
augx export --target cursor --dry-run
```

Illustrative preview result: PASS, the configured output resolves to `.cursor/rules/augx.mdc` and reports no ownership conflict. The preview did not write the export. After an authorized artifact-generation step, the fictional reviewer checks the generated banner's supported source hash against the candidate source and reviews the output diff against the configured module set. The export contains static rule content, not this release note or live task data.

## Release-note draft

### Fixed

- Search now keeps your selected filter when results refresh.

## Human review status

`READY FOR OWNER REVIEW`. The claim, candidate checks, version rationale, and relevant export evidence are recorded. The authorized release owner has not yet approved the draft, version, canonical changelog edit, artifact write, tag, publication, or deployment.
