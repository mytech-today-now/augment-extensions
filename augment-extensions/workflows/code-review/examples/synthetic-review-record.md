# Synthetic Code Review Record

This is a fictional example for format illustration only. The application, requirement, source path, code, reviewer, and disposition below are synthetic. They are not findings or test results from a real repository.

## Change and scope

- **Synthetic change:** add an optional owner filter to a fictional catalog screen.
- **Synthetic acceptance criterion:** when no owner is selected, the screen continues to show all records the user is otherwise allowed to view.
- **Synthetic paths reviewed:** `src/catalog/owner-filter.ts` and its caller.
- **Context:** the fictional requirement is `specs/catalog-filter.md`, section `Optional owner filter`.

## Applicable rules

- The synthetic repository requires behavior to match the cited acceptance criteria.
- No conflicting rule or special approval requirement is assumed by this example.

## Finding CR-1

- **Location:** `src/catalog/owner-filter.ts`, in the record filter callback.
- **Evidence:** the fictional diff applies `record.owner !== selectedOwner` even when `selectedOwner` is absent. Records with an owner therefore fail the filter when the optional filter is unset.
- **Impact:** users may see an empty catalog even though the acceptance criterion requires the unfiltered records to remain visible.
- **Basis:** `specs/catalog-filter.md`, section `Optional owner filter`.
- **Suggested next step:** apply the owner comparison only when an owner was selected and add a focused regression case for the unset filter.
- **Suggested impact level:** Medium, only as an example in the absence of local severity terms.
- **AI status:** proposed finding, advisory.
- **Synthetic human disposition:** a fictional qualified reviewer confirms that the described condition violates the cited criterion and records the finding as open pending a change.

## Checks and follow-up

- **Focused test command:** NOT RUN in this synthetic example.
- **Current evidence:** the example describes only the fictional diff and requirement above. It does not claim that a test, scanner, build, or other tool ran.
- **Next review:** after a change, inspect the updated filter and relevant regression evidence, then update the finding's human disposition. Evidence from the original revision is stale if the implementation changes.

## Outcome

The fictional review requests a change for CR-1. This example does not approve the change, set an exception, verify a fix, or establish a required format for other projects.
