import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- a number made of fields of a, b and c characters has a + b + c characters (2 letters, 7 digits and a 2-character kind code: 11 for an EP number). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: none yet) -/
theorem textbook_patent_number_well_formed (a b c : ℕ) : Fintype.card (Fin a ⊕ Fin b ⊕ Fin c) = a + b + c := by
  rw [Fintype.card_sum, Fintype.card_sum, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Nat.add_assoc]
