using System;
using System.Globalization;

namespace Augx.CSharpExamples;

public sealed class Quantity : IEquatable<Quantity>
{
    public int Value { get; }

    public Quantity(int value)
    {
        if (value < 1 || value > 1000)
            throw new ArgumentOutOfRangeException(nameof(value));
        Value = value;
    }

    public static bool TryParse(string? text, out Quantity? quantity)
    {
        quantity = null;
        if (text is null || text.Length == 0 || text.Length > 4)
            return false;
        foreach (char character in text)
            if (character < '0' || character > '9') return false;
        if (!int.TryParse(text, NumberStyles.None, CultureInfo.InvariantCulture,
            out int value) || value < 1 || value > 1000)
            return false;
        quantity = new Quantity(value);
        return true;
    }

    public bool Equals(Quantity? other) => other is not null && Value == other.Value;
    public override bool Equals(object? obj) => obj is Quantity other && Equals(other);
    public override int GetHashCode() => Value;
}
