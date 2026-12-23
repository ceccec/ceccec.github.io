import Qpu.General.Lattice.n
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_ldpc_code

/-- textbook_ldpc_code reflected by its shape (examples: ftqc-all) -/
@[reflection] theorem textbook_ldpc_code_reflected {α β : Type*} (r : α → β → Prop) [∀ a b, Decidable (r a b)] (s : Finset α) (t : Finset β) (m n : Nat) (hm : ∀ a ∈ s, (t.bipartiteAbove r a).card = m) (hn : ∀ b ∈ t, (s.bipartiteBelow r b).card = n) : (t.card * n) = (s.card * m) := Eq.symm (textbook_ldpc_code r s t m n hm hn)
