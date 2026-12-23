import Qpu.General.MachineLearning.FederatedLearning.sumZ
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Integer average (floor division by the client count). -/
def avgZ (l : List Int) : Int := sumZ l / (l.length : Int)




end Qpu.Federated
