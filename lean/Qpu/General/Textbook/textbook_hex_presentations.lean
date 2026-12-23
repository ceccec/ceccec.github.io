import Qpu.General.Sha3.b

/-- any hex is presentable: each of the a · b values of a digit is exactly one pair (item, variant), finProdFinEquiv : Fin a × Fin b ≃ Fin (a · b), so the two are equally many (a nibble's 16 values are 8 registry items by 2 variants). From Mathlib's `Fintype.card_congr` (examples: fold-hex) -/
theorem textbook_hex_presentations (a b : Nat) : Fintype.card (Fin a × Fin b) = Fintype.card (Fin (a * b)) :=
  Fintype.card_congr finProdFinEquiv
