import Qpu.General.Sha3.b

/-- a requests of the unit's own and b verifier contracts make a + b discovery requests, the cardinality of a disjoint union (3 + 52 = 55). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: discover-requests) -/
theorem textbook_discovery_requests (a b : ℕ) : Fintype.card (Fin a ⊕ Fin b) = a + b := by
  rw [Fintype.card_sum, Fintype.card_fin, Fintype.card_fin]
