import Qpu.General.MachineLearning.FederatedLearning.halve
import Qpu.General.Mint.mint
import Qpu.General.Mint.mintOf_succ
import Qpu.General.Mint.mintOf_zero
import Qpu.General.MlDsa.omega

namespace Qpu.Federated

/-- A loss below `mint r = 2^r` reaches `0` within `r` halving rounds. -/
theorem halving_converges (r : Nat) : ∀ L, L < mint r → halve r L = 0 := by
  induction r with
  | zero => intro L h; rw [mintOf_zero] at h; show L = 0; omega
  | succ r ih => intro L h; rw [mintOf_succ] at h; exact ih (L / 2) (by omega)

end Qpu.Federated
