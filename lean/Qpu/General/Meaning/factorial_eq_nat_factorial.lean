import Qpu.General.Combinatorics.factorial
import Qpu.General.Lattice.n

/-- `Nat.factorial n` is the factorial of `n`. -/
theorem factorial_eq_nat_factorial (n : Nat) : factorial n = n.factorial := by
  induction n with
  | zero => rfl
  | succ n ih => rw [factorial, ih, Nat.factorial_succ]
