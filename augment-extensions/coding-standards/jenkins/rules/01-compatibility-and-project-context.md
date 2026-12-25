# Compatibility and Project Context

## Identify the consumer's baseline

Before changing a Jenkinsfile or a shared library, inspect the repository and controller contract that the project actually uses:

- Jenkins LTS or weekly line and its supported Java runtime.
- Java runtime used to launch each controller and agent process.
- Agent operating systems, architectures, labels, container images, and available tools.
- Pipeline and other plugins that provide the steps, directives, SCM integration, or reports in use.
- Build tool versions declared by the project and tool installations managed by Jenkins.
- Branch and pull-request trust policy, deployment environments, and artifact retention rules.

Do not turn a documentation example or the latest Jenkins release into a support promise. A Jenkins upgrade can change Java requirements for controllers, agents, and CLI clients. Check the supported Java versions for the exact Jenkins line before recommending a runtime change.

## Separate Jenkins Java from build Java

The JDK that launches Jenkins is a runtime requirement for the Jenkins system. A Java application built by Jenkins can use a different JDK when the host, agent image, and required build plugins support it. Some plugins impose additional constraints. Check the selected plugin's documentation before assuming toolchains are independent.

When a project supports several JDKs, state which JDK runs the build tool and which one runs Jenkins. Select each through the project's existing toolchain or agent image. Do not change the controller runtime just to make an application build use a different JDK.

## Check syntax and plugin ownership

Pipeline syntax is extended by plugins. A step shown in a blog, sample, or another organization's Jenkinsfile may not exist on the consuming controller. Use the consuming controller's Pipeline Syntax and Step Reference pages, then verify that the owning plugin and its compatible version are declared in project or controller configuration.

Treat these as separate checks:

1. Jenkins core and Java compatibility.
2. Pipeline syntax and the plugins that provide requested steps.
3. Agent operating system, tools, and permissions.
4. Application build toolchain and dependency compatibility.

For a release upgrade, read the relevant Jenkins LTS upgrade notes and plugin compatibility records. Propose a staged upgrade with a rollback point rather than combining a controller upgrade, plugin migration, and application pipeline refactor without evidence.

## Keep examples contextual

Use source links and dated documentation context in module guidance. At a project, replace that snapshot with the versions pinned by the repository and its controller owners. Do not copy a version number or plugin assumption from the examples without confirming it locally.
