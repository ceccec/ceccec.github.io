import Qpu.General.Textbook.textbook_questions_matched

/-- textbook_questions_matched reflected by its shape (examples: match-questions) -/
@[reflection] theorem textbook_questions_matched_reflected (decided leads total : ℕ) (h : decided + leads = total) : (decided) = (total - leads) := Eq.symm (textbook_questions_matched decided leads total h)
