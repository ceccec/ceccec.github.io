import Qpu.General.Lattice.n
import Qpu.General.Textbook.textbook_fibonacci

/-- textbook_fibonacci reflected by its shape (examples: clay-register) -/
@[reflection] theorem textbook_fibonacci_reflected (n : ℕ) : (Nat.fib n + Nat.fib (n + 1)) = (Nat.fib (n + 2)) := Eq.symm (textbook_fibonacci n)
