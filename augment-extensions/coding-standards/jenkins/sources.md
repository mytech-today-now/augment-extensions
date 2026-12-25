# Jenkins Documentation Sources

Official Jenkins documentation was checked on 2026-12-24. Jenkins is continuously maintained; use these links to identify the right current guidance for the consuming controller and its installed plugins. The review date records a source snapshot and does not establish a consumer support promise.

## Pipeline and Jenkinsfiles

- [Pipeline overview](https://www.jenkins.io/doc/book/pipeline/): Jenkins Pipeline concepts, stages, steps, and both Pipeline syntaxes.
- [Pipeline syntax reference](https://www.jenkins.io/doc/book/pipeline/syntax/): Declarative and Scripted syntax, agents, options, parameters, conditions, and steps.
- [Using a Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/): source-controlled Pipeline definitions, credentials, and safe command interpolation.
- [Pipeline as Code](https://www.jenkins.io/doc/book/pipeline/pipeline-as-code/): Pipeline definitions stored with source code.
- [Branches and Pull Requests](https://www.jenkins.io/doc/book/pipeline/multibranch/): multibranch behavior and provider plugin boundaries.
- [Pipeline step reference](https://www.jenkins.io/doc/pipeline/steps/): steps available in Jenkins and installed plugins.
- [Pipeline best practices](https://www.jenkins.io/doc/book/pipeline/pipeline-best-practices/): Pipeline CPS, shared-library, and durability guidance.
- [Scaling Pipelines](https://www.jenkins.io/doc/book/pipeline/scaling-pipeline/): durability and performance trade-offs.

## Security, credentials, and execution

- [Securing Jenkins](https://www.jenkins.io/doc/book/security/): core security concepts and boundaries.
- [Securing Builds](https://www.jenkins.io/doc/book/security/securing-builds/): build isolation, pull-request abuse, and environment variables.
- [Controller Isolation](https://www.jenkins.io/doc/book/security/controller-isolation/): built-in node and agent-to-controller isolation.
- [Credentials](https://www.jenkins.io/doc/book/security/credentials/): Jenkins credential design and scope.
- [Using credentials](https://www.jenkins.io/doc/book/using/using-credentials/): credential types and handling.
- [Handling credentials in a Jenkinsfile](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/#handling-credentials): Pipeline credential usage and command interpolation.
- [In-process Script Approval](https://www.jenkins.io/doc/book/managing/script-approval/): Groovy sandbox and administrator approval boundaries.
- [Java Support Policy](https://www.jenkins.io/doc/book/platform-information/support-policy-java/): Java requirements for Jenkins components and job toolchains.

## Controller and plugin administration

- [Managing Plugins](https://www.jenkins.io/doc/book/managing/plugins/): installing, updating, and reviewing plugins.
- [Configuration as Code](https://www.jenkins.io/doc/book/managing/casc/): optional YAML-based controller configuration and plugin requirement.
- [Upgrading Jenkins](https://www.jenkins.io/doc/book/upgrading/): release notes, Java, plugins, and upgrade planning.
- [Extending with Shared Libraries](https://www.jenkins.io/doc/book/pipeline/shared-libraries/): library structure, versions, implicit loading, trust, and use from Pipelines.
