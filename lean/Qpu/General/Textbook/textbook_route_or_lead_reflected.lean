import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_route_or_lead

/-- textbook_route_or_lead reflected by its shape (examples: match-route) -/
@[reflection] theorem textbook_route_or_lead_reflected (b : Bool) : (b = false) ∨ (b = true) := Or.symm (textbook_route_or_lead b)
