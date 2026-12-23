import Qpu.General.Lattice.n
import Qpu.General.Sha3.b

/-- decoding is algebra, not search: a composition of n positions of b choices is one of b^n candidates, and decoding takes n steps, one per position, with n < b^n for every b > 1. From Mathlib's `Fintype.card_fun` and `Fintype.card_fin` (examples: fold-decode, fold-decode-one-way) -/
theorem textbook_decode_not_search (n b : Nat) (hb : 1 < b) : Fintype.card (Fin n → Fin b) = b ^ n ∧ n < b ^ n :=
  ⟨by rw [Fintype.card_fun, Fintype.card_fin, Fintype.card_fin], Nat.lt_pow_self hb⟩
