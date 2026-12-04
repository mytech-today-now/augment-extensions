# Project Structure and CLI Workflow

Use this rule when inspecting a Cordova repository, changing configuration, preparing platforms, or reviewing generated files.

## Identify the workflow and sources of truth

1. Read `config.xml`, `package.json`, the package manager lockfile, scripts, CI configuration, and project documentation before changing anything.
2. Run the project's installed `cordova --version`, `cordova platform ls`, `cordova plugin ls`, and `cordova requirements` when the environment and task permit. Inspect package manifests and lockfiles as well, because a wrapper command or local CLI may differ from a global executable.
3. Establish whether the project uses the Cordova CLI workflow, a platform-centered native workflow, or a framework wrapper. Do not silently mix their sources of truth.
4. Confirm the supported platform packages, OS versions, WebView range, plugin versions, and native toolchains with the project owner or its checked-in support policy.

## Understand the project tree

- `config.xml` contains application identity and Cordova configuration. Check platform-specific preferences, plugin variables, and XML changes against the installed Cordova and platform documentation.
- `package.json` records JavaScript dependencies and often the Cordova platform and plugin specifications. Preserve unrelated scripts and dependencies when updating it.
- The lockfile records the resolved npm graph. Keep it in sync using the project's chosen package manager and CI workflow.
- `www/` is the CLI workflow's web source. Cordova copies it to generated platform locations during prepare or build. Edit the canonical source here or in the frontend build source that deliberately produces it.
- `platforms/` contains generated native projects in the CLI workflow. Prepare, platform, and plugin operations can replace generated content. Do not edit it as the durable source of a change.
- `plugins/` is the CLI staging area for plugin code. Keep maintained in-house plugins in their own source repository or project path, not as hand-edits to a generated copy.
- `merges/`, resource folders, and supported platform-specific configuration can provide intentional platform differences. Verify the current platform's documented layout and precedence before adding them.

Use the installed project CLI to inspect the local contract before changing it:

```sh
cordova --version
cordova platform ls
cordova plugin ls
cordova requirements
```

These commands report local state and prerequisites. They do not prove that the project's plugin matrix or release artifact works on every target.

## Choose version and command behavior deliberately

- Starting with Cordova CLI 12, the platform-pinning guide says `platform add` fetches the latest platform package unless the request specifies a version. For a repeatable build, use the project's approved exact or bounded version, record it in the supported project manifests, and keep the lockfile consistent.
- Treat the Cordova CLI package and platform packages such as `cordova-android` and `cordova-ios` as separate versions. Record them separately in review notes and build evidence.
- Use the command help for the installed CLI. The Cordova CLI 13.0.0 release removed `cordova serve` and `create plugin`; tutorials for older releases may describe commands or flags that no longer exist. Do not revive them without verifying the project CLI.
- Prefer the project scripts or documented package-manager command so the intended local CLI and dependency graph are used. Avoid updating a global installation as a side effect of a project change.
- `cordova prepare` updates generated platform assets and configuration. `cordova build` prepares and builds the selected platforms. `cordova run` and `cordova emulate` also deploy or launch an app and therefore need a correctly configured target.

## Set version control boundaries

Track the canonical web source, `config.xml`, platform and plugin declarations, lockfiles, app resources, custom plugin source, and documented native customizations. In the normal CLI workflow, ignore generated `platforms/`, staged `plugins/`, and installed `node_modules/` unless the project deliberately adopts a platform-centered workflow or has a reviewed exception. Check the repository's existing ignore rules before changing them.

If native changes are intentionally made under a generated platform tree, first determine whether the project has left the CLI workflow. Otherwise move the change to a supported configuration hook, resource, plugin, or source file and prove that a clean prepare recreates it.

## Review configuration effects

For each `config.xml` or package manifest edit, explain which platform consumes it, whether the CLI writes a corresponding package or generated file, and how a clean install restores the project. Inspect the resulting manifests after prepare. Keep example values, plugin variables, app identifiers, and platform preferences aligned across CI and developer builds.

## References

See [project structure](../sources.md#apache-cordova), [CLI workflow](../sources.md#apache-cordova), [platform pinning](../sources.md#apache-cordova), and the dated release references in `sources.md`, checked 2026-12-04.
