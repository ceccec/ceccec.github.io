import Qpu.General.Textbook.textbook_reflection_sums_to_ten

/-- textbook_reflection_sums_to_ten reflected by its shape (examples: css-stylesheet) -/
@[reflection] theorem textbook_reflection_sums_to_ten_reflected (s : ℕ) (h : s ≤ 10) : (10) = (s + (10 - s)) := Eq.symm (textbook_reflection_sums_to_ten s h)
