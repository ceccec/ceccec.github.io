import Qpu.General.Textbook.textbook_tsirelson

/-- textbook_tsirelson reflected by its shape (examples: algorithm-chsh) -/
@[reflection] theorem textbook_tsirelson_reflected (a x : ℝ) (hx : 0 ≤ x) : (a ^ 2 * x) = ((a * Real.sqrt x) ^ 2) := Eq.symm (textbook_tsirelson a x hx)
