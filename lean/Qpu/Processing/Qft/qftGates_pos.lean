import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftGates

/-- Any nonempty register pays at least one gate, for every q ≥ 1. -/
theorem qftGates_pos (q : Nat) (h : 0 < q) : 0 < qftGates q := by
  rw [qftGates]
  have h2 : 1 * 2 ≤ q * (q + 1) := Nat.mul_le_mul h (by omega : 2 ≤ q + 1)
  exact Nat.div_pos h2 (Nat.succ_pos 1)
