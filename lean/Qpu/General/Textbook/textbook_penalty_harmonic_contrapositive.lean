import Qpu.General.Textbook.textbook_penalty_harmonic

/-- the contrapositive of textbook_penalty_harmonic (examples: repository-penalty-harmonic) -/
@[reflection] theorem textbook_penalty_harmonic_contrapositive (cost price : Nat) : ¬ (price - cost = 0 ∧ cost - price = 0) → ¬ ((price = cost)) := fun hc hh => hc (textbook_penalty_harmonic cost price hh)
