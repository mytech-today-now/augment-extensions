# AI Development

Cross-language RAG and Hugging Face guidance for AI development. Canonical ID: `domain-rules/ai-development`.

## Overview

Use these rules to build and operate AI systems across languages. Pair them with project-specific language, data, security, and deployment guidance. LangChain, LlamaIndex, Haystack, and Semantic Kernel are optional; no model, provider, vector store, or hardware is prescribed.

## Contents

1. [Data loading and chunking](rules/01-data-loading-and-chunking.md): provenance, parsing, chunking, updates, and failures.
2. [Embeddings and indexes](rules/02-embeddings-and-indexes.md): models, metrics, filtering, hybrid search, and stores.
3. [Retrieval and grounded generation](rules/03-retrieval-prompting-and-grounded-generation.md): ranking, context, citations, abstention, and actions.
4. [Hugging Face ecosystem](rules/04-huggingface-ecosystem.md): Transformers, Datasets, Tokenizers, Accelerate, PEFT, Diffusers, and Hub.
5. [Fine-tuning and adaptation](rules/05-fine-tuning-and-adaptation.md): full tuning, adapters, LoRA, QLoRA, data, and reproducibility.
6. [Inference and evaluation](rules/06-inference-serving-and-evaluation.md): batching, streaming, quantization, quality, latency, and cost.
7. [Security and privacy](rules/07-security-privacy-and-reliability.md): injection, data handling, artifact trust, and recovery.
8. [Project testing and observability](rules/08-project-organization-testing-and-observability.md): boundaries, CI, traces, and operations.

The runnable local example is in [`examples/README.md`](examples/README.md). It uses teaching doubles, not Hugging Face inference or production components.

## Setup

No module software installation is required.

## Usage

Link the static rules with `augx link domain-rules/ai-development`. Search aliases include `ai-development`, `ai development`, `rag`, `retrieval-augmented-generation`, `huggingface`, `hugging face`, `transformers`, `embeddings`, `vector-store`, and `llm`.

```sh
augx search "hugging face"
augx show domain-rules/ai-development
augx validate domain-rules/ai-development
augx link domain-rules/ai-development
augx list --linked
augx unlink domain-rules/ai-development
augx gui
```

In `augx gui`, search an alias, inspect details and static assets, then manage the canonical module. Browsing and linking do not run examples, download models, require credentials, or call providers. Export and mirror use existing Augx paths.

## Baseline and limits

- The reference uses Python 3.10+ and the standard library only. It needs no network, key, download, or GPU.
- Hugging Face APIs, artifact terms, and hardware support change. Check docs matching pinned packages and revisions.
- No chunk size, model, metric, store, training method, or score is universal. The toy example abstains on zero lexical overlap, but this teaching gate proves no production quality or safety.
- Multimodal multi-vector retrieval, scale benchmarks, and production evaluation services are future work.

## Primary references

- [Transformers pipelines](https://huggingface.co/docs/transformers/main_classes/pipelines), [Auto classes](https://huggingface.co/docs/transformers/model_doc/auto), and [Datasets](https://huggingface.co/docs/datasets/en/loading)
- [Tokenizers](https://huggingface.co/docs/tokenizers/python/latest/api/reference.html), [Accelerate](https://huggingface.co/docs/accelerate/en/quicktour), [PEFT LoRA](https://huggingface.co/docs/peft/main/en/conceptual_guides/lora), and [Diffusers](https://huggingface.co/docs/diffusers/en/api/pipelines/overview)
- [Hub model cards](https://huggingface.co/docs/hub/main/en/model-cards), [pickle security](https://huggingface.co/docs/hub/en/security-pickle), and [safe serialization](https://huggingface.co/docs/hub/main/package_reference/serialization)

## Character count

The verified recursive character count is 49,843 characters.

## Version

This module is version 1.0.0. See [CHANGELOG.md](CHANGELOG.md) for the initial scope.
