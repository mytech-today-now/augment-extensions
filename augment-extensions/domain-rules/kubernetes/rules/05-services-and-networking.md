# Services and Networking

## Use stable service discovery

- Select Pods with labels that identify the intended application and role. Confirm that the selector matches the workload template and does not also match unrelated Pods.
- Use a Service for a stable endpoint to a changing set of Pods. Keep `port`, `targetPort`, protocol, and named container ports consistent. Prefer Service DNS over Pod IPs, which can change as Pods are replaced.
- Treat ClusterIP, NodePort, and LoadBalancer as different exposure choices. Do not publish a service externally unless the project needs it and the cluster has an approved implementation.
- Use Ingress only with a compatible controller. The Ingress API defines routing objects but Kubernetes does not supply an Ingress controller by default. Consider Gateway API only when its CRDs, controller, and operational ownership are present.
- Verify that readiness and endpoint conditions result in the intended backends. A Service object alone does not prove that any ready endpoint exists.

## Apply network policy with the data plane in view

- Use NetworkPolicy to describe allowed Pod ingress and egress where the cluster's network plugin implements it. Creating a NetworkPolicy object does not itself guarantee enforcement.
- Verify the exact CNI, supported policy features, and default behavior with the cluster owner. A plugin may not enforce NetworkPolicy, and policy changes on established flows can be implementation-defined.
- Select both policy targets and peers carefully. Namespace and Pod selectors in one peer are combined; separate peers can express alternatives. A typo in labels can block expected traffic or permit too much.
- Account for DNS, monitoring, health checks, required external services, and control-plane paths when applying default-deny policies. Test allowed and denied flows using the supported cluster environment.
- Do not assume a NetworkPolicy provides encryption, application identity, Layer 7 filtering, node firewalling, or protection from host traffic.

See [Services](https://kubernetes.io/docs/concepts/services-networking/service/), [DNS for Services and Pods](https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/), [NetworkPolicy](https://kubernetes.io/docs/concepts/services-networking/network-policies/), [Ingress](https://kubernetes.io/docs/concepts/services-networking/ingress/), and [Gateway API](https://kubernetes.io/docs/concepts/services-networking/gateway/).
