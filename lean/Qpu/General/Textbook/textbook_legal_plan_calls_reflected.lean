import Qpu.Claims.Extract
import Qpu.General.Textbook.textbook_legal_plan_calls

/-- textbook_legal_plan_calls reflected by its shape (examples: legal-plan) -/
@[reflection] theorem textbook_legal_plan_calls_reflected (claims : Nat) (σ : Nat) : σ - (2) = σ - (claims + 2 - claims) := congrArg (σ - ·) (Eq.symm (textbook_legal_plan_calls claims))
