import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftGates

/-- The triangular recurrence: the QFT on q+1 qubits costs exactly q+1 more gates
    than on q, for every q. -/
theorem qftGates_succ (q : Nat) : qftGates (q + 1) = qftGates q + (q + 1) := by
  rw [qftGates, qftGates]
  rw [show (q + 1) * (q + 1 + 1) = q * (q + 1) + (q + 1) * 2 from by
    rw [Nat.mul_comm (q + 1) (q + 1 + 1), Nat.add_mul (q + 1) 1 (q + 1), Nat.add_mul q 1 (q + 1)]; omega]
  exact Nat.add_mul_div_right _ _ (Nat.succ_pos 1)
