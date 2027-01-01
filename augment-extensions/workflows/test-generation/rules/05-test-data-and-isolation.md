# Test Data and Isolation

Tests should be behavior-focused, independently runnable, and isolated from unrelated cases and external state. Keep setup, action, and expected result clear so failures can be understood and reproduced.

## Prepare an Isolated Case

1. Use synthetic data or approved data handled under local policy.
2. Create only the temporary state the case needs in an approved location.
3. Control or record nondeterministic inputs that affect the result.
4. Restore settings and remove temporary state on success and failure.

```text
setup: create a unique synthetic fixture in a disposable location
action: exercise the documented behavior with controlled inputs
cleanup: remove the fixture and restore changed state in a finally path
```

## Use Safe, Representative Data

Use synthetic data by default. Use real or sensitive data only when it is approved for that purpose and handled under the consuming project's access, privacy, retention, and redaction policies. Keep secrets out of fixtures, logs, snapshots, and generated cases.

Use a disposable or otherwise approved environment for tests that could change files, accounts, services, money, or other external state. Follow project authorization requirements before running potentially destructive, costly, or irreversible cases.

## Control Nondeterminism

When it affects the behavior, control or record clocks, randomness, locale, time zone, concurrency, ordering, environment configuration, and dependency versions. Keep generated test data within the declared domain and bounds. A seed or replayable input helps explain property-based failures.

Do not rely on arbitrary delays when the project offers an observable completion signal. Avoid order dependence and shared mutable state unless the test is specifically checking that behavior.

## Clean Up Reliably

Create temporary resources inside the project's approved test locations. Restore changed settings, close handles and connections, remove disposable data, and clean up on both success and failure. Follow the [integration rule](03-integration-tests.md) when a boundary cannot be reset safely.
