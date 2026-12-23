import Qpu.General.Textbook.textbook_penalty_learned_prevents

/-- textbook_penalty_learned_prevents reflected by its shape, equality (examples: repository-penalty-learned, repository-penalty-learning) -/
@[reflection] theorem textbook_penalty_learned_prevents_reflected (learned raised : Bool) (h : learned = true → raised = false) (hl : learned = true) : (false) = (raised) := Eq.symm (textbook_penalty_learned_prevents learned raised h hl)
