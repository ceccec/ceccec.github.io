import Qpu.General.Lattice.n
import Qpu.General.Lattice.seed_eq
import Qpu.General.Meaning.fibAux_eq_nat_fib
import Qpu.Processing.Anyon.fibFusion

/-- Implementation of the Fibonacci sequence satisfying
`fib 0 = 0, fib 1 = 1, fib (n + 2) = fib n + fib (n + 1)`.

*Note:* We use a stream iterator for better performance when compared to the naive recursive
implementation.
-/
theorem fibFusion_eq_nat_fib (n : Nat) : fibFusion n = Nat.fib n := by
  have h := fibAux_eq_nat_fib n 0
  rw [Nat.fib_zero, Nat.fib_one, Nat.zero_add] at h
  rw [fibFusion, seed_eq]
  exact h
