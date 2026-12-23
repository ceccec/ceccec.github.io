import Qpu.General.Textbook.textbook_bulgarian_statement_words

/-- textbook_bulgarian_statement_words reflected by its shape, conjunction (examples: match-bulgarian) -/
@[reflection] theorem textbook_bulgarian_statement_words_reflected (σ : Nat) : (σ - (4) = σ - (2 + 1 + 1)) ∧ (σ - (15) = σ - (10 + 5)) := ⟨congrArg (σ - ·) (Eq.symm (textbook_bulgarian_statement_words).1), congrArg (σ - ·) (Eq.symm (textbook_bulgarian_statement_words).2)⟩
