
/-- listRunnableLeads runs a lead exactly when it is unserved and names its door: a meet is the top only when both are. From Mathlib's `inf_eq_top_iff` (examples: leads-runnable) -/
theorem textbook_runnable_leads {α : Type*} [SemilatticeInf α] [OrderTop α] (unserved door : α) : unserved ⊓ door = ⊤ → unserved = ⊤ ∧ door = ⊤ :=
  fun h => inf_eq_top_iff.mp h
