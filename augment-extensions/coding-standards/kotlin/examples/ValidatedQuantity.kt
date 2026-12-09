package kotlinstandards.examples

class PositiveQuantity private constructor(val value: Int) {
    companion object {
        fun from(raw: Int): PositiveQuantity? =
            if (raw > 0) PositiveQuantity(raw) else null
    }
}

fun main() {
    check(PositiveQuantity.from(3)?.value == 3)
    check(PositiveQuantity.from(0) == null)
    check(PositiveQuantity.from(-1) == null)
}
