// Swift 6.0+, Swift 6 mode; standard library only. Compile separately.
enum QuantityError: Error, Equatable {
    case negative
    case overflow
}

struct Quantity: Equatable, Sendable {
    let units: Int

    init(units: Int) throws {
        guard units >= 0 else { throw QuantityError.negative }
        self.units = units
    }

    func adding(_ other: Quantity) throws -> Quantity {
        let (sum, overflow) = units.addingReportingOverflow(other.units)
        guard !overflow else { throw QuantityError.overflow }
        return try Quantity(units: sum)
    }
}

enum VerificationError: Error { case failed(String) }

func require(_ condition: Bool, _ message: String) throws {
    guard condition else { throw VerificationError.failed(message) }
}

@main
struct QuantityExample {
    static func main() throws {
        let original = try Quantity(units: 2)
        var copy = original
        copy = try copy.adding(Quantity(units: 3))
        try require(original.units == 2 && copy.units == 5, "value copies")
        let zero = try Quantity(units: 0)
        try require(zero.units == 0, "zero boundary")

        do {
            _ = try Quantity(units: -1)
            throw VerificationError.failed("negative input accepted")
        } catch QuantityError.negative {
            // Expected rejection; unrelated failures propagate.
        }

        let maximum = try Quantity(units: Int.max)
        do {
            _ = try maximum.adding(Quantity(units: 1))
            throw VerificationError.failed("overflow accepted")
        } catch QuantityError.overflow {
            // Reporting-overflow arithmetic preserves the original value.
        }
        try require(maximum.units == Int.max, "failed operation changed input")
        print("quantity checks passed")
    }
}
