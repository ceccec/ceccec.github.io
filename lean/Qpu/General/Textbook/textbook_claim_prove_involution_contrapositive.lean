import Qpu.General.Textbook.textbook_claim_prove_involution

/-- the contrapositive of textbook_claim_prove_involution (examples: clay-reflection) -/
@[reflection] theorem textbook_claim_prove_involution_contrapositive (d x : Nat) : ¬ (d - (d - x) = x ∧ x * 1 = x ∧ x * 0 = 0 ∧ (d - x) + x = d) → ¬ ((x ≤ d)) := fun hc hh => hc (textbook_claim_prove_involution d x hh)
