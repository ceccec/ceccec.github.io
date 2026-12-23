import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_teamwork_navigation

/-- textbook_teamwork_navigation reflected by its shape (examples: fold-navigate) -/
@[reflection] theorem textbook_teamwork_navigation_reflected (n : Nat) : (n * 2 + 1) = (Fintype.card (Option (Fin n × Bool))) := Eq.symm (textbook_teamwork_navigation n)
