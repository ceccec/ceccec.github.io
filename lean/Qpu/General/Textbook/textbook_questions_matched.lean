
/-- every question read is decided or a lead: the questions less the leads are the decided ones. From Mathlib's `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: match-questions) -/
theorem textbook_questions_matched (decided leads total : ℕ) (h : decided + leads = total) : total - leads = decided := by
  rw [← h, add_tsub_cancel_right]
