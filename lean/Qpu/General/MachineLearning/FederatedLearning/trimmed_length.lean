import Qpu.General.MachineLearning.FederatedLearning.sortZ_length
import Qpu.General.MachineLearning.FederatedLearning.trimmed
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem trimmed_length (f : Nat) (l : List Int) (hf : 2 * f ≤ l.length) :
    (trimmed f l).length = l.length - 2 * f := by
  simp only [trimmed, List.length_take, List.length_drop, sortZ_length]; omega

end Qpu.Federated
