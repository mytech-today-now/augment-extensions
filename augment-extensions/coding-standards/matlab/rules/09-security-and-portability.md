# 09. Security and portability

## Keep executable input trusted

Avoid eval, evalin, and dynamically constructed code when ordinary indexing, function handles, or explicit dispatch can express the same operation. Never evaluate text or invoke a script from an untrusted source. Do not interpolate untrusted input into system, unix, dos, or another command string. If a project must launch an external process, use an approved argument-safe API and document platform-specific quoting and executable constraints.

Treat input files, downloaded artifacts, and serialized objects as data from an explicit trust boundary. In particular, MathWorks warns that loading an untrusted MAT-file might execute code while its variables are initialized. Verify provenance and validate loaded content before use.

## Constrain path effects

Do not assume the current folder is the project root. Build paths with fullfile and resolve them relative to an explicit input or project-owned location. Before reading, writing, replacing, or deleting a path derived from user input, validate it against an approved root and the operation's allowlist. Avoid broad recursive deletion and fixed temporary names.

Use filesep and platform-neutral MATLAB functions instead of hard-coded slash conventions. Test path behavior on every platform the project supports. Keep setup changes to the search path visible and reversible where possible.

## Separate core language from product-specific behavior

Do not assume that a toolbox, Java runtime, operating-system command, GPU, compiler, or deployment target exists. Check project configuration and official product documentation. Keep a clear error or fallback when an optional capability is unavailable.

```matlab
candidate = fullfile(approvedRoot, relativeName);
% Validate candidate stays under approvedRoot before using it.
```

## Sources

- [Files and folders that MATLAB accesses](../sources.md#language-release-and-organization)
- [load and MAT-file security](../sources.md#validation-errors-and-resources)
- [Run MATLAB functions on a GPU](../sources.md#classes-and-optional-compute-products)
