import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_factorial

/-- textbook_factorial reflected by its shape, equality (examples: clay-register) -/
@[reflection] theorem textbook_factorial_reflected (n : Nat) : ((n + 1) * Nat.factorial n) = (Nat.factorial (n + 1)) := Eq.symm (textbook_factorial n)
