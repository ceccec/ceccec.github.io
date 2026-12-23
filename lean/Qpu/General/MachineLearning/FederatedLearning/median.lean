import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- The median: the middle element of the sorted list (`0` for the empty list). -/
def median (l : List Int) : Int := (sortZ l).getD (l.length / 2) 0




end Qpu.Federated
