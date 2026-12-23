
/-- when no new export is left unproven, every new export is proven: proven ≤ news and news − proven = 0 give proven = news. From Mathlib's `le_antisymm`, `tsub_eq_zero_iff_le`, `Nat.instCanonicallyOrderedAdd`, `Nat.instOrderedSub` (examples: repository-commit-folds, repository-commit-grows) -/
theorem textbook_new_doors_proven (news proven : Nat) (hp : proven ≤ news) (hu : news - proven = 0) : proven = news :=
  le_antisymm hp (tsub_eq_zero_iff_le.mp hu)
