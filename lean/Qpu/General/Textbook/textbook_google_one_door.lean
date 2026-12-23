
/-- a commit holds the rule google-via-payload exactly when its direct Google calls are zero, that is when they are not positive. From Mathlib's `not_lt` (examples: repository-google-via-payload, repository-genuine, repository-doored, textbook-rewrite) -/
theorem textbook_google_one_door (direct : Nat) : direct = 0 ↔ ¬ 0 < direct := by
  rw [not_lt, Nat.le_zero]
