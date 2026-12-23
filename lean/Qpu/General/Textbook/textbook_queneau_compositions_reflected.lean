import Qpu.General.Lattice.n
import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_queneau_compositions

/-- textbook_queneau_compositions reflected by its shape (examples: textbook-queneau, textbook-prose-queneau, fold-combinatorics) -/
@[reflection] theorem textbook_queneau_compositions_reflected (n k : Nat) : (k ^ n) = (Fintype.card (Fin n → Fin k)) := Eq.symm (textbook_queneau_compositions n k)
