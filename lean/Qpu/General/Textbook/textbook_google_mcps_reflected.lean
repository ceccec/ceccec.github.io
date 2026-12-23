import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_google_mcps

/-- textbook_google_mcps reflected by its shape -/
@[reflection] theorem textbook_google_mcps_reflected (a b : ℕ) : (a + b) = (Fintype.card (Fin a ⊕ Fin b)) := Eq.symm (textbook_google_mcps a b)
