import Qpu.General.Textbook.textbook_observed_errors

/-- textbook_observed_errors reflected by its shape (examples: repository-predeploy) -/
@[reflection] theorem textbook_observed_errors_reflected (errors requests : Nat) (h : errors * 1000 ≤ requests) (σ : Nat) : σ - (requests) ≤ σ - (errors) := Nat.sub_le_sub_left (textbook_observed_errors errors requests h) σ
