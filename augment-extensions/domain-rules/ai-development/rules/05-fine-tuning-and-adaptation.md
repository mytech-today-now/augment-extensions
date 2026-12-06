# Fine-Tuning and Adaptation

## Confirm the cause

Start from a reproducible model or RAG baseline. Classify failures as missing knowledge, retrieval, prompt or tool contract, output format, capability, or latency. Update authorized source data and retrieval when knowledge must stay current or attributable. Fine-tuning is not a substitute for a correct knowledge source.

Define target behavior, success measure, regressions, and held-out evaluation before training. Compare on the same data and inference settings. Use human review for consequential output; aggregate metrics can hide rare failures.

## Choose a method

- Full fine-tuning changes more parameters and supports broad adaptation, with greater compute, storage, data, and operations costs.
- Adapters and LoRA update fewer parameters and can reduce training work and artifact size, but still need suitable data, evaluation, base compatibility, and serving support.
- QLoRA combines a quantized base with trainable low-rank adaptation in supported stacks. Formats, kernels, memory, and hardware vary. Verify exact versions and target devices.
- Prompting, retrieval, a task head, or distillation may fit better. Compare quality, latency, cost, privacy, and maintenance.

An adapter may be separate or merged into a compatible base. That changes artifact management, loading, and memory. Measure the serving path instead of assuming training efficiency guarantees inference efficiency.

## Prepare data without leakage

Check authority, license, consent, sensitive fields, duplication, labels, and format. Keep a versioned manifest of source snapshots, filters, and permitted checksums.

Split by the unit that prevents leakage, such as customer, document, conversation, time, or source family. Keep near-duplicates and chunks from one source together. Do not use final test data for prompt, hyperparameter, or checkpoint selection.

Validate task templates, truncation, padding, masks, labels, and loss masking with small fixtures. Keep private and evaluation-only content out of logs, checkpoints, and public cards.

## Make runs reproducible

Record immutable base and tokenizer revisions, adapter or quantization settings, data snapshot and license, versions, seed, hardware, command, evaluation, and artifact digest. Checkpoint to a controlled location with explicit retention. Do not overwrite the only known-good model on failure.

Run safety, privacy, license, regression, and task evaluations before release. Document intended use, limits, lineage, and results in the model card. Training completion is not deployment approval.
