import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- fields of a, b, c and d bits make a + b + c + d bits (time 48, version 4, variant 2, space 74: 128 for a version 7 UUID). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: fold-split) -/
theorem textbook_uuid_time_space (a b c d : ℕ) : Fintype.card (Fin a ⊕ Fin b ⊕ Fin c ⊕ Fin d) = a + b + c + d := by
  rw [Fintype.card_sum, Fintype.card_sum, Fintype.card_sum, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Nat.add_assoc, Nat.add_assoc]
