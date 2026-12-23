import Qpu.General.Textbook.textbook_new_doors_proven

/-- the contrapositive of textbook_new_doors_proven (examples: repository-commit-folds, repository-commit-grows) -/
@[reflection] theorem textbook_new_doors_proven_contrapositive (news proven : Nat) : ¬ (proven = news) → ¬ ((proven ≤ news) ∧ (news - proven = 0)) := fun hc hh => hc (textbook_new_doors_proven news proven hh.1 hh.2)
