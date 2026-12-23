import Qpu.General.MachineLearning.FederatedLearning.halve
import Qpu.General.MachineLearning.FederatedLearning.halving_converges
import Qpu.General.MachineLearning.FederatedLearning.lt_mintOf_self

namespace Qpu.Federated

/-- Rounds needed: from loss `L`, `L` rounds suffice. -/
theorem rounds_suffice (L : Nat) : halve L L = 0 := halving_converges L L (lt_mintOf_self L)

end Qpu.Federated
