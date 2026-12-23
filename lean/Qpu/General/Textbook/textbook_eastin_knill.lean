import Qpu.General.Sha3.b

/-- an element fixed by a choice among a images of X and an independent choice among b images of Z is a pair, so there are a · b of them (6 · 4 = 24 single-qubit Cliffords modulo phase). From Mathlib's `Fintype.card_prod` and `Fintype.card_fin` (examples: algorithm-eastin-knill) -/
theorem textbook_eastin_knill (a b : ℕ) : Fintype.card (Fin a × Fin b) = a * b := by
  rw [Fintype.card_prod, Fintype.card_fin, Fintype.card_fin]
