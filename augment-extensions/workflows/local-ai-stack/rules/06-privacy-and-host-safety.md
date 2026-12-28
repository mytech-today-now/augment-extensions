# Privacy and Host Safety

Local execution can reduce some data transfers, but it does not by itself guarantee privacy or security. Evaluate the full route for each prompt, file, model, tool, and output.

## Map data flows

Identify what leaves the editor or workflow: prompts, selected code, repository context, search results, embeddings, input images, metadata, logs, and generated files. Check the configured inference endpoint, telemetry, hosted fallbacks, model downloads, remote documentation sources, MCP servers, custom nodes, and editor extensions. Review the terms and data practices for any service that receives data.

Use a small data-flow record to make each destination explicit:

```text
prompt and selected files -> <provider and endpoint>
tool context -> <local files or remote source>
telemetry -> <setting and documented destination>
generated media -> <approved output location>
```

Ollama's official FAQ distinguishes local models from cloud-hosted models and documents a local-only setting for disabling its cloud features. Model downloads and application updates still use the network. Continue.dev documents anonymous telemetry controls and supports multiple provider routes; inspect every model role and context tool, not only chat. ComfyUI offers local, remote-server, and cloud paths, and its Partner Nodes can use hosted services. A local front end does not prove that the selected workflow is local.

## Limit endpoint exposure

For a single-user local runtime, prefer a loopback listener and verify the active address using the tool's current documentation and operating-system tools. Ollama documents loopback as its default and `OLLAMA_HOST` as a way to change the binding. ComfyUI's launch options and Desktop settings can also affect where a server listens. Use the address shown by the running build, not a remembered default.

Do not expose an inference endpoint or UI to a LAN or the internet without an explicit user-controlled need, an approved network design, firewall rules, suitable authentication and transport protections, and a plan to limit access. Do not assume a local inference API has authentication. Never disable host protections to make a connection work.

## Protect host data and credentials

- Use least-privilege accounts and limit tools to the files and folders they need.
- Keep API keys and passwords out of prompts, module examples, checked-in configuration, logs, and generated reports. If a hosted provider is intentionally used, store credentials using its documented secret handling.
- Review model and custom-node provenance. Custom nodes add code and dependencies; treat them as third-party software. Review source, permissions, network behavior, licenses, and update mechanisms before installation.
- Treat model output as untrusted. Review generated commands, code, links, and workflow changes before running them. Use the consuming project's existing sandbox and approval practices.
- Keep sensitive input, generated output, backups, caches, and logs within approved storage and retention rules.

## State limits honestly

If an offline or no-egress requirement matters, verify it using the organization's approved network controls and test method. A telemetry toggle, local model, localhost URL, or UI label is not that proof. Document which paths were checked, the time/version of the check, and which paths remain unverified. See [official sources](../sources.md) before relying on product-specific behavior.
