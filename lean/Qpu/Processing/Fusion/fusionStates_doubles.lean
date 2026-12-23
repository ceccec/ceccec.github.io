import Qpu.General.Mint.mintOf_succ
import Qpu.General.MlDsa.omega
import Qpu.Processing.Fusion.fusionStates

/-- One more fusion level exactly doubles the state count, for every nn. -/
theorem fusionStates_doubles (nn : Nat) : fusionStates (nn + 1) = 2 * fusionStates nn := by
  rw [fusionStates, fusionStates, mintOf_succ]
  omega
