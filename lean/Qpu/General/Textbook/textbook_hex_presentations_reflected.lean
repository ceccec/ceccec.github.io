import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_hex_presentations

/-- textbook_hex_presentations reflected by its shape (examples: fold-hex) -/
@[reflection] theorem textbook_hex_presentations_reflected (a b : Nat) : (Fintype.card (Fin (a * b))) = (Fintype.card (Fin a × Fin b)) := Eq.symm (textbook_hex_presentations a b)
