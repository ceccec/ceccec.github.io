import Qpu.General.Octave.c

/-- a coin line booking the same count on both sides nets to zero: a number less itself is zero. From Mathlib's `tsub_self`, through the instances `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-penalty) -/
theorem textbook_penalty_balanced (d c : Nat) (h : d = c) : d - c = 0 := by
  rw [h, tsub_self]
