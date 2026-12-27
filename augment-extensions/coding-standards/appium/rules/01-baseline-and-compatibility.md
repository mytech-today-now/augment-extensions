# 01. Baseline, Compatibility, and Setup

Use this rule before selecting an Appium client, server, driver, or target platform. Appium components can change independently, so a successful installation does not establish that the complete combination is supported.

## Record the actual project matrix

Before changing automation, identify the versions and ownership boundaries the consuming project uses:

- Appium server version and how it is installed or started.
- Client library, language runtime, dependency lock, and client test runner.
- Driver name, exact driver version, supported automation modes, and driver dependencies.
- Operating system, SDKs, build tools, emulator or simulator image, and device model or OS version.
- Provider or device farm, if used, including its supported Appium versions and capability contract.
- Application build, package identity, test data, and the way the Appium host receives the app artifact.

Check the current Appium requirements and driver documentation for the chosen versions. Keep a compatibility table near the project configuration or CI definition so upgrades can update the server, client, driver, and platform assumptions together.

## Keep Appium responsibilities separate

The client sends protocol commands. The Appium server brokers sessions. A selected driver implements platform automation and may require extra tools. The operating system and device provide the final behavior. A provider may add another layer of accepted capabilities and resource allocation.

- Do not infer driver support from the Appium server version alone.
- Do not infer that an Appium client exposes every command implemented by a driver.
- Do not infer that a driver supports every Appium command on every OS version.
- Check provider-specific capability names and data handling in that provider's documentation.
- Treat server, client, driver, SDK, device image, and application upgrades as separate changes with an explicit compatibility review.

Appium's server installation does not include automation drivers. Select a driver from the official driver catalog, then follow that driver's prerequisites and install or project-management guidance. Use a project lock or an approved extension-management process for repeatable environments. Avoid relying on a developer's globally installed extension state without recording it.

## Keep configuration reproducible

- Store the chosen client and runner versions in the consuming project's normal dependency manifest and lockfile.
- Record the server and driver versions in the environment setup used by local development and CI.
- Keep environment-specific device IDs, host names, app paths, credentials, and provider tokens out of reusable examples and committed configuration.
- Use separate local, CI, and provider configuration where their host paths or capability contracts differ.
- Keep secrets in the project's secret manager or protected environment injection path. Never place a provider token in a capability JSON file committed to source control.

Appium capabilities combine W3C standard values and Appium or driver extensions. Use the current `appium:` prefix rules and check exact option names against the selected server and driver. Do not copy a capability from an old tutorial without confirming that it is still supported.

Keep a review record in the consuming project using its normal configuration format. For example, a non-executable checklist can look like this:

```text
server = <project-managed Appium version>
client = <package name, version, and runtime>
driver = <driver name and version>
platform = <OS or simulator image and version>
target = <device class or provider capability set>
```

## Protect the server boundary

An Appium server can control devices and run driver features with host privileges. Do not expose it to an untrusted network or enable insecure features broadly to make a test pass. Check the selected server version's bind address, authentication or network boundary, allowed insecure features, and remote app URL policy. The server's current security documentation and driver security documentation are authoritative.

## Checklist

Before a project change:

1. Record the exact client, server, driver, platform, and device versions.
2. Verify the combination in current first-party documentation.
3. Identify which component owns each proposed capability or command.
4. Make local and CI setup deterministic without embedding secrets or workstation paths.
5. Confirm the server is reachable only from the intended trusted clients.

Sources: [Appium architecture and clients](../sources.md#appium-architecture-setup-and-compatibility), [drivers](../sources.md#appium-architecture-setup-and-compatibility), and [server security](../sources.md#sessions-capabilities-contexts-and-gestures).
