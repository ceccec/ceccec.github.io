import Qpu.General.MachineLearning.FederatedLearning.avgZ
import Qpu.General.MachineLearning.FederatedLearning.trimmed
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- The trimmed mean: the integer average of the trimmed values. -/
def trimmedMean (f : Nat) (l : List Int) : Int := avgZ (trimmed f l)



end Qpu.Federated
