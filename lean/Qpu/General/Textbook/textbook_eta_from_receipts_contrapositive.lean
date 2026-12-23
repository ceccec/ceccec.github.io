import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_eta_from_receipts

/-- the contrapositive of textbook_eta_from_receipts (examples: repository-status-eta, repository-status-forecast) -/
@[reflection] theorem textbook_eta_from_receipts_contrapositive (a q x : Nat) : ¬ (a * x + (q - a) * x = q * x) → ¬ ((a ≤ q)) := fun hc hh => hc (textbook_eta_from_receipts a q x hh)
