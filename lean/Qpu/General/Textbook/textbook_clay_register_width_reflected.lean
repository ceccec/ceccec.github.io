import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_clay_register_width

/-- textbook_clay_register_width reflected by its shape (examples: ) -/
@[reflection] theorem textbook_clay_register_width_reflected (k : Nat) : (k + 1) = (Nat.size (2 ^ k)) := Eq.symm (textbook_clay_register_width k)
