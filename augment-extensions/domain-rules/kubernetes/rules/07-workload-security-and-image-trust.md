# Workload Security and Image Trust

## Apply a workload security baseline

- Follow the Pod Security Standard selected by namespace policy. Baseline and Restricted have different compatibility costs; confirm admission mode and exceptions with cluster administrators.
- Avoid privileged containers, host namespaces, host networking, host ports, and hostPath mounts as defaults. They expand access beyond the Pod boundary and require a specific operational justification.
- Where the application supports it, run as a non-root user, prevent privilege escalation, drop unneeded Linux capabilities, use the RuntimeDefault seccomp profile, and make the root filesystem read-only.
- Grant writable paths and Linux-specific security settings only where required. Windows workloads, CSI drivers, and managed runtimes may have different capabilities and policy behavior.
- Validate all containers in a Pod, including init and sidecar containers, against the same admission and security requirements.

## Verify images and supply chain

- Use images from approved publishers and registries. Prefer an immutable digest for releases, or follow a documented process that resolves, reviews, and records the digest of each selected tag.
- Do not treat a tag as proof of immutability, provenance, signature, or patch status. Use the project's supported image scanning, signature verification, provenance, and admission controls.
- Keep registry credentials scoped to the namespaces and workloads that need them. Avoid embedding credentials in manifests, image layers, command arguments, or build logs.
- Pin and review base images and application dependencies as part of the build and update process. Rebuild and redeploy on a defined vulnerability response path, then verify the running image digest.
- Treat `imagePullPolicy` as pull behavior, not an image trust policy. Confirm its defaulting and tag behavior against the target version and use explicit policy when reproducibility matters.

See [Pod Security Standards](https://kubernetes.io/docs/concepts/security/pod-security-standards/), [security contexts](https://kubernetes.io/docs/tasks/configure-pod-container/security-context/), [images](https://kubernetes.io/docs/concepts/containers/images/), and the [Kubernetes security checklist](https://kubernetes.io/docs/concepts/security/security-checklist/).
