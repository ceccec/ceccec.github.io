
/-- the converse of textbook_penalty_harmonic, proved. From Mathlib's `le_antisymm`, `tsub_eq_zero_iff_le`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: repository-penalty-harmonic) -/
@[reflection] theorem textbook_penalty_harmonic_converse (cost price : Nat) : (price - cost = 0 ∧ cost - price = 0) → (price = cost) :=
  fun hc => le_antisymm (tsub_eq_zero_iff_le.mp hc.1) (tsub_eq_zero_iff_le.mp hc.2)
