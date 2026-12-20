module Main (main) where

import Quantity (mkQuantity, quantityValue)
import System.Environment (getArgs)
import System.Exit (die)
import Text.Read (readMaybe)

parsePositiveQuantity :: String -> Either String Integer
parsePositiveQuantity raw =
  case readMaybe raw of
    Nothing -> Left "expected an integer"
    Just value ->
      case mkQuantity value of
        Left problem -> Left (show problem)
        Right quantity -> Right (quantityValue quantity)

main :: IO ()
main = do
  arguments <- getArgs
  case arguments of
    [raw] ->
      case parsePositiveQuantity raw of
        Left problem -> die problem
        Right value -> print value
    _ -> die "usage: quantity-cli POSITIVE_INTEGER"
