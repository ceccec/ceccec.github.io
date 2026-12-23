import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftStates
import Qpu.Processing.Qft.qftStates_growth
import Qpu.Processing.Qft.qftStates_pos

/-- The state space strictly grows with every added qubit, at every size. -/
theorem qftStates_strict_growth (q : Nat) : qftStates q < qftStates (q + 1) := by
  rw [qftStates_growth]
  have h := qftStates_pos q
  omega
