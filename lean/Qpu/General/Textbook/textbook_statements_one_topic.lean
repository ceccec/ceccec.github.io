
/-- one statement chosen by its topic and the rest make the statements: the chosen one plus the others is the whole. From Mathlib's `add_comm` and `Finset.card_erase_add_one` (examples: statements-cirq) -/
theorem textbook_statements_one_topic {α : Type*} [DecidableEq α] (statements : Finset α) (a : α) (h : a ∈ statements) : 1 + (statements.erase a).card = statements.card := by
  rw [add_comm, Finset.card_erase_add_one h]
