import Qpu.Application.Shor.powModAux
import Qpu.General.MlDsa.k

/-- The modular-power loop multiplies its accumulator by `a ^ k`, reduced mod `m`. -/
theorem powModAux_eq (k a m acc : Nat) : powModAux k a m (acc % m) = acc * a ^ k % m := by
  induction k generalizing acc with
  | zero => simp [powModAux]
  | succ k ih =>
    rw [powModAux, ih, pow_succ, Nat.mul_assoc, Nat.mod_mul_mod]
    congr 1
    ring
