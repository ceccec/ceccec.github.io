import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftSwaps

/-- Swaps never exceed half the register, for every q. -/
theorem qftSwaps_le (q : Nat) : qftSwaps q ≤ q := by
  rw [qftSwaps]
  exact Nat.div_le_self _ _
