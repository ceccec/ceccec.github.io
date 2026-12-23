import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Fusion.fusionEntropy

/-- One more fusion level exactly doubles the entropy, for every nn. -/
theorem fusionEntropy_doubles (nn : Nat) : fusionEntropy (nn + 1) = 2 * fusionEntropy nn := by
  rw [fusionEntropy, fusionEntropy, mintOf_succ]
  omega
