import Qpu.General.Sha3.b
import Qpu.General.Textbook.textbook_shor_narrowed_cells

/-- textbook_shor_narrowed_cells reflected by its shape (examples: dashboard-algorithm-narrowed) -/
@[reflection] theorem textbook_shor_narrowed_cells_reflected (a b : ℕ) : (b + 1 - a) = ((Finset.Icc a b).card) := Eq.symm (textbook_shor_narrowed_cells a b)
