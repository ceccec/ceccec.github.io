import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftSwaps

/-- More qubits never mean fewer swaps, for all register pairs. -/
theorem qftSwaps_monotone {q q' : Nat} (h : q ≤ q') : qftSwaps q ≤ qftSwaps q' := by
  rw [qftSwaps, qftSwaps]
  exact Nat.div_le_div_right h
