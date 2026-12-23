import Qpu.General.Textbook.textbook_cells_text

/-- textbook_cells_text reflected by its shape (examples: widgets-cell-text) -/
@[reflection] theorem textbook_cells_text_reflected (links escaped : ℕ) (h : escaped = links) : (0) = (links - escaped) := Eq.symm (textbook_cells_text links escaped h)
