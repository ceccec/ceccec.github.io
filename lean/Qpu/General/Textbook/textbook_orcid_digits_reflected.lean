import Qpu.General.MlDsa.k
import Qpu.General.Textbook.textbook_orcid_digits
import Qpu.Processing.QuantumGate.g

/-- textbook_orcid_digits reflected by its shape (examples: jsonld-block) -/
@[reflection] theorem textbook_orcid_digits_reflected (k g d : ℕ) : (k * g + d) = (Fintype.card (Fin k × Fin g ⊕ Fin d)) := Eq.symm (textbook_orcid_digits k g d)
