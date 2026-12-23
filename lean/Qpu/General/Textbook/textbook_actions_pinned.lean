
/-- a commit or push is pinned exactly when the actions used by a movable ref u and the workflows without least-privilege permissions p sum to none, that is when both counts are none (the Scorecard checks Pinned-Dependencies and Token-Permissions). From Mathlib's `add_eq_zero` and `Unique.instSubsingleton` (examples: repository-actions-tag-pinned, repository-actions-sha-pinned) -/
theorem textbook_actions_pinned (u p : Nat) : u + p = 0 ↔ u = 0 ∧ p = 0 := add_eq_zero
