import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.median
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Coordinate-wise median of the updates. -/
def medianV {d : Nat} (us : List (Vec d)) : Vec d := fun i => median (coord i us)


end Qpu.Federated
