import Qpu.General.Textbook.textbook_check_three_states

/-- the contrapositive of textbook_check_three_states (examples: verify-neighbours-asserted, verify-neighbours-witnessed, verify-neighbours-contradicted, seal-artifacts-digest-alone) -/
@[reflection] theorem textbook_check_three_states_contrapositive (passed contradicted missing total : Nat) : ¬ (total - missing = passed + contradicted ∧ passed ≤ total - missing) → ¬ ((passed + contradicted + missing = total)) := fun hc hh => hc (textbook_check_three_states passed contradicted missing total hh)
