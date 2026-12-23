import Qpu.General.Sha3.b

/-- a string of a digits and b dashes has a + b characters (a UUID: 32 hex digits and 4 dashes, 36 characters). From Mathlib's `Fintype.card_sum`, `Fintype.card_fin` (examples: legal-audit-offline) -/
theorem textbook_uuid_is_36 (a b : Nat) : Fintype.card (Fin a ⊕ Fin b) = a + b := by
  rw [Fintype.card_sum, Fintype.card_fin, Fintype.card_fin]
