import Qpu.General.Octave.c
import Qpu.General.Sha3.b

/-- fields of a, b, c and d nibbles make a + b + c + d nibbles (handle 8, program 10, tail 12, stamp 2: 32). From Mathlib's `Fintype.card_sum` and `Fintype.card_fin` (examples: fold-hex, match-pattern-uuid, imagine-all, fold-speak-thousand, chat-thousand) -/
theorem textbook_uuid_core (a b c d : ℕ) : Fintype.card (Fin a ⊕ Fin b ⊕ Fin c ⊕ Fin d) = a + b + c + d := by
  rw [Fintype.card_sum, Fintype.card_sum, Fintype.card_sum, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Fintype.card_fin, Nat.add_assoc, Nat.add_assoc]
