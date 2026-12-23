import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

namespace Qpu.Federated

theorem clipZ_of_bounded (c : Nat) (x : Int) (h : -(c : Int) ≤ x ∧ x ≤ c) : clipZ c x = x := by
  unfold clipZ; split <;> (try split) <;> omega

end Qpu.Federated
