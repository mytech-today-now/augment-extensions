# Fictional Flaky Test Triage Record

> Fictional illustration only. The test, service, revisions, roles, environment, attempts, artifacts, and decisions are invented. No test was run and no cause is established.

## Summary

- **Test:** checkout confirmation for a synthetic order
- **Initial observation:** one run timed out waiting for the confirmation heading
- **Later observation:** a diagnostic rerun showed the heading within the expected wait
- **Classification:** unresolved intermittent failure; product, test timing, and environment causes remain possible
- **Owner:** fictional checkout suite maintainer
- **Tracking reference:** replace with a real project record before use

## Evidence to compare

| Field | First attempt | Diagnostic rerun |
|---|---|---|
| Revision and environment | Record exact values | Record exact values |
| Browser and worker | Record version, shard, and order | Record version, shard, and order |
| Synthetic data key | Record the isolated run key | Use a fresh key unless comparing controlled state |
| Observed state | Confirmation heading absent at timeout | Confirmation heading appeared within the wait |
| Artifacts | Sanitized trace and relevant request timing, if available | Matching sanitized evidence, if available |
| Cleanup | Record success or recovery need | Record success or recovery need |

The mismatch between attempts justifies investigation but does not establish that the test is flaky or that the product is healthy. Compare request timing, browser console, environment load, and test isolation under controlled conditions. Preserve missing artifacts and uncontrolled conditions as evidence limits.

## Temporary control and exit

If local policy permits a quarantine, record the real owner, issue, affected gate, compensating coverage, review date, and explicit removal condition. Do not hide the first failure or present a retry pass as a reliable result. Remove the temporary state after the cause is corrected and the project-defined verification succeeds, or after an owner records a justified retirement decision.
