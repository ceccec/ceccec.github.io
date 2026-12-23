import Qpu.General.MlKem.q
import Qpu.General.Textbook.textbook_eta_from_receipts

/-- textbook_eta_from_receipts reflected by its shape (examples: repository-status-eta, repository-status-forecast) -/
@[reflection] theorem textbook_eta_from_receipts_reflected (a q x : Nat) (h : a ≤ q) (σ : Nat) : σ - (q * x) = σ - (a * x + (q - a) * x) := congrArg (σ - ·) (Eq.symm (textbook_eta_from_receipts a q x h))
