import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftStates

/-- The output dimension is never zero, for every qubit count. -/
theorem qftStates_pos (q : Nat) : 0 < qftStates q := Nat.pow_pos (Nat.succ_pos 1)
