import Qpu.General.Textbook.textbook_vocabulary_measured

/-- textbook_vocabulary_measured reflected by its shape (examples: translate-coverage) -/
@[reflection] theorem textbook_vocabulary_measured_reflected (terms known : ℕ) (h : known ≤ terms) : (terms) = (terms - known + known) := Eq.symm (textbook_vocabulary_measured terms known h)
