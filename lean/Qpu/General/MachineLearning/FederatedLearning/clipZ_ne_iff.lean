import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

namespace Qpu.Federated

/-- Deterministic detection: the clip changes a value exactly when it is out of range. -/
theorem clipZ_ne_iff (c : Nat) (x : Int) : clipZ c x ≠ x ↔ (x < -(c : Int) ∨ (c : Int) < x) := by
  unfold clipZ; split <;> (try split) <;> omega

end Qpu.Federated
