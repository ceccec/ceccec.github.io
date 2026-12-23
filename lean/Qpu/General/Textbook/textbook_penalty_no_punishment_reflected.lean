import Qpu.General.Textbook.textbook_penalty_no_punishment

/-- textbook_penalty_no_punishment reflected by its shape (examples: repository-penalty-no-punishment) -/
@[reflection] theorem textbook_penalty_no_punishment_reflected (balance standing t : ℕ) : ((balance, standing)) = ((balance + t - t, standing + t - t)) := Eq.symm (textbook_penalty_no_punishment balance standing t)
