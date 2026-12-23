import Qpu.General.MlDsa.k

/-- a folder named by k hex digits is one of 16^k (65 536 folders a level for the four hex digits of each of hexPath's groups). From Mathlib's `Fintype.card_fun` and `Fintype.card_fin` (examples: raid-binding0-mirror, raid-binding0-restore) -/
theorem textbook_binding_zero_hex_path (k : Nat) : Fintype.card (Fin k → Fin 16) = 16 ^ k := by
  rw [Fintype.card_fun, Fintype.card_fin, Fintype.card_fin]
