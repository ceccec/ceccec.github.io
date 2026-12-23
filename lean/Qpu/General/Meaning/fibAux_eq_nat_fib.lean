import Qpu.General.MlDsa.k
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.Anyon.fibAux

/-- The Fibonacci loop started at consecutive Fibonacci numbers advances the index by its fuel. -/
theorem fibAux_eq_nat_fib (k i : Nat) : fibAux k (Nat.fib i) (Nat.fib (i + 1)) = Nat.fib (i + k) := by
  induction k generalizing i with
  | zero => rfl
  | succ k ih =>
    rw [fibAux, ← Nat.fib_add_two, ih (i + 1)]
    congr 1
    omega
