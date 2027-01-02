# Synthetic Credential Exposure Lifecycle

This fictional scenario is for training only. The service, repository, paths, decisions, and outcomes are invented. The placeholder `EXAMPLE_ONLY_NOT_A_SECRET` is nonfunctional. No live credential or real incident is represented.

## Detection

A configured repository check reports a candidate in `src/settings.ts` for the fictional Inventory Demo service. The finding does not include the candidate value in its chat notification. The security contact records a safe path and scanner run reference in the approved incident system, then routes the item to the service owner.

## Triage and containment

The service owner cannot immediately establish whether the candidate was copied from a live service credential. The owner treats it as compromised while following the organization's response process. An authorized operator scopes the affected service and its scheduled report worker, records the containment decision, and avoids copying the value into a ticket, shell command, log, or AI prompt.

## Replacement and verification

The authorized credential owner provisions a scoped replacement through the organization's approved facility. The service owner updates the application and report worker in a planned order, checks each service using an approved non-disclosing method, and then disables the old credential. The response record points to protected evidence that the old credential is rejected and the replacement works for the intended services. It does not store either value.

## Removal and recurrence prevention

The engineering owner removes the inappropriate source copy and checks the repository paths, build input, and deployable artifact that were in scope. The owner does not wait for Git cleanup before invalidating the old credential. Any history rewrite or destructive cleanup follows the repository's authorized recovery procedure. The record notes that clones, caches, archives, forks, backups, and external systems may retain copies unless each was separately assessed.

The team adds the missed source path to its configured checks and assigns an owner and review point for the change. It records that the checks covered the named repository and artifact only. It does not claim that every possible copy has been found or erased.

## Safe placeholder example

```dotenv
DEMO_SERVICE_TOKEN=EXAMPLE_ONLY_NOT_A_SECRET
```

This line is deliberately nonfunctional. Keep it unchanged if the example is copied. Never substitute a real value.
