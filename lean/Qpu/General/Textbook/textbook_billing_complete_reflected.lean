import Qpu.General.Textbook.textbook_billing_complete

/-- textbook_billing_complete reflected by its shape, equality (examples: metrics-bill) -/
@[reflection] theorem textbook_billing_complete_reflected (σ : Nat) : σ - (4) = σ - (1 + 1 + 1 + 1) := congrArg (σ - ·) (Eq.symm (textbook_billing_complete))
