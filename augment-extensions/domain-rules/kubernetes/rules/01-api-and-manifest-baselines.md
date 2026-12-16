# API and Manifest Baselines

## Select APIs for the target cluster

- Treat the consuming project's declared Kubernetes version and distribution support window as the compatibility contract. Check the exact API reference and deprecation guide for every resource and field before upgrading a manifest or controller.
- Specify the `apiVersion` supported by the target API server for each `kind`. A YAML parser only checks syntax; it cannot establish that a cluster serves the requested API or accepts the object under its admission policy.
- Prefer stable APIs for production resources when available. Do not copy removed beta API versions from old examples, and do not infer API availability from a newer local `kubectl` binary.
- Keep API-server resources distinct from CRDs and their controllers. A CRD schema may be installed or versioned independently of Kubernetes, and a custom resource has no effect unless its controller is present and healthy.
- Inspect rendered manifests from the exact versions of deployment tools and plugins used by the project. A template cannot add an API or field that the target server does not serve.

## Name, scope, and organize objects

- Put namespaced application resources in an explicitly reviewed namespace. Namespace boundaries organize names and policy but do not by themselves isolate network traffic or replace authorization controls.
- Use stable, descriptive names. Treat object names as identifiers that can appear in URLs, logs, automation, and dependent resource references.
- Apply standard labels consistently to workload templates, Services, disruption budgets, and policies. Keep selector labels small and stable; changing a controller selector may be disallowed or break ownership of existing Pods.
- Keep identifying labels separate from descriptive annotations. A selector is a control relationship, so check that it cannot match another application's Pods accidentally.
- Avoid hand-authoring fields populated by the API server, controller, or status subresource. Commit declarative intent, not copied live-object output.

## Keep manifests reviewable

- Make each resource's namespace, owner, labels, selectors, ports, and references visible in review. Explain non-obvious fields with concise comments.
- Keep credentials, generated status, local cluster addresses, and production-only endpoints out of examples and committed manifests.
- Review additions and deletions together. A successful parse does not detect an incorrect selector, an unavailable API, an unsafe permission, or an outage caused by changed defaults.

See [Kubernetes API concepts](https://kubernetes.io/docs/concepts/overview/kubernetes-api/), [object names and IDs](https://kubernetes.io/docs/concepts/overview/working-with-objects/names/), [labels and selectors](https://kubernetes.io/docs/concepts/overview/working-with-objects/labels/), and the [API deprecation guide](https://kubernetes.io/docs/reference/using-api/deprecation-guide/).
