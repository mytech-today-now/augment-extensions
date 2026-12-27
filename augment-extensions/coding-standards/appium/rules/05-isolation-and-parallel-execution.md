# 05. Isolation and Parallel Execution

An Appium case can mutate the application, device, account, server, and temporary artifacts. Assign those resources to a test or worker and restore only the state that the owner is responsible for.

## Isolate tests and test data

- Give each case or worker unique synthetic records when cases can modify shared backend data.
- Reset only the app or device state required for the next test. Do not erase unrelated device state on a shared host.
- Avoid production accounts and customer records. Use disposable test credentials and the approved secret store.
- Make setup idempotent and make cleanup safe if setup stopped partway through.
- Keep a failed case's first state and diagnostics before any cleanup changes what the test needs to inspect.
- Make tests order-independent. A case should create its required data and assert its own result rather than relying on a previous case.

## Allocate devices and sessions explicitly

Parallelization is constrained by device availability, driver features, server configuration, ports, app artifacts, and provider scheduling. Confirm the capabilities of the selected combination instead of assuming that a test runner's worker count is a safe device count.

- Allocate a distinct device or exclusive lease to each concurrent session unless the provider explicitly documents safe sharing.
- Allocate driver-specific local ports and temp locations per worker when required by that driver.
- Keep the session, device identity, test data identity, and worker identity in diagnostics without recording secrets or unnecessary personal data.
- Set concurrency from the available isolated devices and server capacity, not from CPU count alone.
- Use a lock or provider reservation when several jobs can select from the same device pool.

Make ownership visible in the runner configuration. This pseudocode names resources to allocate; it is not a provider configuration format:

```text
worker:
  session: exclusive
  device_lease: unique
  test_data_namespace: unique
  temporary_directory: unique
```

## Release resources on every path

Register teardown as soon as a session or temporary resource exists. Close sessions after assertion failures and cancellation, release provider leases, remove generated files, and return devices to a known project-owned state. If cleanup fails, report the resource and recovery action rather than silently marking the environment ready.

Do not continue a retry on a possibly contaminated device until the previous session is known to be closed and the app state is reset according to the driver and project policy.

## Keep mobile and web tests distinct

Web browser tests can cover shared web content, but they do not prove that native view hierarchies, device permissions, system UI, platform lifecycle, hardware, or hybrid context switching work. Keep each test suite's purpose and evidence label clear. Avoid duplicating every web case on devices when a smaller set of high-value end-to-end mobile flows gives stronger coverage.

Sources: [Appium server and driver responsibilities](../sources.md#appium-architecture-setup-and-compatibility), [driver setup and platform behavior](../sources.md#platform-drivers), and [contexts](../sources.md#sessions-capabilities-contexts-and-gestures).
