import Qpu.General.Textbook.textbook_penalty_antimatter_annihilates

/-- textbook_penalty_antimatter_annihilates reflected by its shape (examples: repository-penalty-annihilate) -/
@[reflection] theorem textbook_penalty_antimatter_annihilates_reflected (t p : ℕ) : (p) = (t + p - t) := Eq.symm (textbook_penalty_antimatter_annihilates t p)
