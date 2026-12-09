# R Examples

These examples use base R and local in-memory values. They make no network requests, install no packages, read no user files, and perform no destructive file operations. The scripts are static assets in the GUI and are not executed by Augx.

To run an example in a consuming project, use that project's existing R runtime and version policy. For example, an installed runtime can execute one script with `Rscript examples/validated_transform.R`. No minimum R version is imposed by this module, and no runtime is installed by linking it.

- `validated_transform.R` checks a data-frame contract and computes grouped totals.
- `validated_import.R` parses a small delimited string with explicit column classes.
- `function_contracts.R` validates arguments and demonstrates private closure state.
- `conditions_and_connections.R` signals a structured error and closes an in-memory connection.
- `reproducible_resampling.R` uses base R random sampling with a script-level seed.
- `profile_measurement.R` times representative repeated work without changing files or installing tools.
