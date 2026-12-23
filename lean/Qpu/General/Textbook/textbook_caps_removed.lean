
/-- every cap is either removed or kept with its citation: the caps less the removed are the kept, and the removed never exceed the caps. From Mathlib's `add_tsub_cancel_left`, `le_self_add`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono`, `Nat.instIsOrderedAddMonoid` and `Nat.instCanonicallyOrderedAdd` (examples: audit-uncap) -/
theorem textbook_caps_removed (caps removed kept : ℕ) (h : removed + kept = caps) : caps - removed = kept ∧ removed ≤ caps := by
  rw [← h]
  exact ⟨add_tsub_cancel_left removed kept, le_self_add⟩
