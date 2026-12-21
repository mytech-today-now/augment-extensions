# 02. Functions, interfaces, and state

## Make public contracts visible

Give public functions clear input and output names and document units, dimensions, accepted classes, missing-value policy, side effects, and error conditions that callers need to know. Validate assumptions at the boundary where external data enters. Do not silently reshape, truncate, convert, or replace invalid values unless that behavior is part of the documented contract.

Use an arguments block when the project's minimum release supports its required syntax. MathWorks introduced this feature in R2019b. For older baselines, use ordinary function checks or validateattributes. Select either style based on the declared release and express cross-input invariants in executable checks even when basic types and shapes are declared.

Built-in validation functions such as mustBeFinite and mustBeReal ignore empty inputs. Add an explicit isempty check when an empty value violates the function contract.

Keep output meaning stable. Return results rather than relying on assignin, base-workspace variables, printed output, or a global variable as an undocumented API. If a function changes files, paths, random state, graphics, or other external state, make that effect explicit and provide a clear cleanup or restoration boundary where appropriate.

## Choose script, local function, nested function, or shared function intentionally

Scripts run in the caller's base workspace, so a script can overwrite existing variables. Use them for short, visible workflows whose workspace effect is intended. Use functions for reusable operations that need their own scope. Use local functions for file-private helpers. Use nested functions when sharing a parent workspace is necessary and the captured state is clear.

Before R2024a, local functions in scripts had to appear after every script statement. If the project supports such a release, keep function definitions at the end of the script. Do not rely on a newer placement rule without checking the baseline.

## Avoid hidden mutable state

Use persistent or global state only when it is part of an intentional, documented lifecycle such as a cache with an invalidation policy. Otherwise pass state as an input and return updates as outputs. Hidden state makes call order and tests harder to reason about.

If a function must change the global random stream, save and restore its prior state or use an explicitly managed stream. Do not reset a caller's random sequence as an incidental effect of a library helper.

```matlab
arguments
    input (:,1) double {mustBeFinite}
end
```

## Sources

- [Function argument validation](../sources.md#language-release-and-organization)
- [validateattributes](../sources.md#validation-errors-and-resources)
- [Built-in argument validation functions](../sources.md#validation-errors-and-resources)
- [Scripts and functions](../sources.md#language-release-and-organization)
- [Random number generation](../sources.md#numerical-behavior-testing-and-performance)
