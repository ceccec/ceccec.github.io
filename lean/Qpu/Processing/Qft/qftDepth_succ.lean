import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.Processing.Qft.qftDepth

/-- The next qubit adds exactly two layers of depth, once the register is
    nonempty — the q = 0 edge, where truncated subtraction fires, is excluded. -/
theorem qftDepth_succ (q : Nat) (h : 0 < q) : qftDepth (q + 1) = qftDepth q + 2 := by
  rw [qftDepth, qftDepth]
  omega
