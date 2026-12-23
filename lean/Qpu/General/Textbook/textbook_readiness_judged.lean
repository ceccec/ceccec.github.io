import Qpu.General.Movie.served

/-- the unit judges every lead served, refuted or in trial, so the leads less those in trial are the settled ones. From Mathlib's `add_tsub_cancel_right`, `Nat.instOrderedSub`, `IsLeftCancelAdd.addLeftReflectLE_of_addLeftReflectLT`, `AddLeftCancelSemigroup.toIsLeftCancelAdd`, `contravariant_lt_of_covariant_le`, `IsOrderedAddMonoid.toAddLeftMono` and `Nat.instIsOrderedAddMonoid` (examples: readiness-plan) -/
theorem textbook_readiness_judged (served refuted trial leads : ℕ) (h : served + refuted + trial = leads) : leads - trial = served + refuted := by
  rw [← h, add_tsub_cancel_right]
