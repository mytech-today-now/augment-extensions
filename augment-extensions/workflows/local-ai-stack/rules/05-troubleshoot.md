# Troubleshoot a Local Stack

Start with the first failing boundary. Preserve the current configuration and change one variable at a time.

## Client cannot reach a model

1. Confirm the application or service is installed and running.
2. Confirm the exact model ID is available to that runtime. For Ollama, inspect `ollama list`; use `ollama ps` to distinguish a model currently loaded from one merely available.
3. Confirm the client uses the intended scheme, host, port, and provider configuration. Compare with the active listener and the current product docs; do not guess a port or copy an endpoint from another machine.
4. Check process logs and host firewall policy. Do not disable the firewall or bind to all network interfaces as a troubleshooting shortcut.
5. Use a harmless synthetic prompt and record the exact component and error category, with private prompt content removed.

## Continue.dev role or config errors

- Open the configuration location from Continue's UI and confirm the installed version's current YAML schema.
- Check YAML syntax, exact provider/model IDs, `apiBase` only when needed, and role assignment. A model name in a config does not install that model.
- Check whether the model supports the requested role or tool capability. Adding a capability flag cannot create a capability absent from the model.
- Verify embedding and reranking models independently from chat. Codebase context may use an embedding model even when chat works.
- Review Continue's logs and telemetry settings without including secrets or sensitive repository content in a support report.

## ComfyUI workflow errors

Separate missing model assets, missing nodes, incompatible node versions, Python dependency errors, invalid workflow inputs, and output-directory problems. Compare a failing graph with a minimal built-in workflow. Resolve only the identified dependency from a reviewed source. Do not bulk-install dependency lists from unknown custom nodes.

If a workflow opens but output is unexpected, check node links, model selection, input files, seed/settings, and workflow revision. A successful run does not prove the workflow is safe or that it made no remote requests.

## Resource or startup failures

Check the tool-reported memory use, context settings, model format, concurrent loads, accelerator compatibility, available disk, and system logs. Smaller context, lower concurrency, or a different model may help, but measure the change on the target machine. No universal model-size or hardware rule guarantees a result.

If an update caused the issue, restore the recorded config and use the supported rollback for that specific build. Do not delete user data, model files, custom nodes, or caches without confirming what they contain and who depends on them.

For Ollama, begin with the read-only inventory before changing configuration:

```sh
ollama list
ollama ps
```
