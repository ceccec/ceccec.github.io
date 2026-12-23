import Qpu.General.Textbook.textbook_cheap_gates

/-- textbook_cheap_gates reflected by its shape (examples: legal-court, legal-court-rules) -/
@[reflection] theorem textbook_cheap_gates_reflected (refusals : Nat) (σ : Nat) : σ - (0) = σ - (refusals * 0) := congrArg (σ - ·) (Eq.symm (textbook_cheap_gates refusals))
