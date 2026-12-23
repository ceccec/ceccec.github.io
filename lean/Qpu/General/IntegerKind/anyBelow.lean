import Qpu.General.MlDsa.k


/-- A bounded search: whether the test holds at some place below the bound. -/
def anyBelow (f : Nat → Bool) : Nat → Bool
  | .zero => false
  | .succ k => f k || anyBelow f k
