import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftDepth

/-- Depth never shrinks as the register grows, for all register pairs. -/
theorem qftDepth_monotone {q q' : Nat} (h : q ≤ q') : qftDepth q ≤ qftDepth q' := by
  rw [qftDepth, qftDepth]
  omega
