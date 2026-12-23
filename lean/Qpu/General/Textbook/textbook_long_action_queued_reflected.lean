import Qpu.General.Textbook.textbook_long_action_queued

/-- textbook_long_action_queued reflected by its shape (examples: repository-machine-next-long) -/
@[reflection] theorem textbook_long_action_queued_reflected (budget request : Nat) (h : request < budget) (σ : Nat) (hσ0 : (budget - request) ≤ σ) : σ - (budget - request) < σ - (0) := Nat.sub_lt_sub_left (Nat.lt_of_lt_of_le (textbook_long_action_queued budget request h) hσ0) (textbook_long_action_queued budget request h)
