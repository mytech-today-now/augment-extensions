# 5. Targeting, Execution, and Recovery

Ansible can make changes to many hosts concurrently. Make the target set, privilege, sequence, and recovery behavior explicit before running an automation change. See [idempotency and command tasks](04-idempotency-and-command-tasks.md) and [secrets, security, and provenance](06-secrets-security-and-provenance.md).

## Target hosts intentionally

- Organize inventory groups around meaningful environment and operational roles. Keep production and non-production inventory sources distinct when that reduces the chance of an accidental target.
- Use narrow host patterns for high-impact changes. Review the resolved hosts with inventory inspection and playbook listing commands before an approved run.
- Use `--limit` as an additional scope control, not as a replacement for correct inventory design or authorization.
- Treat dynamic inventory plugins as executable dependencies. Use only approved sources, inspect their configuration, and verify the resulting host set.
- Keep inventory credentials outside source control. Avoid embedding secrets or private endpoints in examples and shared inventory files.

## Control privilege and concurrency

- Request privilege escalation at the narrowest scope that can complete the task. Prefer task or block `become` where only some operations require it; document the target user and reason.
- Review the effect of `forks`, strategy plugins, `serial`, `throttle`, `run_once`, and delegation. Parallel work can race against shared resources even when each task is individually idempotent.
- Use `serial` or another supported batching control for staged changes when the service or recovery plan requires limited concurrency. Define what happens if a batch fails before allowing later batches to continue.
- Set transport and connection timeouts based on the environment's latency and failure model. Do not confuse a connection timeout with a task deadline or a bounded retry policy.
- Keep task ordering visible. Ansible normally advances through tasks across the selected hosts according to the play strategy, while delegation and alternative strategies can change the effective order.

## Understand handlers and partial failure

- A handler normally runs after notified tasks complete their section of the play, and a handler runs once even if several tasks notify it. Keep notifications tied to the state change that requires the action.
- A task failure can prevent a notified handler from running on that host. Do not assume a configuration change and its restart or reload form one transaction. Use the project's documented handler policy and recovery procedure.
- Use `block`, `rescue`, and `always` to make expected recovery and cleanup visible. Rescue only failures that have a safe and meaningful response; report the original failure and preserve enough evidence for diagnosis.
- A rescued failure can change play result semantics. Do not mark a failed deployment successful merely because a rescue task ran. Verify state after recovery and decide whether the job should still fail.
- `always` is a control-flow section, not a guarantee that remote cleanup succeeds after connection loss, controller termination, or other unreachable conditions.

## Bound retries and recovery

- Use `until`, `retries`, and `delay` for transient conditions with a clear success predicate and a bounded wait. Avoid repeating operations that create duplicate resources or irreversible effects.
- Use asynchronous execution and polling only when the task and connection behavior require it. State how the job observes completion and handles a timeout or controller interruption.
- Define safe checkpoints and recovery steps for operations that can partially succeed across hosts. For a rollout, know which batch was changed, which hosts were skipped, and which handlers ran before retrying.
- Do not rely on `ignore_errors` or `ignore_unreachable` as a recovery strategy. Use a documented error policy and surface unresolved hosts.

```yaml
- name: Apply a staged change to a small host batch
  hosts: application_nodes
  serial: 2
  become: true
  tasks:
    - name: Apply the project-approved change
      ansible.builtin.service:
        name: example-service
        state: started
```

The target group, privilege, batch size, and service name need project review. This snippet is not a deployment authorization.

The example playbook uses a reserved inventory name, a narrow group, explicit privilege, and `serial: 1` for illustration. It is not an approved deployment plan.
