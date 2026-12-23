import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_eastin_knill

/-- textbook_eastin_knill reflected by its shape (examples: algorithm-eastin-knill) -/
@[reflection] theorem textbook_eastin_knill_reflected (a b : ℕ) : (a * b) = (Fintype.card (Fin a × Fin b)) := Eq.symm (textbook_eastin_knill a b)
