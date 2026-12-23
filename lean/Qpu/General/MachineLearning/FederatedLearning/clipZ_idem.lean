import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.MachineLearning.FederatedLearning.clipZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.clipZ_of_bounded
import Qpu.General.Octave.c

namespace Qpu.Federated

theorem clipZ_idem (c : Nat) (x : Int) : clipZ c (clipZ c x) = clipZ c x :=
  clipZ_of_bounded c _ (clipZ_bounded c x)

end Qpu.Federated
