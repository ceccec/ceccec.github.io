import Qpu.General.Textbook.textbook_lean_served_whole

/-- textbook_lean_served_whole reflected by its shape (examples: textbook-theorems-served, metrics-live) -/
@[reflection] theorem textbook_lean_served_whole_reflected (hand generated : Nat) (σ : Nat) : σ - (hand) = σ - (hand + generated - generated) := congrArg (σ - ·) (Eq.symm (textbook_lean_served_whole hand generated))
