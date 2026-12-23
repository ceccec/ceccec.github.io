import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.Octave.c
import Qpu.Physics.HilbertSpace.Vec

namespace Qpu.Federated

/-- The server's view: it sums every share of every client. -/
def secureAggregate {d : Nat} (cs : List (Vec d × List (Vec d))) : Vec d :=
  sumV (cs.flatMap (fun c => shares c.1 c.2))




end Qpu.Federated
