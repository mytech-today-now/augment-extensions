# Proposal

## Why

Teams need a repeatable way to assess cloud configuration risks across accounts, projects, subscriptions, and resources. A provider-neutral workflow can make evidence, ownership, risk decisions, and safe remediation explicit without claiming compliance or authorizing live changes.

## What Changes

- Add static guidance for authorized inventory, versioned policy assessment, evidence-backed findings, risk prioritization, exceptions, owner routing, approved remediation, verification, and drift review.
- Include reusable finding and exception records plus a synthetic lifecycle example without real account identifiers, credentials, or production commands.
- Integrate the module through canonical discovery, GUI asset metadata, focused source tests, maintained and generated catalogs, and the packaged consumer verifier.
- Preserve generic Augx GUI behavior. Do not add cloud scans, provider integrations, resource changes, credentials, dependencies, or compliance claims.

## Capabilities

### New Capabilities

- `workflows/cloud-security-posture`: Static guidance for continuous assessment and controlled remediation of cloud configuration risks, excessive permissions, and unintended public exposure.

### Modified Capabilities

None.

## Impact

The change adds content under `augment-extensions/workflows/cloud-security-posture/` and updates the relevant module indexes, focused integration coverage, packaged GUI verifier, OpenSpec records, Beads tracking when available, and coordination manifest. It does not change CLI APIs, GUI implementation, dependencies, provider configuration, or consuming cloud environments.
