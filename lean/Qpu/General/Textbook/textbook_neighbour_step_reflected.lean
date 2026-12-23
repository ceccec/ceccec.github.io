import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_neighbour_step

/-- textbook_neighbour_step reflected by its shape (examples: fold-neighbours) -/
@[reflection] theorem textbook_neighbour_step_reflected (n : ℕ) (x : ZMod n) : (x) = (x + 1 - 1) := Eq.symm (textbook_neighbour_step n x)
