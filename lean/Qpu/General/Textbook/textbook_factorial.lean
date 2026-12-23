import Qpu.General.Lattice.n

/-- the factorial (n + 1)! = (n + 1) · n!, the textbook meaning of the clay relations over factorial. From Mathlib's `Nat.factorial_succ` (examples: clay-register) -/
theorem textbook_factorial (n : Nat) : Nat.factorial (n + 1) = (n + 1) * Nat.factorial n := Nat.factorial_succ n
