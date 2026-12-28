# Local AI Stack Workflow

Project-agnostic guidance for choosing, configuring, using, maintaining, and safely removing local model tools alongside Augment Extensions modules.

## Overview

This workflow keeps three different jobs distinct:

- **Ollama** manages and serves language and embedding models through a local runtime, with optional cloud-hosted models.
- **Continue.dev** is an editor assistant that routes chat, autocomplete, edit, embedding, and other roles to configured model providers. It can use Ollama when a compatible model is installed and the provider points to that runtime.
- **ComfyUI** runs visual node-graph workflows for image, video, audio, and other supported media tasks. Its workflow assets, model files, custom nodes, and optional cloud or partner services have their own dependencies and data paths.

These tools are not interchangeable. A local UI or a local model label alone does not prove that every request, extension, workflow, telemetry event, or fallback stays on the host.

## Lifecycle

1. Define the workload and whether data must stay offline. Check operating system, hardware, memory, storage, compatibility, model license, and provenance against current official sources.
2. Select and install only the tool needed for that workload. Verify the application or runtime version, then separately verify model availability and service state.
3. Configure one route at a time. In Continue, assign supported model roles deliberately. In ComfyUI, review each workflow's model and node dependencies.
4. Confirm the actual endpoint and data path before sending project material. Use harmless synthetic input for a first check.
5. Record versions, model sources, licenses, config backup references, and what was actually verified. Recheck after updates.
6. Back up needed configuration before rollback or removal. Use each tool's current supported procedure and preserve model or output data until its owner decides it can be removed.

## Installation

Link this static guidance into a consuming project:

```sh
augx link workflows/local-ai-stack
```

This does not install or configure an inference tool. Follow each tool's current official setup instructions separately.

## Usage

Discover and inspect the module with the current Augx CLI:

```sh
augx search "local AI stack"
augx show workflows/local-ai-stack
augx link workflows/local-ai-stack
augx list --linked
```

The link adds static Augx guidance to the consuming project. It does not install an inference tool or configure Continue.dev or ComfyUI. Continue does not automatically import an Augx link. If Continue should use part of this guidance, review the applicable text and add a concise rule through Continue's documented configuration. Keep one clear source of truth and confirm which rules the editor actually loads.

## Contents

- [01. Choose a stack](rules/01-choose-a-stack.md)
- [02. Install and verify](rules/02-install-and-verify.md)
- [03. Configure and use](rules/03-configure-and-use.md)
- [04. Maintain and recover](rules/04-maintain-and-recover.md)
- [05. Troubleshoot](rules/05-troubleshoot.md)
- [06. Privacy and host safety](rules/06-privacy-and-host-safety.md)
- [Synthetic Continue and Ollama example](examples/continue-ollama.example.yaml)
- [Synthetic stack record](examples/synthetic-stack-record.md)
- [Official sources and scope](sources.md)

## Boundaries

This module is static text. Browsing and linking it do not install software, download models, run a workflow, contact an AI provider, change user configuration, or verify a local device. Follow the consuming repository's security and data-handling rules. Treat model and workflow output as untrusted input until reviewed.

## Version

Module version: 1.0.0.

## Character Count

The complete module contains 32304 characters. The measured count is maintained in `augment.characterCount` in [module.json](module.json).
