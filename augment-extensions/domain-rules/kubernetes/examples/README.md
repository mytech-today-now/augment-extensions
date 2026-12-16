# Kubernetes guidance examples

These examples are static documentation fixtures. They use Kubernetes APIs and labels that must still be checked against the target cluster's version and policy.

## Files

- `application.yaml` contains a `demo` Namespace, a ServiceAccount with token automount disabled, a two-replica Deployment using the Kubernetes `agnhost` test image, an internal Service, and a PodDisruptionBudget. Its selector labels are kept consistent. The image and resource quantities are examples, not production recommendations.
- `network-policy.yaml` selects the example application and allows ingress on TCP 8080 only from a separately managed client Pod in a Namespace with the documented label. No client Pod is included, so the policy is restrictive until the project adds an approved peer. NetworkPolicy enforcement depends on the cluster's CNI implementation.

The `agnhost` image is an upstream Kubernetes end-to-end test image used by the official probe documentation. It is included so the example probe paths have a known documented implementation. Replace it with a project-owned, reviewed image before using a similar manifest outside a test environment.

## Local validation

From this repository, parse both files without contacting a cluster:

```sh
node -e "const fs = require('fs'); const yaml = require('js-yaml'); for (const file of process.argv.slice(1)) yaml.loadAll(fs.readFileSync(file, 'utf8'));" augment-extensions/domain-rules/kubernetes/examples/application.yaml augment-extensions/domain-rules/kubernetes/examples/network-policy.yaml
```

The focused `tests/kubernetes-module.test.ts` test also checks document kinds, matching Deployment and Service selectors, probe paths, Service ports, the disruption budget selector, and policy peers. These checks do not validate Kubernetes API schemas or cluster policy. In a consuming project, use its pinned offline schema and policy validators for the target Kubernetes version. A server-side dry-run requires an approved cluster context and sends a request to that API server; it was not used to validate these fixtures.
