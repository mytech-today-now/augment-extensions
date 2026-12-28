# Choose a Local AI Stack

Choose tools by workload and data path. Do not start with a model name or assume that one runtime serves every task.

## Define the work

Record what the user needs:

- **Coding assistance:** chat, code edits, tool use, inline completion, repository search, or some combination. These may use different models and context providers.
- **Text generation or embeddings:** identify whether the client needs chat, completion, vector embeddings, or ranking. Model support for one role does not prove it supports another.
- **Visual generation:** identify the media type, workflow graph, input assets, model weights, custom nodes, and output location.
- **Offline operation:** state whether the requirement is no hosted inference, no network traffic, or a truly disconnected host. They are different acceptance conditions.

Keep ComfyUI's visual node-graph work separate from Ollama's local model runtime and Continue.dev's editor integration. A stack may use one of these tools or connect several components, but each connection needs its own compatibility and data-flow check.

## Check constraints before choosing

For the selected tool, model, and version, verify from current official documentation and the model publisher:

1. Supported operating system, processor, accelerator, driver, runtime, and required software versions.
2. Available memory and storage, including model weights, context, temporary files, Python environments, custom nodes, and generated output.
3. Model capabilities, quantization or format, context requirements, license, permitted use, source, and update history.
4. Whether required client features are supported, such as Continue model roles or ComfyUI workflow nodes.
5. Which components run locally and which may use a cloud provider, external model registry, telemetry service, remote MCP server, or other network dependency.

Do not infer performance, compatibility, or privacy from parameter count, a product name, a sample configuration, or a device's advertised memory. Run a small user-controlled evaluation with representative but non-sensitive input before relying on the stack.

## Select a route

| Need | Candidate route | Verify |
| --- | --- | --- |
| Local text or embedding model | Ollama or another supported local runtime | Exact model ID, task capability, installed state, runtime endpoint, license, and data path |
| Editor chat or completion | Continue.dev configured with a local provider such as Ollama | Editor extension version, each configured role, local endpoint, model capability, telemetry and context behavior |
| Image or other visual node graph | Local ComfyUI build | Model and input files, custom node sources, Python dependencies, bind address, output path, and whether any node calls a hosted service |
| Strict offline work | A deliberately isolated setup with approved local components | Network policy, model availability, editor telemetry, updates, extensions, context tools, and measured egress under the organization's process |

If the local option cannot meet a requirement, pause and get approval before choosing a hosted route. Do not enable a cloud fallback silently.

## Keep an evidence record

Use the [stack record template](../examples/synthetic-stack-record.md) to record the intended route, selected versions, model source and license, data destinations, and verification status. Write `NOT VERIFIED` when evidence is missing. The record is an aid, not a compatibility guarantee.

Example planning record, with placeholders only:

```text
workload: <specific task>
runtime: <local tool or explicitly approved hosted route>
model_id: <exact ID after capability and license review>
offline_condition: <measurable requirement>
evidence: NOT VERIFIED
```
