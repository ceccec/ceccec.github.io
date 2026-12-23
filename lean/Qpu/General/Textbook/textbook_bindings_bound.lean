
/-- in any cancellative additive monoid (counts among them), when the declared bindings and the missing ones make the needed, the declared are the needed exactly when none is missing, however many the adapters bind. From Mathlib's `left_eq_add` (examples: repository-predeploy) -/
theorem textbook_bindings_bound {M : Type*} [AddMonoid M] [IsLeftCancelAdd M] (needed declared missing : M)
    (h : declared + missing = needed) : declared = needed ↔ missing = 0 := by
  rw [← h]; exact left_eq_add
