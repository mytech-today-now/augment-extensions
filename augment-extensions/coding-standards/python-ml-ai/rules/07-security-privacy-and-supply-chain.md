# Security, privacy, and supply chain

## Protect data and credentials

- Collect and retain only the data the task needs. Classify personal, health, financial, customer, and confidential fields before training, evaluation, prompt construction, and telemetry.
- Apply access controls and approved retention to raw datasets, feature stores, checkpoints, embeddings, prompts, completions, and experiment artifacts. Deleting a source row does not automatically remove derived artifacts.
- Keep credentials in an approved secret store and pass them only to the component that needs them. Do not put secrets in notebooks, code, model metadata, prompts, command-line histories, fixtures, or logs.
- Redact logs by allowlist. Avoid logging entire inputs or completions. If examples are needed for quality review, define access, consent, retention, and removal processes.
- Check dataset, model, tokenizer, code, and generated-content licenses and usage terms. Record the source and license evidence. Do not assume a public download grants production or redistribution rights.

## Treat artifacts and remote code as executable inputs

Verify model and dataset sources, expected hashes or signatures, immutable revisions, and provenance before use. Pin dependency and model revisions where supported. Store artifacts with access controls and scan downloaded files according to the project's supply-chain policy.

Do not load untrusted Python pickle data or pickle-based model artifacts. scikit-learn documents that pickle, joblib, and cloudpickle loading can execute arbitrary code; its persistence guide discusses alternatives such as ONNX and skops.io with their own limits. For PyTorch, prefer state dictionaries and consult the serialization documentation for the pinned version. As checked on 2026-12-07, PyTorch documents a `weights_only` default change beginning in version 2.6, while also noting that restricted loading does not prevent every denial-of-service or memory safety risk. Do not weaken safe loading to make an unknown checkpoint load.

For a PyTorch release that supports the option, explicit restricted loading can be part of the boundary, followed by shape and resource validation:

```python
checkpoint = torch.load(path, map_location="cpu", weights_only=True)
model.load_state_dict(checkpoint["model_state_dict"])
```

This does not establish artifact provenance or protect against every resource-exhaustion risk. Verify the behavior for the pinned PyTorch release before using the snippet.

Avoid enabling `trust_remote_code` or equivalent remote model-code execution by default. Hugging Face Transformers documents that this option loads arbitrary code. If a project genuinely requires external code, review it, pin an immutable source revision, constrain runtime permissions and network access, and document the approval.

## Secure the LLM tool boundary

Treat prompts, retrieved passages, model outputs, tool results, and memory as untrusted. Prompt injection cannot be solved by a delimiter or system prompt alone. Enforce authorization, allowed operations, path and query constraints, output validation, rate limits, and human approval in application code. Keep model-facing tools read-only and narrow unless a reviewed use case requires more.

Do not place secrets or unrelated private context in a prompt. Enforce tenant and document access before retrieval. Protect vector indexes against cross-tenant retrieval and poisoning. Apply privacy review, retention, and deletion policies to embeddings and provider logs. Use approved provider settings and data-processing terms for the information sent.

## References checked 2026-12-07

- [scikit-learn model persistence and security](https://scikit-learn.org/stable/model_persistence.html)
- [PyTorch serialization semantics](https://docs.pytorch.org/docs/stable/notes/serialization.html)
- [Hugging Face Transformers model structure and remote code checks](https://huggingface.co/docs/transformers/modeling_rules)
- [OWASP GenAI prompt injection](https://genai.owasp.org/llm2026/llm012026-prompt-injection/)
