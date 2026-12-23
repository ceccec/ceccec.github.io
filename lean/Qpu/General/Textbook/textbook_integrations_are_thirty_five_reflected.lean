import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_integrations_are_thirty_five

/-- textbook_integrations_are_thirty_five reflected by its shape (examples: extend-in-request) -/
@[reflection] theorem textbook_integrations_are_thirty_five_reflected (a b : ℕ) : (a + b) = (Fintype.card (Fin a ⊕ Fin b)) := Eq.symm (textbook_integrations_are_thirty_five a b)
