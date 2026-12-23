import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Clip every coordinate of an update. -/
def clipV {d : Nat} (c : Nat) (u : Vec d) : Vec d := fun i => clipZ c (u i)









end Qpu.Federated
