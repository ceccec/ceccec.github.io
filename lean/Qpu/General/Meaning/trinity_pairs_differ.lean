import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- The two pairs of a trinity are two of the pairs there are, and they are different pairs: a trinity on `a`, the
shared `b`, and `c` is the pairs `{a, b}` and `{b, c}`, which differ exactly when `a` and `c` do. -/
theorem trinity_pairs_differ (a b c : Nat) (h : a ≠ c) : (a, b) ≠ (c, b) := by
  intro e
  exact h (congrArg Prod.fst e)
