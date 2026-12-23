import Qpu.General.Lattice.n
import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_decode_not_search

/-- textbook_decode_not_search reflected by its shape, conjunction (examples: fold-decode, fold-decode-one-way) -/
@[reflection] theorem textbook_decode_not_search_reflected (n b : Nat) (hb : 1 < b) (σ : Nat) (hσ0 : (b ^ n) ≤ σ) : ((b ^ n) = (Fintype.card (Fin n → Fin b))) ∧ (σ - (b ^ n) < σ - (n)) := ⟨Eq.symm (textbook_decode_not_search n b hb).1, Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_decode_not_search n b hb).2 hσ0) (textbook_decode_not_search n b hb).2⟩
