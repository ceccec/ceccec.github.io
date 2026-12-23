import Qpu.General.Textbook.textbook_royalty_conserved

/-- the contrapositive of textbook_royalty_conserved (examples: stripe-royalty, stripe-royalty-escrow) -/
@[reflection] theorem textbook_royalty_conserved_contrapositive (f p x : Nat) : ¬ (p + x = f ∧ f - p - x = 0) → ¬ ((p ≤ f) ∧ (x = f - p)) := fun hc hh => hc (textbook_royalty_conserved f p x hh.1 hh.2)
