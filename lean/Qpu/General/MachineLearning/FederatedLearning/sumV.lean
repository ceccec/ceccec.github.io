import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- The server's coordinate-wise sum of the updates. -/
def sumV {d : Nat} (us : List (Vec d)) : Vec d := fun i => sumZ (coord i us)


end Qpu.Federated
