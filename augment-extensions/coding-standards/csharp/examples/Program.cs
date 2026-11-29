using System;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Threading;
using System.Threading.Tasks;

namespace Augx.CSharpExamples;

internal static class Program
{
    private static async Task<int> Main(string[] args)
    {
        if (args.Length == 1 && args[0] == "--verify")
        {
            await Verification.RunAsync();
            Console.WriteLine("verification passed");
            return 0;
        }
        if (args.Length != 1)
        {
            Console.Error.WriteLine("Usage: CSharpExamples <quantity|--verify>");
            return 2;
        }
        int releases = 0;
        try
        {
            IReadOnlyList<Quantity> quantities = await BatchReader.ReadOwnedAsync(
                () => new TrackingReader(args[0], () => releases++), CancellationToken.None);
            Console.WriteLine(FormattableString.Invariant(
                $"quantity={quantities[0].Value} total={BatchReader.SumLargeQuantities(quantities)} releases={releases}"));
            return 0;
        }
        catch (FormatException)
        {
            Console.Error.WriteLine(string.Format(CultureInfo.InvariantCulture,
                "rejected releases={0}", releases));
            return 2;
        }
    }
}

internal sealed class TrackingReader : StringReader
{
    private readonly Action onDispose;
    private bool disposed;

    public TrackingReader(string input, Action onDispose) : base(input)
    {
        this.onDispose = onDispose;
    }

    protected override void Dispose(bool disposing)
    {
        if (disposing && !disposed)
        {
            disposed = true;
            onDispose();
        }
        base.Dispose(disposing);
    }
}
