
/-- getAccess grants exactly when some can rule allows and no cannot rule denies: in any Boolean algebra of abilities, can ⊓ cannotᶜ = ⊤ forces can = ⊤ and cannot = ⊥ (the meet is the merge of CanCanCan's rules). From Mathlib's `inf_eq_top_iff` and `compl_eq_top` (examples: google-challenge-rbac) -/
theorem textbook_abilities_merge {α : Type*} [BooleanAlgebra α] (can cannot : α) : can ⊓ cannotᶜ = ⊤ → can = ⊤ ∧ cannot = ⊥ :=
  fun h => (inf_eq_top_iff.mp h).imp_right compl_eq_top.mp
