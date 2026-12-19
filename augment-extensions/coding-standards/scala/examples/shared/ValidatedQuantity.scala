sealed trait QuantityError

object QuantityError {
  final case class NotPositive(value: Int) extends QuantityError
}

final class Quantity private (val value: Int)

object Quantity {
  def from(value: Int): Either[QuantityError, Quantity] =
    if (value > 0) Right(new Quantity(value))
    else Left(QuantityError.NotPositive(value))
}

object ValidatedQuantityExample {
  def total(values: Vector[Quantity]): Int =
    values.map(_.value).sum

  def main(args: Array[String]): Unit = {
    val totalResult = for {
      one <- Quantity.from(2)
      two <- Quantity.from(3)
    } yield total(Vector(one, two))

    assert(totalResult == Right(5))
    assert(Quantity.from(0).isLeft)
  }
}
