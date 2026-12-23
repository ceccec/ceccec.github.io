import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.Sha3.l

namespace Qpu.Federated

/-- Drop the `f` smallest and `f` largest values. -/
def trimmed (f : Nat) (l : List Int) : List Int := ((sortZ l).drop f).take (l.length - 2 * f)




end Qpu.Federated
