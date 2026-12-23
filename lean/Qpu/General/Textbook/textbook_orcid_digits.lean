import Qpu.General.MlDsa.k
import Qpu.Processing.QuantumGate.g

/-- k groups of g digits with d dashes are k · g + d characters, the cardinality of a product beside a disjoint part (4 · 4 + 3 = 19 for an ORCID). From Mathlib's `Fintype.card_sum`, `Fintype.card_prod` and `Fintype.card_fin` (examples: jsonld-block) -/
theorem textbook_orcid_digits (k g d : ℕ) : Fintype.card (Fin k × Fin g ⊕ Fin d) = k * g + d := by
  rw [Fintype.card_sum, Fintype.card_prod, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin]
