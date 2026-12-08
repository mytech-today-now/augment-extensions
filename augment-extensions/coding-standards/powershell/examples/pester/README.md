# Pester example

This small fixture demonstrates a function with an HTTP boundary and Pester tests that never contact a provider. Each test mocks `Invoke-RestMethod`; the invalid-input test also proves that validation happens before the external boundary.

## Requirements

- PowerShell 5.1 or PowerShell 7.4 or newer.
- Pester 5.0 or newer. Use the version pinned by the consuming repository. Pester 6 requires Windows PowerShell 5.1 or PowerShell 7.4 or newer.
- No credentials, network access, downloaded data, or nonstandard PowerShell modules are needed beyond Pester.

## Run

From the repository root, run the example with the installed Pester version:

```powershell
$configuration = New-PesterConfiguration
$configuration.Run.Path = Join-Path (Get-Location) 'augment-extensions/coding-standards/powershell/examples/pester'
$configuration.Run.Exit = $true
$configuration.Output.Verbosity = 'Detailed'
Invoke-Pester -Configuration $configuration
```

The tests use a reserved `.example.invalid` endpoint and mock every invocation. A passing run demonstrates the fixture and assertion behavior only. It does not test a real inventory service or establish provider reliability.
