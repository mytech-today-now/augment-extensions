module Quantity
  ( Quantity
  , QuantityError(..)
  , mkQuantity
  , quantityValue
  , addQuantity
  ) where

newtype Quantity = Quantity Integer
  deriving (Eq, Show)

data QuantityError = QuantityMustBePositive
  deriving (Eq, Show)

mkQuantity :: Integer -> Either QuantityError Quantity
mkQuantity value
  | value > 0 = Right (Quantity value)
  | otherwise = Left QuantityMustBePositive

quantityValue :: Quantity -> Integer
quantityValue (Quantity value) = value

addQuantity :: Quantity -> Quantity -> Quantity
addQuantity (Quantity left) (Quantity right) = Quantity (left + right)
