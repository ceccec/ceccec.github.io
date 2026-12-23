import Qpu.General.Textbook.textbook_market_iso_4217

/-- textbook_market_iso_4217 reflected by its shape, equality (examples: currency-market) -/
@[reflection] theorem textbook_market_iso_4217_reflected (σ : Nat) : σ - (3) = σ - (3) := congrArg (σ - ·) (Eq.symm (textbook_market_iso_4217))
