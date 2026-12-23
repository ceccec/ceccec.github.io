
/-- a penalty raised then cleared leaves status and standing exactly as they were: x + t − t = x. From Mathlib's `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: repository-penalty-no-punishment) -/
theorem textbook_penalty_no_punishment (balance standing t : ℕ) : (balance + t - t, standing + t - t) = (balance, standing) := by
  rw [add_tsub_cancel_right, add_tsub_cancel_right]
