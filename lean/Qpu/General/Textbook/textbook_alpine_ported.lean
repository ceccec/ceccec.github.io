
/-- every Alpine directive is ported, partial or a gap, so the directives less the ported ones are the partial ones and the gaps: removing a summand from a sum leaves the rest. From Mathlib's `add_assoc`, `add_tsub_cancel_left`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: clone-alpine) -/
theorem textbook_alpine_ported (ported halfway gaps total : ℕ) (h : ported + halfway + gaps = total) : total - ported = halfway + gaps := by
  rw [← h, add_assoc, add_tsub_cancel_left]
