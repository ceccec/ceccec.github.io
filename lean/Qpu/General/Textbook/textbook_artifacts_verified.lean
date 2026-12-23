
/-- every artifact is verified, a mismatch or unreached; when none mismatches, the artifacts less the unreached are the verified ones, however many are published. From Mathlib's `add_zero`, `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: seal-artifacts) -/
theorem textbook_artifacts_verified (verified mismatched unreached total : ℕ) (h : verified + mismatched + unreached = total) (hm : mismatched = 0) : total - unreached = verified := by
  rw [← h, hm, add_zero, add_tsub_cancel_right]
