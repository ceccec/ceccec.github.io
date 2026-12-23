
/-- 2 directions under r roles are 2 · r role-direction pairs, |Bool × Fin r| = 2r (REST in and out under three tenant roles: six). From Mathlib's `Fintype.card_prod`, `Fintype.card_bool` and `Fintype.card_fin` (examples: legal-court-role) -/
theorem textbook_rest_rbac (r : Nat) : Fintype.card (Bool × Fin r) = 2 * r := by
  rw [Fintype.card_prod, Fintype.card_bool, Fintype.card_fin]
