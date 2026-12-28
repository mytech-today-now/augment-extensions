# Install and Verify Tools

Use current official installation instructions for the exact operating system and hardware. Treat tool installation, model download, and service startup as separate steps with separate effects.

## Obtain the tool

- **Ollama:** use the official download and quickstart instructions. Check the installed application or CLI version. A working runtime does not imply that a model is present.
- **Continue.dev:** install the editor extension through its supported editor distribution path. Record the extension version and open the configuration editor provided by Continue before changing settings.
- **ComfyUI:** choose a supported Comfy Desktop, portable, or manual installation path from the official documentation. These paths can use different Python, PyTorch, driver, and update arrangements. Confirm which build and environment the editor starts.

Avoid commands copied from forum posts, unreviewed installers, and instructions that disable host protections. Use elevated permissions only when the official procedure requires them and the host policy allows them.

## Obtain models separately

Before downloading model files:

1. Find the model from the runtime's or publisher's official catalog and verify the exact repository and model identifier.
2. Read the model card, license, supported formats, hardware needs, and known restrictions. A runtime accepting a model does not grant rights to use or redistribute it.
3. Confirm storage and backup capacity. Large model files, ComfyUI assets, and generated media can consume substantial disk space.
4. Start the download only as an explicit user action. Record the model ID, source, license, version or digest when available, and retrieval date.

## Verify each layer

Use the tool's current version screen or documented version command. Then verify each state independently:

- **Ollama:** `ollama list` shows models available to that runtime. `ollama ps` reports models currently loaded. An installed model and a running service are different states. Check the exact name and capability from the model documentation before using it for chat, completion, or embeddings.
- **Continue.dev:** confirm the extension is enabled, the config is accepted, and the selected model is assigned to the intended role. Use a harmless synthetic prompt. Check that the selected provider is the one expected for that role.
- **ComfyUI:** start only the intended local build, use the address the application reports, and verify that the workflow's referenced model files and required nodes are present. Use a minimal, reviewed workflow and a disposable output location for the first run.

Do not treat a successful download, open UI, or model list as proof of inference, hardware acceleration, all workflow nodes, offline behavior, or private data handling. Record what was actually observed and what remains unverified.

The following read-only inventory commands do not download a model:

```sh
ollama list
ollama ps
```

## Preserve host state

Before changing existing configuration, save a copy through the tool's supported export or backup process. Record whether the tool is configured to start at login and what files it created. Do not overwrite shared model directories, global environment variables, firewall settings, editor profiles, or existing user configuration without a reviewed plan.
