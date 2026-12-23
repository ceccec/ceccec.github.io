import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_ui_deterministic

/-- textbook_ui_deterministic reflected by its shape, equality -/
@[reflection] theorem textbook_ui_deterministic_reflected (f : Nat → Nat) (k : Nat) : (f k) = (f k) := Eq.symm (textbook_ui_deterministic f k)
