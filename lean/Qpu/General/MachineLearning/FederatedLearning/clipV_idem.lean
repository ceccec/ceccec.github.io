import Qpu.General.MachineLearning.FederatedLearning.clipV
import Qpu.General.MachineLearning.FederatedLearning.clipZ_idem
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

theorem clipV_idem {d : Nat} (c : Nat) (u : Vec d) : clipV c (clipV c u) = clipV c u := by
  funext i; exact clipZ_idem c (u i)

end Qpu.Federated
