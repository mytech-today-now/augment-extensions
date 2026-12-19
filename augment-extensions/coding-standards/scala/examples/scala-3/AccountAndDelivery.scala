object AccountId:
  opaque type Value = String

  def from(raw: String): Either[String, Value] =
    val normalized = raw.trim
    if normalized.isEmpty then Left("account id must not be empty")
    else Right(normalized)

  extension (id: Value)
    def value: String = id

enum DeliveryState:
  case Pending
  case Shipped(trackingCode: String)
  case Delivered

object AccountAndDeliveryExample:
  import AccountId.*

  def label(state: DeliveryState): String =
    state match
      case DeliveryState.Pending => "Pending"
      case DeliveryState.Shipped(code) => s"Shipped: $code"
      case DeliveryState.Delivered => "Delivered"

  def main(args: Array[String]): Unit =
    val account = AccountId.from("acct-42") match
      case Right(value) => value
      case Left(error) => throw new IllegalArgumentException(error)

    assert(account.value == "acct-42")
    assert(label(DeliveryState.Shipped("track-7")) == "Shipped: track-7")
