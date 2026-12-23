
/-- a size ratio rounded down never overstates the exact ratio. From Mathlib's `Nat.cast_div_le`, through the instance `Rat.instIsStrictOrderedRing` (examples: css-compare, extend-compare) -/
theorem textbook_size_ratio_bound (framework qpu : Nat) : ((framework / qpu : ℕ) : ℚ) ≤ (framework : ℚ) / qpu := Nat.cast_div_le
