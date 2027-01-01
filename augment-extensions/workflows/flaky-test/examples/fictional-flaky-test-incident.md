# Fictional Intermittent Test Incident

> Fictional illustration only. All test names, revisions, environments, counts, dates, roles, issue IDs, and outcomes below are synthetic. They are not findings from this repository and set no universal policy or acceptance threshold.

## Initial observation

- **Test:** `CartRepository creates a cart with an isolated quantity`
- **Revision:** `rev-fixture-01`
- **Environment:** disposable test database image `db-fixture-16`, runtime `runtime-fixture-22`, project test runner `runner-fixture-1`
- **Execution:** CI worker pool, parallel mode, generated synthetic cart rows
- **Observed result:** 3 failures and 9 passes across 12 recorded attempts in the illustrative investigation
- **Failure symptom:** one assertion read a cart row written by another worker
- **Evidence limits:** the first report did not capture test order or worker assignment. These missing fields were marked unknown instead of inferred.
- **Artifacts:** restricted synthetic test logs and runner trace, checked for credentials and personal data before sharing

The initial classification was **suspected intermittent test failure, cause unknown**. The team did not treat later passes as proof that product behavior was safe. It kept the product-defect and shared-environment hypotheses open.

## Controlled investigation

The test owner recorded the exact command, revision, image and runtime versions, execution mode, worker assignment when available, generated fixture identifiers, each attempt outcome, and artifact references. The team compared the same revision and synthetic fixtures in isolation and under parallel execution, then examined setup and cleanup. A real customer database or production service was not used.

The observed failure correlated with two workers using the same fixed synthetic tenant identifier. A trace showed both tests updating that tenant's shared cart row. Replacing the identifier with a unique synthetic value for each test removed the collision in the controlled fixture. A separate assertion confirmed the resulting cart data remained correct.

The team recorded shared fixture state as the supported cause for this test setup. It did not infer that every intermittent failure in the suite had the same cause.

## Temporary quarantine review

The fictional project policy allowed an exception while the fixture repair was reviewed. The test owner recorded:

- **Scope:** only the named cart repository test.
- **Reason:** parallel workers could collide on the shared synthetic tenant fixture.
- **Owner:** cart test owner role.
- **Tracking item:** fictional issue `TEST-FLAKE-42`.
- **Start and review point:** 2027-01-05; review no later than 2027-01-12.
- **Removal criteria:** the unique fixture change is reviewed, the test meets the project's selected verification criteria, and ordinary reporting is restored.
- **Visibility:** the existing project runner reported a quarantined failure for the test. It was not counted as a pass, and release decisions remained with the project's authorized owner.

Those dates and controls illustrate one fictional project's decision. They are not a recommended quarantine duration. The team continued the fix and review during the exception.

## Permanent remediation and verification

The reviewed change generated a unique synthetic tenant identifier per test and cleaned up its own rows. It retained the quantity assertion and did not add retries or relax the timeout. The reviewer checked the fixture boundary and setup and teardown behavior.

On revision `rev-fixture-02`, the team recorded a project-selected verification run with the same database image and runtime, both isolated and parallel execution, test order, input generation, attempt count, and every outcome. It also ran the relevant neighboring repository tests. The outcomes met this fictional project's documented acceptance criteria. The record notes that these finite runs cover the recorded setup and do not guarantee that all future executions will pass.

## Closure

The cart test owner removed the quarantine through the project's existing process, confirmed that the test appeared in ordinary reporting, linked the verification record to `TEST-FLAKE-42`, and closed that fictional tracking item. The team retained the original failure and repair evidence and assigned monitoring to the existing suite owner. A recurrence would reopen triage under the project's normal process.

## Adaptation notes

Use the consuming project's actual test and issue identifiers, owners, evidence store, quarantine mechanism, review or expiry rules, and acceptance criteria. Remove any evidence that cannot be shared safely and mark missing or substitute evidence. Do not copy this example's counts or dates as project policy.
