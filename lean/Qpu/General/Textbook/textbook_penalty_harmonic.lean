
/-- a penalty priced at the cost that undoes it annihilates to zero both ways: a number less itself is zero. From Mathlib's `tsub_self`, through the instances `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-penalty-harmonic) -/
theorem textbook_penalty_harmonic (cost price : Nat) (h : price = cost) : price - cost = 0 ∧ cost - price = 0 := by
  subst h; exact ⟨tsub_self _, tsub_self _⟩
