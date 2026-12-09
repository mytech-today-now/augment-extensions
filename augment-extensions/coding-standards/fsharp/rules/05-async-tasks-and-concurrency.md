# Async, Tasks, and Concurrency

## Choose the computation type for the surrounding API

`Async<'T>` describes an F# asynchronous computation that can be started later. A .NET `Task<'T>` generally represents an operation that has started or will complete once. They interoperate, but are not interchangeable in scheduling, cancellation, exceptions, or lifecycle.

- Use `async { }` when the API is naturally composed as an F# workflow or needs its cancellation-token behavior.
- Use `task { }` when composing directly with .NET task-based APIs or exposing `Task` to a .NET caller.
- Keep an API in its existing computation type where practical instead of converting at every function boundary.
- Bridge at a clear edge with `Async.AwaitTask`, `Async.StartAsTask`, or the conversion supported by the selected FSharp.Core version.

Microsoft's task expression guidance states that task expressions do not implicitly pass a cancellation token or perform cancellation checks. Accept a `CancellationToken` when cancellation is part of the operation, pass it to each supporting .NET call, and check it during long synchronous loops.

```fsharp
open System.IO
open System.Threading
open System.Threading.Tasks

let readTextAsync (path: string) (cancellationToken: CancellationToken) : Task<string> =
    task {
        return! File.ReadAllTextAsync(path, cancellationToken)
    }
```

## Preserve cancellation and failure behavior

- Do not convert cancellation into a successful empty or default result.
- Do not start background work and discard its task unless its lifetime and failure reporting are explicitly owned.
- Await each operation before using its result or leaving its resource scope.
- Understand that task exceptions surface when awaited and that multiple failures can be represented differently by the consuming API.
- Keep expected domain outcomes in `Result`; let unexpected operational failures remain visible to the caller.

## Coordinate concurrency explicitly

Use sequential composition unless operations are independent and parallel execution is safe. Bound concurrency when work consumes sockets, memory, file handles, provider quotas, or CPU. Pass cancellation through every operation that supports it. Protect shared mutable state with appropriate synchronization or avoid sharing it.

Do not use `.Result`, `.Wait()`, or `Async.RunSynchronously` inside request, UI, or library paths. A console application's synchronous entry point may bridge once at the outer boundary when required by the selected compiler, but keep internal composition asynchronous. Do not assume parallel tasks finish in input order unless the API guarantees it.
