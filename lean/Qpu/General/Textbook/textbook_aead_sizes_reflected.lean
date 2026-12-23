import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_aead_sizes

/-- textbook_aead_sizes reflected by its shape (examples: seal-aead) -/
@[reflection] theorem textbook_aead_sizes_reflected (n : Nat) : ((2 ^ (8 * n)) = (Fintype.card (Fin n → Fin 8 → Bool))) ∧ ((Fintype.card (Fin (2 * n) → Fin 16)) = (Fintype.card (Fin n → Fin 256))) := ⟨Eq.symm (textbook_aead_sizes n).1, Eq.symm (textbook_aead_sizes n).2⟩
