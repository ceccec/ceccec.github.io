import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

namespace Qpu.Federated

theorem clipZ_bounded (c : Nat) (x : Int) : -(c : Int) ≤ clipZ c x ∧ clipZ c x ≤ c := by
  unfold clipZ; split <;> (try split) <;> omega

end Qpu.Federated
