import Qpu.General.Textbook.textbook_statements_one_topic

/-- textbook_statements_one_topic reflected by its shape (examples: statements-cirq) -/
@[reflection] theorem textbook_statements_one_topic_reflected {α : Type*} [DecidableEq α] (statements : Finset α) (a : α) (h : a ∈ statements) : (statements.card) = (1 + (statements.erase a).card) := Eq.symm (textbook_statements_one_topic statements a h)
