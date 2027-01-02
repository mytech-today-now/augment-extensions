# Elimination, Storage, and History

After containment, remove inappropriate copies from the paths that are in scope and reduce the chance of recurrence. Deleting a current-tree value does not invalidate the credential or erase every stored copy.

## Remove known inappropriate copies

Check relevant source, local configuration, documentation, examples, test data, command files, logs, traces, error reports, build arguments, build caches, package contents, images, release artifacts, deployment settings, and other copies identified by the authorized review. Scope checks to known repositories, services, environments, and artifacts. Do not expand into unrelated user data or external systems without authorization.

Use the configured scanner or another approved process to locate copies without printing their values. Remove or replace the inappropriate content, then check the same affected scope. Redaction in a dashboard does not erase an earlier log or copied artifact.

## Use approved storage and delivery

Store credentials only in a facility approved for the consuming system and threat model. Apply least privilege, named ownership, access review, audit controls, and revocation or rotation support. Prefer short-lived credentials or workload identity where supported and operationally appropriate. Keep credentials out of source, images, package layers, committed configuration, and build arguments that may be retained in logs or metadata.

Environment variables may be an approved runtime delivery mechanism, but they are not secret storage by themselves. Consider process visibility, child processes, crash reports, diagnostics, deployment metadata, and collection tools. Protect the source, scope, lifetime, and use of any approved delivery mechanism.

## Treat Git history and other copies separately

Removing a value from the current tree or rewriting Git history does not revoke it. A rewrite cannot guarantee removal from clones, caches, archives, forks, backups, logs, package mirrors, CI systems, provider systems, or screenshots. First invalidate a potentially exposed credential through the authorized response process.

History rewriting and destructive cleanup can disrupt collaborators, references, automation, and recovery. Use the repository owner's authorization and documented recovery procedure, coordinate affected users, and verify the intended repository state afterward. Keep unresolved copies visible as gaps; do not claim global erasure without evidence for each relevant system.

## Cleanup checklist

1. List the known affected source, configuration, logs, build inputs, artifacts, and external copies.
2. Invalidate a potentially exposed credential through the authorized response process.
3. Remove inappropriate copies from the checked scope and use the approved delivery facility.
4. Obtain repository-owner approval before history rewriting or destructive cleanup.
5. Record omitted clones, caches, backups, and systems as unresolved unless they were checked.

Synthetic cleanup note only. It is not a command or proof of removal:

```yaml
source_candidate: EXAMPLE_ONLY_NOT_A_SECRET
current_tree: reviewed
repository_history: requires_owner_process
external_copies: not_assessed
```
