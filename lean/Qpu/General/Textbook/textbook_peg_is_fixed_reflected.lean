import Qpu.General.Textbook.textbook_peg_is_fixed

/-- textbook_peg_is_fixed reflected by its shape, equality (examples: currency-harmonise, currency-plan, currency-refuse-qpu) -/
@[reflection] theorem textbook_peg_is_fixed_reflected (eur : Nat) (σ : Nat) : σ - (eur * 195583 / 100000) = σ - (eur * 195583 / 100000) := congrArg (σ - ·) (Eq.symm (textbook_peg_is_fixed eur))
