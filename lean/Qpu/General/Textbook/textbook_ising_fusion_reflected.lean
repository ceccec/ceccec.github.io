import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_ising_fusion

/-- textbook_ising_fusion reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_ising_fusion_reflected (n : Nat) : (2 ^ n) = (Fintype.card (Fin n → Bool)) := Eq.symm (textbook_ising_fusion n)
