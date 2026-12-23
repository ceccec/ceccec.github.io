import Qpu.General.MlDsa.k

/-- k hex digits and 4k bits are as many values: 16^k = 2^(4k) (a 512-bit value is 128 hex digits). From Mathlib's `Fintype.card_fun`, `Fintype.card_fin`, `Fintype.card_bool`, `pow_mul` (examples: none yet) -/
theorem textbook_hash_bits (k : Nat) : Fintype.card (Fin k → Fin 16) = Fintype.card (Fin (4 * k) → Bool) := by
  rw [Fintype.card_fun, Fintype.card_fun, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Fintype.card_bool, pow_mul]
  rfl
