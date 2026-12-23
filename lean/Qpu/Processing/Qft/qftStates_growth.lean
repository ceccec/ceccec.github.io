import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftStates

/-- One more qubit doubles the state space, for every q. -/
theorem qftStates_growth (q : Nat) : qftStates (q + 1) = 2 * qftStates q := by
  rw [qftStates, qftStates, Nat.pow_succ, Nat.mul_comm]
