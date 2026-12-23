import Qpu.General.Textbook.textbook_observed_errors

/-- the contrapositive of textbook_observed_errors (examples: repository-predeploy) -/
@[reflection] theorem textbook_observed_errors_contrapositive (errors requests : Nat) : ¬ (errors ≤ requests) → ¬ ((errors * 1000 ≤ requests)) := fun hc hh => hc (textbook_observed_errors errors requests hh)
