# Maintain and Recover

Keep a small inventory of tools, models, workflows, and data paths. Update one component at a time so an integration failure has a bounded cause.

## Maintain provenance and storage

For each component, record:

- Tool name, installation method, version or build identifier, runtime environment, and update channel.
- Model ID, source, license, retrieval date, digest when available, and any customization or quantization.
- Continue model roles and endpoint, ComfyUI workflow revision, custom node sources and versions, and required input assets.
- Config backup reference, model storage location as reported by the tool, output location, and the person or policy owner responsible for each item.
- Verification evidence and limits, including GPU/CPU selection only when the tool reports it. Do not infer acceleration from a successful response.

Treat model storage, editor configuration, workflow files, custom-node dependencies, and generated media as distinct data. Check free space before adding assets. Use the product's current storage controls and avoid moving or deleting a shared model directory while any process may be using it.

## Update in a controlled order

1. Read release notes and compatibility guidance for the target version.
2. Save the working configuration and note current tool and model versions.
3. Update one component using its documented procedure. Do not combine an application update, driver update, model replacement, and custom-node upgrade in a single unexplained change.
4. Recheck startup, model inventory, the relevant Continue role, ComfyUI dependencies, listener exposure, and the known synthetic smoke task.
5. Record the result. If a failure appears, restore the last known config and follow the documented rollback path for that component.

Model updates may download a different artifact or require more storage. Record exact identifiers and digests when available. Do not assume a mutable tag always refers to identical content.

## Back up and roll back

Back up configuration with the product-supported export or a careful copy that excludes secrets from shared repositories. Keep backup access restricted. Before rollback, check compatibility among the app, model format, runtime libraries, drivers, and custom nodes. Restore the configuration and tool version as a coordinated set when required by the product documentation.

If the stack stops working, first identify the last changed component. Avoid deleting caches, model folders, virtual environments, or generated files as a generic fix. Capture useful diagnostics with prompts, source code, credentials, and private paths removed.

Example inventory fields, not a report of an installed stack:

```text
tool_version: <exact version or build>
model_id: <exact model identifier>
model_source_and_license: <reviewed source and terms>
config_backup: <approved reference or NOT CREATED>
verification: NOT VERIFIED
```

## Remove a component safely

Use the product's current uninstall procedure. Stop the relevant app or service through its supported controls, then verify what will be removed. Decide separately whether to retain models, configs, workflows, custom nodes, and generated media. Preserve shared assets and backups until the owner confirms they are no longer needed. Unlink Augx guidance separately with `augx unlink workflows/local-ai-stack`; unlinking does not remove tools or models.
