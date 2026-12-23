import Qpu.General.Textbook.textbook_leads_addressed

/-- textbook_leads_addressed reflected by its shape (examples: leads-by-theorem) -/
@[reflection] theorem textbook_leads_addressed_reflected (a u : Nat) (σ : Nat) : σ - (a) = σ - (a + u - u) := congrArg (σ - ·) (Eq.symm (textbook_leads_addressed a u))
