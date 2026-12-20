module Main (main) where

import Control.Monad (unless)
import Quantity (QuantityError(..), addQuantity, mkQuantity, quantityValue)
import System.Exit (exitFailure)

assertEqual :: (Eq a, Show a) => String -> a -> a -> IO ()
assertEqual label expected actual =
  unless (expected == actual) $ do
    putStrLn (label ++ ": expected " ++ show expected ++ ", got " ++ show actual)
    exitFailure

main :: IO ()
main = do
  assertEqual "positive value" (Right 12) (fmap quantityValue (mkQuantity 12))
  assertEqual "zero is rejected" (Left QuantityMustBePositive) (mkQuantity 0)
  assertEqual "negative value is rejected" (Left QuantityMustBePositive) (mkQuantity (-3))
  case (mkQuantity 4, mkQuantity 8) of
    (Right left, Right right) -> assertEqual "addition" 12 (quantityValue (addQuantity left right))
    _ -> do
      putStrLn "valid test quantities were rejected"
      exitFailure
