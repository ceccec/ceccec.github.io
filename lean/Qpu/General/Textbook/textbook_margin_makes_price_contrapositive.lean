import Qpu.General.Textbook.textbook_margin_makes_price

/-- the contrapositive of textbook_margin_makes_price (examples: stripe-margins) -/
@[reflection] theorem textbook_margin_makes_price_contrapositive (price cost : Nat) : ¬ (price - cost + cost = price) → ¬ ((cost ≤ price)) := fun hc hh => hc (textbook_margin_makes_price price cost hh)
