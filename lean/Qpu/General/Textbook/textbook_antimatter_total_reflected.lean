import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_antimatter_total

/-- textbook_antimatter_total reflected by its shape (examples: repository-antimatter-total) -/
@[reflection] theorem textbook_antimatter_total_reflected (n : ℕ) : (0) = (n - n) := Eq.symm (textbook_antimatter_total n)
