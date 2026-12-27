# 06. Diagnostics, Privacy, Performance, and CI

Collect enough information to identify which layer failed, while treating screenshots, page source, device logs, recordings, and app data as potentially sensitive.

## Capture bounded failure evidence

For a failure, capture only the artifacts the project has approved, such as:

- Test name, worker, session outcome, and redacted client exception.
- Appium server and driver version plus a bounded section of relevant server logs.
- Screenshot or page source when it helps identify the visible or accessible state.
- App build identifier, platform and OS version, device class, driver, and client versions.
- A short event timeline with the last successful action and the timed-out condition.

Set retention and access controls for artifacts in CI and device clouds. Redact tokens, personal data, account values, notification contents, and customer records. Do not dump full page source or screen recordings by default when a smaller artifact is sufficient. Keep artifact collection from changing the app behavior or masking the original failure.

Use an explicit artifact allowlist in the project's own CI syntax. For example:

```text
failure_artifacts:
  include: [redacted_server_log, screenshot, test_timeline]
  exclude: [credentials, customer_records, full_device_recording]
  retention: <approved_project_period>
```

## Secure the Appium host and client configuration

Appium server security options are controlled by the server host. Review the current server security guide and each driver's insecure feature list before enabling remote features. Do not expose an Appium server to the public Internet. Verify network binding rather than assuming it is loopback-only. Keep provider credentials out of capabilities, console output, screenshots, and committed environment files.

Use trusted app artifact sources. If the server downloads an app from a URL, apply the host's approved URL rules and verify redirects and artifact provenance. A URL or path accepted by one provider is not necessarily supported by another.

## Measure the right thing

Appium end-to-end duration includes some combination of client scheduling, network transport, server processing, driver commands, OS/device work, and app behavior. Report it as an end-to-end measurement unless instrumentation separates those contributors. For application performance claims, use the platform and app profiling tools appropriate to the target and correlate them with automation timestamps.

- Use stable checkpoints and warm or cold start definitions that match the question.
- Record device class, OS, build, network, and app state with timing results.
- Separate functional test duration from performance measurement and avoid tight thresholds on shared devices without an evidence-based baseline.
- Use the same workload and resource conditions when comparing builds.

## Make CI runs reproducible and honest

- Pin or record the resolved client, server, driver, SDK, OS image, app build, and provider capability set.
- Verify test app installation, device reservation, and server readiness before allocating a long test job.
- Limit concurrency to allocated devices and per-worker resources.
- Preserve first-failure evidence and identify retries separately.
- Report which OS, device class, context, accessibility audit, and provider were checked. Do not imply that a simulated or emulated run proves every physical-device behavior.
- Keep secret values in protected CI variables and restrict who can read device artifacts.

Sources: [Appium server security](../sources.md#sessions-capabilities-contexts-and-gestures), [server arguments](../sources.md#sessions-capabilities-contexts-and-gestures), [Appium architecture](../sources.md#appium-architecture-setup-and-compatibility), and [platform accessibility](../sources.md#protocol-and-platform-accessibility).
