import Qpu.General.MlDsa.omega
import Qpu.Processing.Anyon.isingFusion
import Qpu.Processing.Anyon.isingFusion_pos
import Qpu.Processing.Anyon.isingFusion_succ

/-- Ising growth is strict at every nonempty count: a pair genuinely doubles. -/
theorem isingFusion_strict_growth (m : Nat) (h : 0 < m) : isingFusion m < isingFusion (m + 1) := by
  rw [isingFusion_succ m h]
  have hp := isingFusion_pos m
  omega
