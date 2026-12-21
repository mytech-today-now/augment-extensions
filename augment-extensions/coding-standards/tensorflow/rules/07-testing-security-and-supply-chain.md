# 07. Testing, security, and supply chain

## Keep ordinary tests small and CPU-capable

Test model input shapes, output structure, dtype, finite values, invalid-input errors, loss behavior, and any custom gradient contract. Test `tf.data` element specs and transformation ordering on small inline inputs. Test serialization round trips and checkpoint restoration separately from model quality.

Use tolerances that reflect dtype and algorithm. Do not require bitwise identity across devices or framework releases unless the project controls and tests that environment. If deterministic operations are required, set all relevant random seeds and check the runtime documentation. TensorFlow notes that determinism can change performance and does not stabilize latency or memory use.

Keep GPU, TPU, distributed, mixed-precision, and XLA tests as optional integration checks with explicit prerequisites. Normal pull-request tests should not require credentials, external services, model downloads, or accelerator hardware.

## Validate dependencies and artifacts

Pin TensorFlow and optional native or acceleration packages together using the project's package manager and lock file. Review transitive dependency changes, platform wheels, security advisories, licenses, and supported runtime combinations before an upgrade. Keep TensorFlow optional for components that do not use it.

Treat downloaded datasets, checkpoints, SavedModels, custom layers, and generated code as external inputs. Fetch only from an approved source, pin an immutable revision, verify a known checksum or signature, and retain provenance. Do not execute remote custom model code without review and an explicit trust boundary.

## Protect training data and logs

Keep personal, customer, and confidential data out of logs, exception messages, test snapshots, and model metadata unless the project's data policy explicitly permits it. Log aggregate diagnostics by default. Apply access controls and retention rules to datasets, checkpoints, TensorBoard events, traces, and exported models because artifacts can preserve training examples or sensitive configuration.

Use [`coding-standards/python-ml-ai`](../../python-ml-ai/README.md) for general privacy, experiment, evaluation, and supply-chain guidance. This rule adds TensorFlow-specific artifact and runtime checks; it does not replace that broader policy.
