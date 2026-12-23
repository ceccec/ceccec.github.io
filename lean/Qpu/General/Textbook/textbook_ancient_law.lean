import Qpu.General.Sha3.b

/-- a list made of two disjoint kinds has as many entries as the two kinds together: |A ⊕ B| = |A| + |B| (ANCIENT_LAW: four codes and five maxims are nine entries). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: legal-ancient) -/
theorem textbook_ancient_law (a b : Nat) : Fintype.card (Fin a ⊕ Fin b) = a + b := by
  simp only [Fintype.card_sum, Fintype.card_fin]
