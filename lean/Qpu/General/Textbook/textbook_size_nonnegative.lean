
/-- a size counted in bytes is never below zero, and neither is the sum of the sizes of a record's files. From Mathlib's `zero_le`, through the instance `LinearOrderedCommMonoidWithZero.toIsBotZeroClass` (examples: none yet) -/
theorem textbook_size_nonnegative (sizes : List ℕ) : 0 ≤ sizes.sum := zero_le
