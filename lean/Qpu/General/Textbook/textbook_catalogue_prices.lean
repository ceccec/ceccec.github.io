import Qpu.General.Octave.c

/-- v variants priced in c currencies are v · c prices, the pairs of a product. From Mathlib's `Fintype.card_prod` and `Fintype.card_fin` (examples: stripe-variants-built) -/
theorem textbook_catalogue_prices (v c : Nat) : Fintype.card (Fin v × Fin c) = v * c := by
  simp only [Fintype.card_prod, Fintype.card_fin]
