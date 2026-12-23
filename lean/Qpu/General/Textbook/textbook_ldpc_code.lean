import Qpu.General.Lattice.n
import Qpu.General.Sha3.b

/-- counting the ones of a regular parity-check matrix by bits and by checks: when each bit sits in m checks and each check joins n bits, bits · m = checks · n (a (3, 6)-regular Gallager LDPC code has half as many checks as bits, design rate 1 − 3/6 = 1/2). From Mathlib's `Finset.card_mul_eq_card_mul` (examples: ftqc-all) -/
theorem textbook_ldpc_code {α β : Type*} (r : α → β → Prop) [∀ a b, Decidable (r a b)] (s : Finset α) (t : Finset β)
    (m n : Nat) (hm : ∀ a ∈ s, (t.bipartiteAbove r a).card = m) (hn : ∀ b ∈ t, (s.bipartiteBelow r b).card = n) :
    s.card * m = t.card * n :=
  Finset.card_mul_eq_card_mul r hm hn
