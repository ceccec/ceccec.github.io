import Qpu.Application.Qaoa.qaoaX
import Qpu.General.MlKem.q

/-- One more layer costs q more mixer gates, for every qubit count. -/
theorem qaoaX_succ_layer (p q : Nat) : qaoaX (p + 1) q = qaoaX p q + q := by
  rw [qaoaX, qaoaX, Nat.add_mul, Nat.one_mul]
