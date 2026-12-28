# Configure and Use the Stack

Configure one provider, model role, and workflow at a time. Use the current configuration reference for the installed version. The example in this module is synthetic and contains placeholders.

## Ollama as a local runtime

Ollama serves models to local clients and can also offer cloud-hosted models. The official FAQ documents a loopback default and an environment setting that can change the listening address. Inspect the actual service configuration and active listener before sending project data. Prefer loopback for a single-user setup. Do not expose a service on a LAN or internet-facing interface without an explicit need, network controls, and a reviewed authentication design.

Model names and capabilities must match the installed runtime inventory and publisher documentation. A client that can reach the Ollama endpoint still may fail if the model is absent, incompatible, overloaded, or missing the feature the client expects.

## Continue.dev with a local provider

Continue.dev is the editor-facing assistant. Its models can have different roles, including chat, autocomplete, edit, apply, embedding, and reranking. Configure only roles the selected model and Continue version support. Do not assign one model to every role by default.

The current Continue documentation describes YAML configuration at `~/.continue/config.yaml` on macOS and Linux and `%USERPROFILE%\.continue\config.yaml` on Windows. It documents `provider: ollama`, an Ollama model identifier, and an optional `apiBase` for the runtime endpoint. See the current reference and [example](../examples/continue-ollama.example.yaml); replace the model placeholders with exact installed IDs. Configuration names and schema can change, so validate against the installed extension rather than copying an old config blindly.

For each role, verify provider, endpoint, model, capability, context length, and any remote tool or context source. An Ollama-backed chat model does not prove that embeddings, autocomplete, reranking, telemetry, or every editor feature uses that same local route.

## ComfyUI for visual workflows

ComfyUI executes a graph of nodes. The graph may load models and input files, transform data, and save media. Treat the workflow, its custom nodes, dependencies, model files, and output directory as separate parts of the setup. A local ComfyUI editor may connect to a remote server or cloud workflow; confirm where computation occurs before adding private images or prompts.

Start from a built-in or reviewed workflow. Identify every non-core node and its source. Add custom nodes only from a source you trust and only after reviewing its code, dependencies, update path, and data access. Do not assume that a workflow requiring a third-party node is portable to another build.

## Connect guidance, not hidden automation

Discover and manage Augx guidance with the CLI:

```sh
augx list
augx search "local AI stack"
augx show workflows/local-ai-stack README.md
augx link workflows/local-ai-stack
augx update
```

Augx linking provides static project guidance. It does not automatically configure Continue.dev or execute ComfyUI workflows. If you adapt an Augx rule for Continue, review the resulting rule and use Continue's current documented configuration format. Keep secrets out of examples and source control.

## Confirm the route

Before real project data is used:

1. Confirm the model selected by the client and the role it serves.
2. Confirm the endpoint and whether it is local, remote, or hosted.
3. Check fallback behavior, telemetry preference, enabled context sources, and output location.
4. Use harmless synthetic input for the first request.
5. Record the test as a configuration check, not proof of performance or privacy beyond the observed path.
