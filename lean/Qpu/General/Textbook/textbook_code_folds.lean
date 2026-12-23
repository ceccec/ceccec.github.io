
/-- code that folds never grows the tree: adding a bytes and removing r ≥ a leaves s + a − r ≤ s. From Mathlib's `tsub_le_iff_right`, `add_le_add_right`, `Nat.instOrderedSub`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` (examples: repository-commit-folds, repository-commit-grows, repository-commit-joined) -/
theorem textbook_code_folds (s a r : Nat) (h : a ≤ r) (hr : r ≤ s) : s + a - r ≤ s :=
  tsub_le_iff_right.mpr (add_le_add_right h s)
