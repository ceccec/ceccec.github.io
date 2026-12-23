import Qpu.General.Textbook.textbook_checkout_amount_cents

/-- textbook_checkout_amount_cents reflected by its shape, equality (examples: stripe-plan) -/
@[reflection] theorem textbook_checkout_amount_cents_reflected (σ : Nat) : σ - (43200) = σ - (432 * 100) := congrArg (σ - ·) (Eq.symm (textbook_checkout_amount_cents))
