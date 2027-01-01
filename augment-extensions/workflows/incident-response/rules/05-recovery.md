# Recover and Validate

## Stage 6: Restore deliberately

Recovery requires an authorized plan from the owners designated by local policy. Confirm the intended recovery scope, dependencies, restoration source, validation criteria, approvals, and communication route before changing service state.

Where the environment supports it, restore in stages. Before broader access or automation resumes:

- Verify system and data integrity against trusted references or locally defined checks.
- Review agent-produced, attacker-controlled, or otherwise untrusted changes before accepting or replaying them.
- Confirm that the cause and known persistence were addressed and that required access boundaries are in place.
- Check important service behavior and dependencies using approved procedures.
- Decide what appropriate observation or monitoring is available after restoration.

Treat rollback and external side effects as case-specific. A rollback may not retract a message, undo a transaction, remove downstream copies, or restore lost data. Do not promise reversibility.

Record what was restored, by whom, when, under what approval, what was validated, what remains uncertain, and any residual impact. Before restoring access or resuming affected automation, obtain required approvals and state any conditions or stop criteria set by the local owner.

If validation fails or new evidence indicates continuing impact, stop the planned expansion where authorized, record the result, and return the decision to the responsible incident owner.
