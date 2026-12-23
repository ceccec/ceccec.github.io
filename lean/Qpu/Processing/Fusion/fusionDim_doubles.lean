import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Fusion.fusionDim

/-- One more fusion level exactly doubles the dimension, for every nn. -/
theorem fusionDim_doubles (nn : Nat) : fusionDim (nn + 1) = 2 * fusionDim nn := by
  rw [fusionDim, fusionDim, mintOf_succ]
  omega
