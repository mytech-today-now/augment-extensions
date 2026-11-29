// Swift 6.0+, Swift 6 mode; standard library and concurrency runtime only.
enum InventoryError: Error { case invalidQuantity, insufficientStock }
enum VerificationError: Error { case failed(String) }

actor Inventory {
    private var stock: Int

    init(stock: Int) throws {
        guard stock >= 0 else { throw InventoryError.invalidQuantity }
        self.stock = stock
    }

    func reserve(_ quantity: Int) throws -> Int {
        try Task.checkCancellation()
        guard quantity > 0 else { throw InventoryError.invalidQuantity }
        guard quantity <= stock else { throw InventoryError.insufficientStock }
        // No await between validation and mutation of this invariant.
        stock -= quantity
        return stock
    }

    func remaining() -> Int { stock }
}

func require(_ condition: Bool, _ message: String) throws {
    guard condition else { throw VerificationError.failed(message) }
}

@main
struct InventoryExample {
    static func main() async throws {
        let inventory = try Inventory(stock: 10)
        async let first = inventory.reserve(3)
        async let second = inventory.reserve(2)
        _ = try await (first, second)
        let afterReservations = await inventory.remaining()
        try require(afterReservations == 5, "concurrent reservations")

        do {
            _ = try await inventory.reserve(6)
            throw VerificationError.failed("overselling accepted")
        } catch InventoryError.insufficientStock {}
        do {
            _ = try await inventory.reserve(0)
            throw VerificationError.failed("zero reservation accepted")
        } catch InventoryError.invalidQuantity {}

        do {
            try await withThrowingTaskGroup(of: Int.self) { group in
                group.cancelAll()
                // Children added to a cancelled group start cancelled.
                group.addTask { try await inventory.reserve(1) }
                _ = try await group.next()
            }
            throw VerificationError.failed("cancelled reservation accepted")
        } catch is CancellationError {
            // The cancellation error is handled only at this executable boundary.
        }
        let finalStock = await inventory.remaining()
        try require(finalStock == 5, "failed reservation changed stock")
        print("inventory checks passed")
    }
}
