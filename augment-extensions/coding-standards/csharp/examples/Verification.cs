using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace Augx.CSharpExamples;

internal static class Verification
{
    private static void Check(bool condition, string message)
    {
        if (!condition) throw new InvalidOperationException(message);
    }

    public static async Task RunAsync()
    {
        foreach (string? text in new string?[] { null, "", "0", "1001", "-1", "+1", " 1", "1 ", "1x", "999999999999" })
            Check(!Quantity.TryParse(text, out Quantity? rejected) && rejected is null,
                "Invalid quantity was accepted.");
        foreach (int value in new[] { 1, 1000 })
            Check(Quantity.TryParse(value.ToString(System.Globalization.CultureInfo.InvariantCulture), out Quantity? parsed)
                && parsed?.Value == value, "Valid boundary was rejected.");
        try
        {
            _ = new Quantity(0);
            throw new InvalidOperationException("Invalid constructor input accepted.");
        }
        catch (ArgumentOutOfRangeException) { }
        var set = new HashSet<Quantity> { new Quantity(2) };
        Check(set.Contains(new Quantity(2)) && !set.Contains(new Quantity(3)), "Value equality/hash failed.");

        int releases = 0;
        IReadOnlyList<Quantity> values = await BatchReader.ReadOwnedAsync(
            () => new TrackingReader("1\n2\n3", () => releases++), CancellationToken.None);
        Check(releases == 1 && values.Count == 3, "Successful read cleanup failed.");
        int enumerations = 0;
        IEnumerable<Quantity> EnumerateOnce()
        {
            enumerations++;
            if (enumerations > 1) throw new InvalidOperationException("Repeated enumeration.");
            foreach (Quantity value in values) yield return value;
        }
        Check(BatchReader.SumLargeQuantities(EnumerateOnce()) == 5 && enumerations == 1,
            "Collection summary failed.");
        Check(BatchReader.SumLargeQuantities(Array.Empty<Quantity>()) == 0, "Empty collection failed.");
        try
        {
            await BatchReader.ReadOwnedAsync(
                () => new TrackingReader("2\ninvalid", () => releases++), CancellationToken.None);
            throw new InvalidOperationException("Invalid batch accepted.");
        }
        catch (FormatException) { }
        Check(releases == 2, "Failed read cleanup failed.");
        try
        {
            await BatchReader.ReadOwnedAsync(
                () => new TrackingReader("", () => releases++), CancellationToken.None);
            throw new InvalidOperationException("Empty batch accepted.");
        }
        catch (FormatException) { }
        Check(releases == 3, "Empty read cleanup failed.");
        using (var cancelled = new CancellationTokenSource())
        {
            cancelled.Cancel();
            await ExpectCancellationAsync(() => BatchReader.ReadOwnedAsync(
                () => throw new InvalidOperationException("Pre-cancelled read opened a resource."), cancelled.Token), cancelled.Token);
        }
        using (var cancellation = new CancellationTokenSource())
        {
            var reader = new BlockingReader();
            Task<IReadOnlyList<Quantity>> pending = BatchReader.ReadOwnedAsync(() => reader, cancellation.Token);
            await reader.Started.Task.WaitAsync(TimeSpan.FromSeconds(5));
            cancellation.Cancel();
            await ExpectCancellationAsync(() => pending, cancellation.Token);
            Check(reader.Releases == 1, "Mid-read cancellation did not dispose exactly once.");
        }
        try
        {
            BatchReader.SumLargeQuantities(Enumerable.Repeat(new Quantity(1000), 2147484));
            throw new InvalidOperationException("Overflow was not detected.");
        }
        catch (OverflowException) { }
    }

    private static async Task ExpectCancellationAsync(Func<Task<IReadOnlyList<Quantity>>> operation, CancellationToken token)
    {
        try
        {
            await operation().WaitAsync(TimeSpan.FromSeconds(5));
            throw new InvalidOperationException("Expected cancellation.");
        }
        catch (OperationCanceledException error) when (error.CancellationToken == token) { }
    }

    private sealed class BlockingReader : TextReader
    {
        public TaskCompletionSource<bool> Started { get; } = new(TaskCreationOptions.RunContinuationsAsynchronously);
        public int Releases { get; private set; }

        public override async ValueTask<string?> ReadLineAsync(CancellationToken cancellationToken)
        {
            Started.TrySetResult(true);
            await Task.Delay(Timeout.Infinite, cancellationToken).ConfigureAwait(false);
            throw new InvalidOperationException("Infinite read unexpectedly completed.");
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing) Releases++;
            base.Dispose(disposing);
        }
    }
}
