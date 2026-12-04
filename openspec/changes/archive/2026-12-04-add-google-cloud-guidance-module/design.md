# Design

## Identity and scope

Use the filesystem-safe canonical ID `coding-standards/google-cloud` and manifest name `google-cloud-standards`. Keep the module cross-language and platform-focused. Put `Google Cloud Services`, `GCP`, and `GCS` in supported metadata tags so every term finds the same canonical module. Explain that GCS is also commonly used for Google Cloud Storage; Cloud Storage is only one service covered by the broader module.

## Existing integration paths

Add a normal provider module under `augment-extensions/coding-standards/`. Leave the CLI and terminal manager unchanged because they discover module manifests, use the metadata tags for search, browse contained assets, and link by canonical ID. Extend the focused provider integration test and `scripts/verify-gui-package.cjs`, whose provider and requested-standard expectations are explicit. Keep package inclusion through the already packaged `augment-extensions/` tree.

## Evidence and examples

Organize six flat rules around resource and IAM boundaries; authentication and API reliability; data and network protection; resilience and recovery; infrastructure changes; and operations and cost. Use current primary Google Cloud references. Include static Terraform examples for a private Cloud Storage ingest bucket and a narrowly scoped project logging grant. Document the assumptions, ADC expectation, location and policy choices, and lack of deployment validation. Never invoke Google Cloud APIs or execute examples.

## Catalog and tracking

Update `modules.md`, the README provider guidance, and the OpenSpec coding-standards index. Regenerate `cli/MODULES.md` with the supported catalog command. Link the capability and affected files to one Beads task and keep prior checkout changes intact.
