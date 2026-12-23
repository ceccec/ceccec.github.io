import Qpu.General.Textbook.textbook_penalty_once

/-- textbook_penalty_once reflected by its shape (examples: repository-penalty-once) -/
@[reflection] theorem textbook_penalty_once_reflected {α : Type} [DecidableEq α] (s : Finset α) (a : α) (h : a ∈ s) : (s) = (insert a s) := Eq.symm (textbook_penalty_once s a h)
