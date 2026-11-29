using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace Augx.CSharpExamples;

public static class BatchReader
{
    // Ownership transfers from the factory: this operation always disposes its reader.
    public static async Task<IReadOnlyList<Quantity>> ReadOwnedAsync(
        Func<TextReader> openReader, CancellationToken cancellationToken)
    {
        ArgumentNullException.ThrowIfNull(openReader);
        cancellationToken.ThrowIfCancellationRequested();
        using TextReader reader = openReader();
        var quantities = new List<Quantity>();
        while (await reader.ReadLineAsync(cancellationToken).ConfigureAwait(false)
            is string line)
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (!Quantity.TryParse(line, out Quantity? quantity) || quantity is null)
                throw new FormatException("Expected a quantity from 1 to 1000.");
            quantities.Add(quantity);
        }
        if (quantities.Count == 0)
            throw new FormatException("Expected at least one quantity.");
        return quantities.AsReadOnly();
    }

    public static int SumLargeQuantities(IEnumerable<Quantity> quantities)
    {
        ArgumentNullException.ThrowIfNull(quantities);
        int total = 0;
        foreach (Quantity quantity in quantities.Where(item => item.Value >= 2))
            total = checked(total + quantity.Value);
        return total;
    }
}
