
/-- a cannot binds whatever can allows: when the cannot is everything, can ⊓ cannotᶜ = ⊥ in any Boolean algebra (Bool's `can && !true = false` a case). From Mathlib's `compl_top` and `inf_bot_eq` (examples: google-challenge-rbac) -/
theorem textbook_cannot_binds {α : Type} [BooleanAlgebra α] (can cannot : α) (h : cannot = ⊤) : can ⊓ cannotᶜ = ⊥ := by
  rw [h, compl_top, inf_bot_eq]
