# Hugging Face Ecosystem

## Match library to task

Transformers supports model APIs across tasks and modalities. A `pipeline` is a convenient task interface for prototyping and supported inference. `AutoTokenizer`, `AutoConfig`, and task-appropriate `AutoModel` classes provide more control. Confirm architecture, task, tokenizer, and output shape rather than assuming one repository supports every class.

Use Datasets for supported local or Hub data. Streaming can avoid downloading a complete remote dataset, but changes available operations and does not make data trusted. Validate splits, columns, provenance, and license. Keep Tokenizers padding, truncation, special tokens, overflow, and offsets explicit.

Use Accelerate when its supported placement or distributed workflow solves a real need. Device maps, launch settings, and memory behavior depend on library version and hardware. Verify on target environments and keep a small local correctness path where practical.

Use PEFT for supported methods such as adapters and LoRA. Track base and adapter IDs, revisions, configuration, tokenizer, and training lineage. Verify whether serving keeps adapters separate or merges them.

Use Diffusers for supported diffusion tasks such as image, audio, or video generation. Pipelines compose model components and schedulers; they are not a general language-model API or RAG requirement. Treat components, safety filters, and license choices as part of the task contract.

## Treat the Hub as a supply-chain input

Read model and dataset cards for intended use, limitations, evaluation, training data, license, and restrictions. A card helps with provenance but does not prove safety, accuracy, or legal suitability.

Pin revisions to immutable commit IDs. Keep `trust_remote_code` disabled unless exact repository code has been reviewed and enabling it is necessary. It can execute repository code locally. Prefer safe tensor formats where supported; treat pickle files as executable inputs. Hub scanners help but do not certify safety.

Pin compatible libraries and lock dependencies. Record artifact revisions and checksums where appropriate. Test from controlled caches or local artifacts when offline. Augx browsing and linking must not need Hub credentials, model downloads, or GPU hardware.

Use the version-matched primary links in the [module README](../README.md#primary-references); APIs and hardware support evolve.
