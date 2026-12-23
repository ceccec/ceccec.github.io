import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_ed25519_sizes

/-- textbook_ed25519_sizes reflected by its shape (examples: seal-ed25519) -/
@[reflection] theorem textbook_ed25519_sizes_reflected (n : Nat) : (2 * n) = (Fintype.card (Fin n ⊕ Fin n)) := Eq.symm (textbook_ed25519_sizes n)
