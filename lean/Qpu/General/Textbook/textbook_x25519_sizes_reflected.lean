import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_x25519_sizes

/-- textbook_x25519_sizes reflected by its shape (examples: seal-x25519) -/
@[reflection] theorem textbook_x25519_sizes_reflected (n : ℕ) : (2 ^ (8 * n)) = (Fintype.card (Fin n → Fin (2 ^ 8))) := Eq.symm (textbook_x25519_sizes n)
