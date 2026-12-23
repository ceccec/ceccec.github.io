import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_power_of_two

/-- textbook_power_of_two reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_power_of_two_reflected (n : ℕ) : (2 * 2 ^ n) = (2 ^ (n + 1)) := Eq.symm (textbook_power_of_two n)
