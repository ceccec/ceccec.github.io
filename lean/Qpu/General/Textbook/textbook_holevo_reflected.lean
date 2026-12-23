import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_holevo

/-- textbook_holevo reflected by its shape (examples: algorithm-holevo) -/
@[reflection] theorem textbook_holevo_reflected (k : Nat) : (k) = (Nat.log 2 (2 ^ k)) := Eq.symm (textbook_holevo k)
