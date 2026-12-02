# Design: bounded staged archive restoration

## Budgets

Use defaults of 10,000 entries, 64 MiB per expanded file, 512 MiB total expanded output, 128 MiB compressed archive input, and a declared expansion ratio of 1,000:1. Keep explicit per-call overrides under hard ceilings of 50,000 entries, 512 MiB per file, 2 GiB total output, 512 MiB archive input, and 10,000:1 declared ratio.

Reject archive paths longer than 4,096 UTF-8 bytes or deeper than 256 segments to keep path planning bounded.

ZIP local-header sizes and compression ratios can reject obviously oversized input early. They cannot authorize allocation or writing. A transform between unzipper's entry stream and the staging file counts each actual output chunk and fails before forwarding a chunk that would cross either expanded-byte budget.

## Extraction and commit

Use unzipper's streaming parser instead of `Open.file()` and `entry.buffer()`, so the code does not build an unbounded array of central-directory records or a complete expanded file buffer. Count each local entry, normalize and validate its path, reject duplicate or file/directory-conflicting paths, and preflight existing destination files and symlink ancestors. Drain directory entries through the same byte counter and reject unexpected directory data.

Stage files under a fresh directory on the destination filesystem. Do not create the destination root until every archive entry has been read and the plan is complete. For each target directory, recheck its path before creation. For forced file replacement, move the existing regular file to the owned staging backup before installing the staged file. If installation fails, remove only installed files from this operation, restore moved backups, and remove only empty directories created by this operation.

Every failure path removes only the unique staging directory owned by this extraction. Preserve the archive path, lifecycle receipts, and all destination content on limit or preflight rejection. Report the failing phase for unexpected I/O errors.

The lifecycle restore error also tells the operator that the retained archive can be used for selective manual recovery into a new directory.

## Verification

Use small generated ZIP fixtures and low per-call limits. Cover below/above boundaries, many small entries, both understated and oversized declared sizes, actual streamed output, retained bytes, stream closure, traversal, symlinks, force conflicts, staging cleanup, normal round trips, and injected staging/commit write failures.
