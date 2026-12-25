# Jenkins Pipeline Examples

These files are static illustrations. Augx displays them as text and never runs them. They use no real credentials, repository URL, cloud account, or production target and do not prove that a Jenkins controller can load or execute them.

## Files

- [Jenkinsfile](Jenkinsfile): a small Declarative Pipeline that checks a file in the current workspace.
- [validateBuildRequest.groovy](library/vars/validateBuildRequest.groovy): a shared-library global that validates a small synthetic request and returns a normalized value.
- [Jenkinsfile.credentials](credentials/Jenkinsfile.credentials): a credential-binding pattern that keeps a placeholder secret out of Groovy interpolation and command output.

## Prerequisites and optional validation

The Declarative example requires a compatible Declarative Pipeline capability, a configured agent label named `linux-ci`, and an agent with a POSIX shell. Replace the label with one that the consumer's administrators provide.

The shared-library file is meaningful only when installed in a library with that directory structure. The credential example additionally requires an administrator-configured credential binding capability and a credential ID deliberately created for the consumer. Its placeholder ID is not a real credential. Do not add a secret to run the file.

If an approved Jenkins controller is already available, the consumer may use its Pipeline linter and the tests it already provides. That check requires the controller's installed plugins and permissions, and it does not verify agent access, credentials, branch trust, or deployment. This module does not install Jenkins, plugins, or a test framework.
