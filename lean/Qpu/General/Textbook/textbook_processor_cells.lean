import Qpu.General.MlDsa.k

/-- f facets over k devices admit kᶠ combinations, every one a final cell, none left open (one facet of three devices: 3). From Mathlib's `Fintype.card_fun`, `Fintype.card_fin`, `tsub_self`, `Nat.instCanonicallyOrderedAdd` and `Nat.instOrderedSub` (examples: dashboard-processor) -/
theorem textbook_processor_cells (f k : ℕ) : Fintype.card (Fin f → Fin k) = k ^ f ∧ k ^ f - k ^ f = 0 := by
  rw [Fintype.card_fun, Fintype.card_fin, Fintype.card_fin]
  exact ⟨rfl, tsub_self _⟩
