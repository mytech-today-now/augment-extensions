# Plugins, Shared Libraries, and Configuration

## Treat plugins as controller dependencies

Pipeline steps and directives can come from Jenkins plugins. Before using one, inspect the consuming controller's Pipeline Step Reference and the plugin's official documentation. Record the plugin name, version or managed range, transitive requirements, permissions, and supported Jenkins baseline in the repository or controller configuration that owns them.

Review plugin origin, maintenance, security advisories, and compatibility before adoption. Use the organization's approved update source or Jenkins Update Center policy. Test plugin upgrades against representative pipelines before rollout. Do not put a plugin dependency in the Augx CLI or imply that a consumer has installed it because an example uses its step.

## Define shared-library contracts

Use a shared library when teams need a maintained Pipeline API, not to hide important deployment policy. Document its parameters, return values, expected steps, failure behavior, and compatibility range. Keep `vars/` globals small and explicit. Keep reusable Groovy classes and tests in the library's normal source structure. Treat Pipeline CPS and serialization behavior as part of the API when it affects callers.

Pin or control the library version used by a job. Prefer a reviewed immutable tag or commit when the controller supports it. If a branch or administrator-managed default is used, document the update and rollback policy. Do not let an untrusted Jenkinsfile select a privileged library version.

Trusted global libraries can access powerful Jenkins, plugin, and Java APIs. Treat write access to a trusted library repository as administrator-level Jenkins authority. Review ownership, branch protections, release process, and test coverage before trusting it. Untrusted libraries and folder-scoped libraries remain subject to their configured sandbox and permissions.

## Keep controller configuration administrator-owned

Jenkins Configuration as Code is an optional plugin capability. Use it only when the controller owners have selected, versioned, and tested it. Keep controller configuration in an administrator-owned repository or deployment path with review, validation, and rollback. Separate ordinary non-secret configuration from credentials managed through the controller's credential system. Do not embed secret values in YAML or recommend controller changes from an application-only Jenkinsfile patch.

## Test changes at the right boundary

Test pure library logic with the library's chosen unit-test setup. Validate Pipeline syntax and plugin-specific steps against a disposable or approved Jenkins environment configured like the consumer. A syntax pass cannot establish agent availability, credentials, permissions, deployment results, or runtime behavior. Keep those checks explicit in the change review.
