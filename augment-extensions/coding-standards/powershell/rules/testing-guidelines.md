# PowerShell Testing Guidelines

Use Pester to verify observable behavior at the boundaries a script or module owns. Keep tests repeatable, isolated from user and machine state, and aligned with the exact PowerShell and Pester versions selected by the consuming repository.

## Version and runtime contract

This module recommends Pester 6 for new projects. Pester 5 remains supported by the examples in this module, which use APIs common to both major versions. The module manifest retains a Pester 5.0 minimum so existing projects can stay on their declared version. At the time of this module revision, the official Pester installation guidance describes version 5 as being in maintenance mode.

- Check `PSVersionTable.PSVersion`, the installed Pester version, and the repository's declared version before changing test syntax or CI configuration.
- Pester 6 supports Windows PowerShell 5.1 and PowerShell 7.4 or newer. Confirm the selected Pester and PowerShell pair against the official compatibility guidance.
- Pin Pester in the repository's dependency or toolchain configuration. Do not depend on whichever version happens to be installed globally.
- Install from a repository approved by the project, with an explicit scope and version. Do not bypass publisher checks to make an installation succeed.
- Keep Pester, PowerShell, and operating system compatibility claims tied to the project's actual support matrix.

```powershell
$PSVersionTable.PSVersion
Get-Module -Name Pester -ListAvailable |
    Sort-Object -Property Version -Descending |
    Select-Object -First 1 -Property Name, Version, ModuleBase
```

## Test file layout and phases

Pester discovers `*.Tests.ps1` files by default. Name tests after the behavior under test and keep them near the source or in the repository's established `tests/` tree.

```text
MyModule/
|-- Public/
|   `-- Get-Record.ps1
|-- Private/
|   `-- Convert-Record.ps1
`-- tests/
    |-- Public/
    |   `-- Get-Record.Tests.ps1
    `-- Private/
        `-- Convert-Record.Tests.ps1
```

Pester 5 and 6 separate test discovery from test execution. Put setup and test behavior inside Pester blocks. Top-level statements and code directly inside `Describe` or `Context` run during discovery, so keep them to test declarations and static data. Do not make network calls, read secrets, mutate files, or import machine configuration during discovery.

Use `BeforeAll` to import the code under test or create immutable shared input once for the current container or block. Use `BeforeEach` for state each test needs independently. Use `AfterEach` or `AfterAll` to release resources created by the corresponding setup. Cleanup should be safe when setup fails partway through.

Use `BeforeDiscovery` only when tests must be generated from data that is available during discovery. Pass discovery data into `It` with `-TestCases`; do not expect a variable assigned in `BeforeAll` to exist while Pester is discovering cases. Prefer a short, explicit fixture list over reading external state to generate test cases.

```powershell
BeforeAll {
    . (Join-Path $PSScriptRoot 'Get-Record.ps1')
}

Describe 'Get-Record' {
    It 'returns the expected record for <RecordId>' -TestCases @(
        @{ RecordId = 'record-1'; ExpectedName = 'Sample one' },
        @{ RecordId = 'record-2'; ExpectedName = 'Sample two' }
    ) {
        param($RecordId, $ExpectedName)

        $result = Get-Record -RecordId $RecordId

        $result.Name | Should -Be $ExpectedName
    }
}
```

## Behavior and assertions

Write tests around public behavior and important contracts. Cover valid input, invalid input, boundary values, failure handling, and state changes that callers can observe. One test may use several assertions when together they describe one behavior.

- Arrange the fixture, call the subject once, and assert the result or effect.
- Assert the expected type, value, count, ordering, and error behavior when each is part of the contract.
- Prefer explicit boolean assertions such as `Should -BeTrue` to relying on PowerShell truthiness.
- Assert meaningful error type or stable message fragments. Avoid depending on localized operating system text or full stack traces.
- For advanced functions, test parameter validation, pipeline input, `ShouldProcess` behavior, and output shape when those are public contracts.
- Avoid assertions on private variables, incidental call order, or implementation details unless they protect a required side-effect boundary.

```powershell
$result | Should -BeOfType [pscustomobject]
$result.Id | Should -Be 'record-1'
$result.Items | Should -HaveCount 2
{ Get-Record -RecordId '' } | Should -Throw
```

## Fixtures and isolation

Tests must not depend on developer credentials, live services, real user profiles, shared temporary paths, or machine-wide configuration. Prefer small inline fixtures and disposable resources.

- Use Pester's `TestDrive:` for file behavior. It is cleaned up after its container, but changes to files created in a parent scope can remain visible to nested scopes during that run.
- Use unique temporary locations only when the behavior requires a real filesystem feature that `TestDrive:` cannot represent. Remove them in cleanup, including failure paths.
- Use process-local environment values and restore them after the test. Do not modify machine environment variables.
- Do not modify the registry, services, scheduled tasks, firewall, cloud accounts, or installed modules in a unit test. Put such acceptance checks behind an explicit disposable environment.
- Keep test data synthetic. Do not include real credentials, personal data, production identifiers, or downloaded model or data artifacts.
- Make tests order independent. A test should pass when run alone, in a different order, or in a separate process.

## Mocks and external boundaries

Mock collaborators that cross a boundary such as HTTP, process execution, time, storage, or a privileged command. Test the subject's behavior and the important request contract, not the implementation details of the mocked tool.

- Mock only the boundary required by the scenario. Do not mock the function or module behavior being tested.
- Use `Should -Invoke` to assert meaningful call counts and parameters. Scope invocation assertions to the individual `It` unless the behavior intentionally spans a broader block.
- If a mock uses a `-ParameterFilter`, also define a safe default mock for the same side-effecting command. In Pester 5 an unmatched filtered mock can fall through to the real command; Pester 6 fails an unmatched call when no default mock exists.
- Do not let a test accidentally reach the real network, package manager, process, cloud, or host configuration because a parameter filter did not match.
- Prefer dependency injection for application services when that makes behavior clearer. Use Pester mocks for PowerShell command boundaries and module-scoped functions when the test is specifically about those interactions.
- Do not use a mock invocation count as a substitute for checking returned behavior.

```powershell
It 'uses the expected endpoint and maps the response' {
    Mock Invoke-RestMethod {
        [pscustomobject]@{ id = 'record-1'; name = 'Sample record' }
    }

    $result = Get-Record -RecordId 'record-1'

    $result.Name | Should -Be 'Sample record'
    Should -Invoke Invoke-RestMethod -Times 1 -Exactly -ParameterFilter {
        $Method -eq 'Get' -and $Uri.ToString() -like '*/records/record-1'
    }
}
```

## Unit, integration, and platform tests

Separate fast unit tests from checks that depend on a process, operating system, service, database, permission, or installed tool. Label tests with stable tags such as `Unit`, `Integration`, or `WindowsOnly` when the project uses tag filtering.

- Unit tests use local fixtures and mocks to prove function contracts.
- Integration tests exercise real component boundaries using disposable local resources or an explicitly approved test service.
- Platform tests run only on the operating systems and PowerShell editions they claim to cover.
- A mock, a parser check, or a successful Windows test does not prove Linux behavior, service state, cloud connectivity, or production safety.
- Keep tests that verify cancellation, failure, cleanup, and preservation of pre-existing configuration.

## Running Pester and CI

Use the current `PesterConfiguration` interface for repeatable local and CI runs. It is supported by Pester 5 and 6 and avoids the deprecated Pester 4 parameter set.

```powershell
$configuration = New-PesterConfiguration
$configuration.Run.Path = './tests'
$configuration.Run.Exit = $true
$configuration.Output.Verbosity = 'Detailed'
Invoke-Pester -Configuration $configuration
```

- Run the focused test file while editing, then run the complete configured suite before merging.
- Make CI fail when tests fail. Preserve the test result and failure details as artifacts when the CI provider supports it.
- Keep code coverage as a diagnostic for untested paths. A coverage percentage does not show that assertions are meaningful or that behavior is correct. Set a target only when the project owns and enforces that threshold.
- Keep platform-dependent suites explicit. Report skipped, blocked, and unrun checks separately from passing automated tests.
- Do not call a test suite complete if test discovery failed or no tests were discovered.

## Pester 5 and 6 compatibility

Pester 6 changes some behavior from Pester 5. Keep tests independent of shared discovery state between files. Always provide a default mock for an external side-effect command when filtered mocks are used. Prefer `New-PesterConfiguration` with `Run.Path`, `Run.Exit`, and explicit result options over legacy invocation parameters.

Before upgrading a repository, review its exact Pester release notes and run the suite with the new version. Check test discovery, mock behavior, test result format, platform support, and output consumed by CI. The module examples use classic `Should -Be` assertions available in the Pester 5 API; adopt major-version-specific assertion syntax only when the project's pinned version and migration plan support it.

## Official references

- [Pester 5 quick start](https://pester.dev/docs/v5/quick-start)
- [Pester 5 discovery and run phases](https://pester.dev/docs/v5/usage/discovery-and-run)
- [Pester 5 setup and teardown](https://pester.dev/docs/v5/usage/setup-and-teardown)
- [Pester 5 TestDrive](https://pester.dev/docs/v5/usage/testdrive)
- [Pester 5 mocking](https://pester.dev/docs/v5/usage/mocking)
- [Pester 5 configuration](https://pester.dev/docs/v5/usage/configuration)
- [Pester 5 to 6 migration](https://pester.dev/docs/migrations/v5-to-v6)
- [Pester installation and update](https://pester.dev/docs/v5/introduction/installation)
