# 05. Errors, files, and resources

## Report failures at the layer that understands them

Validate external inputs before they reach an algorithm. Raise errors with stable, namespaced identifiers and messages that tell callers which contract failed. Catch an exception only when the current layer can recover, add useful context, or translate it to a documented API error. Preserve the original cause when wrapping an error, and do not turn an unexpected failure into a success-shaped output.

## Bound file operations

Accept an explicit path when the caller chooses the file. Check open and read results, use fullfile to build paths, and close file handles on success and failure. Use onCleanup for cleanup that must run when a function returns or errors. Scope cleanup to resources created by the current operation.

For tests and examples, use a unique temporary path and delete only that path. Do not recursively remove a caller-provided directory or overwrite a fixed file as part of a reusable example. If a function writes output, document its overwrite policy and make the destination clear.

## Treat MAT-files as active inputs

MathWorks warns that loading an untrusted MAT-file might execute code while variables are initialized. Do not load MAT-files from untrusted sources. For trusted files, load only the variables the consumer needs and prefer assigning them into a structure rather than populating a caller workspace. Validate the loaded classes, sizes, and values before use.

MAT-file version, compression, large-file support, and object compatibility are separate concerns. Choose those settings for the consumer's MATLAB release and data contract; do not treat a successful save as proof that all intended readers can load the artifact safely.

```matlab
[fid, message] = fopen(path, 'rt');
if fid == -1
    error('example:openFailed', '%s', message);
end
cleanup = onCleanup(@() fclose(fid));
```

## Sources

- [onCleanup](../sources.md#validation-errors-and-resources)
- [load and MAT-file security](../sources.md#validation-errors-and-resources)
