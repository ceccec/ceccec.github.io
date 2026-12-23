
/-- when the doors counted are among the servers counted, multiplying doors ≤ total by 100 bounds the whole-percent share by 100. From Mathlib's `mul_le_mul_of_nonneg_right`, through the instances `IsOrderedRing.toMulPosMono`, `IsStrictOrderedRing.toIsOrderedRing` and `Nat.instIsStrictOrderedRing` (examples: extend-coverage) -/
theorem textbook_coverage_bounded (doors total : Nat) (h : doors ≤ total) : doors * 100 / total ≤ 100 :=
  Nat.div_le_of_le_mul (mul_le_mul_of_nonneg_right h (Nat.zero_le 100))
