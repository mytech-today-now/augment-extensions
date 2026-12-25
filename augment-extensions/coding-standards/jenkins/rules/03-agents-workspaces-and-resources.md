# Agents, Workspaces, and Resources

## Keep routine builds off the controller

Jenkins recommends running builds on agents rather than the built-in node. Build code, tests, package hooks, and pull-request scripts run with the operating-system access of their agent process. Do not route routine work to the controller just because `agent any` is concise. Ask the controller owner to configure an eligible agent and, where supported by the environment, to reserve zero executors on the built-in node.

Use labels that describe a maintained capability such as operating system, architecture, or a toolchain. Do not use an arbitrary parameter as a label. A label is a scheduling request, not proof that an agent is isolated or safe for untrusted code.

## Isolate agents and workspaces

Choose an agent model that fits the repository's trust levels. Public pull requests, separate tenants, and privileged release jobs may require ephemeral agents or other isolation. Do not share a writable cache, Docker socket, credentials directory, workspace, or process namespace across trusted and untrusted builds without an explicit security design.

Do not assume concurrent builds have exclusive access to a static workspace. Use isolated workspaces or a documented locking mechanism when tools write shared paths. A resource-locking step may require an optional plugin. Avoid sharing persistent agent home directories with less trusted jobs.

Clean generated files and temporary credentials at the boundary that created them, including failed and aborted paths. Prefer disposable agents for hostile or high-risk workloads. If cleanup depends on an installed plugin or external runner, name that dependency and keep the cleanup path tested.

## Bound time and resource use

Set finite time limits for network operations, tests, approvals, and deployment steps. Configure retries only for transient failures and keep the attempt count bounded. A retry must not duplicate a charge, release, deployment, migration, or other non-idempotent action.

Limit executors, matrix width, parallel branches, memory, disk, and downloaded data to the capacity of the selected agents. Use project measurements to justify parallelism. More concurrent work can increase queue time or exhaust shared infrastructure.

When supported by the installed Pipeline plugins, choose an explicit concurrent-build policy. Abort a previous run only when its work can be safely cancelled and the newest commit fully supersedes it. Otherwise queue or serialize the work using a documented policy.

## Use stable tool environments

Select an agent image or managed tool installation that the project owns. Pin meaningful tool versions and report them with build results. A container label alone does not make an image immutable. Where the platform supports it, use an image digest and refresh it through controlled updates.
