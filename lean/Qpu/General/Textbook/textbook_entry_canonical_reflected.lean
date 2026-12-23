import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_entry_canonical

/-- textbook_entry_canonical reflected by its shape (examples: mongo-insert-canonical) -/
@[reflection] theorem textbook_entry_canonical_reflected (n : Nat) : (n.factorial) = (Fintype.card (Equiv.Perm (Fin n))) := Eq.symm (textbook_entry_canonical n)
