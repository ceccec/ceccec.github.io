
/-- a seed and its reflection σ₁₀(s) = 10 − s sum to ten. From Mathlib's `add_tsub_cancel_of_le`, `StarOrderedRing.toExistsAddOfLE`, `Nat.instStarOrderedRing`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instOrderedSub` (examples: css-stylesheet) -/
theorem textbook_reflection_sums_to_ten (s : ℕ) (h : s ≤ 10) : s + (10 - s) = 10 := add_tsub_cancel_of_le h
