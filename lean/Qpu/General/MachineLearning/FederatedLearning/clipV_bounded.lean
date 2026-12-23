import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipZ_bounded
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

theorem clipV_bounded {d : Nat} (c : Nat) (u : Vec d) (i : Fin d) :
    -(c : Int) ≤ clipV c u i ∧ clipV c u i ≤ c := clipZ_bounded c (u i)

end Qpu.Federated
