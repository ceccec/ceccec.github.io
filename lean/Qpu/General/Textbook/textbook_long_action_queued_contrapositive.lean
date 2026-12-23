import Qpu.General.Textbook.textbook_long_action_queued

/-- the contrapositive of textbook_long_action_queued (examples: repository-machine-next-long) -/
@[reflection] theorem textbook_long_action_queued_contrapositive (budget request : Nat) : ¬ (0 < budget - request) → ¬ ((request < budget)) := fun hc hh => hc (textbook_long_action_queued budget request hh)
