
/-- the converse of textbook_new_doors_proven, proved. From Mathlib's `Eq.le`, `tsub_eq_zero_iff_le`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub` and `Eq.ge` (examples: repository-commit-folds, repository-commit-grows) -/
@[reflection] theorem textbook_new_doors_proven_converse (news proven : Nat) : (proven = news) → (proven ≤ news) ∧ (news - proven = 0) :=
  fun hc => ⟨hc.le, tsub_eq_zero_iff_le.mpr hc.ge⟩
