import Qpu.General.Textbook.textbook_margin_makes_price

/-- textbook_margin_makes_price reflected by its shape (examples: stripe-margins) -/
@[reflection] theorem textbook_margin_makes_price_reflected (price cost : Nat) (h : cost ≤ price) (σ : Nat) : σ - (price) = σ - (price - cost + cost) := congrArg (σ - ·) (Eq.symm (textbook_margin_makes_price price cost h))
