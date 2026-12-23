import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_discovery_requests

/-- textbook_discovery_requests reflected by its shape (examples: discover-requests) -/
@[reflection] theorem textbook_discovery_requests_reflected (a b : ℕ) : (a + b) = (Fintype.card (Fin a ⊕ Fin b)) := Eq.symm (textbook_discovery_requests a b)
