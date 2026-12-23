import Qpu.General.MachineLearning.FederatedLearning.avgZ
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Federated averaging: the coordinate-wise integer average. -/
def avgV {d : Nat} (us : List (Vec d)) : Vec d := fun i => avgZ (coord i us)







end Qpu.Federated
