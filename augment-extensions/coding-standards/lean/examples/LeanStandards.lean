/-!
# Lean Standards Example

This dependency-free module demonstrates structural recursion, a theorem proved
by reflexivity, and an induction proof using the core list API.
-/

namespace LeanStandards

def sumTo : Nat → Nat
  | 0 => 0
  | Nat.succ n => sumTo n + Nat.succ n

theorem sumTo_zero : sumTo 0 = 0 := rfl

theorem length_append {α : Type} (left right : List α) :
    (left ++ right).length = left.length + right.length := by
  induction left with
  | nil => simp
  | cons _ tail ih => simp [ih]

end LeanStandards
