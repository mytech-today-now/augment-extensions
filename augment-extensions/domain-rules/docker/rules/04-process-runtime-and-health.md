# Process, Runtime, and Health

Design the image around the application's foreground process and the runtime contract it needs. Docker provides a process, filesystem, network, and resource boundary. It does not make an application resilient or replace application-level shutdown and readiness behavior.

## Startup and shutdown

- Run the primary service in the foreground. Use an exec-form `ENTRYPOINT` for a stable executable and exec-form `CMD` for overridable defaults where that matches the application.
- If an entrypoint script performs setup, use strict error handling and replace the shell with the service process using `exec`. If the process tree needs child reaping or signal forwarding, select and validate an appropriate init process or wrapper.
- Handle termination signals in the application and stop accepting work before draining or closing resources. Choose a stop timeout that fits the workload and deployment platform.
- Do not start unrelated daemons in one container just to simplify deployment. Keep process supervision and service composition explicit.

## Health checks and readiness

- Add a health check only when the image contains a reliable probe for a meaningful condition. Keep it bounded, cheap, and independent of credentials in command-line text.
- A running process can be unhealthy, and a health result is only as accurate as the probe. Choose intervals, timeout, retries, and startup grace to fit measured startup and response behavior.
- Keep liveness, readiness, and dependency checks distinct in application design. A probe that depends on every upstream service can cause unnecessary restarts during an upstream incident.
- Docker records health status. A failed health check does not by itself guarantee that Docker restarts the container or that a load balancer stops sending traffic. Configure the appropriate runtime or orchestrator response.
- In Compose, `depends_on` with the short form orders startup but does not wait for a service to become ready. Use a dependency health condition where supported, and keep application retry and timeout behavior because startup order cannot prevent later failures.

## Network and filesystem boundaries

- Bind services to the container interface expected by their runtime. Publish only the required host ports; bind development ports to loopback when they should stay on the local machine.
- Use Compose service names for service-to-service discovery on an explicit project network. Avoid fixed container addresses and unnecessary host networking.
- Keep writable paths explicit. Container-layer writes are ephemeral; use a named volume or deliberate bind mount for state that must survive container replacement.
- Choose bind mounts for host-managed files and active development source. Check file ownership, operating-system path behavior, and what host data becomes visible inside the container.
- Back up persistent data using an application-aware procedure and test restore. A volume preserves data across container replacement but is not a backup.

## Runtime resources

Set CPU, memory, process, storage, and shutdown constraints from measured workload requirements and the target platform's support. Limits that are absent or ignored can change failure behavior. Test under representative constraints and monitor throttling, memory pressure, restarts, and queue growth.

See the [Dockerfile reference](https://docs.docker.com/reference/dockerfile/) for `ENTRYPOINT`, `CMD`, `USER`, `STOPSIGNAL`, and `HEALTHCHECK`, and [Compose startup order](https://docs.docker.com/compose/how-tos/startup-order/) for readiness-aware dependencies.
