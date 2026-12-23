import Qpu.General.Sha3.b

/-- the integers from a to b are b + 1 − a values, a finite menu (3 to 21: 19). From Mathlib's `Nat.card_Icc` (examples: dashboard-algorithm-narrowed) -/
theorem textbook_shor_narrowed_cells (a b : ℕ) : (Finset.Icc a b).card = b + 1 - a := Nat.card_Icc a b
