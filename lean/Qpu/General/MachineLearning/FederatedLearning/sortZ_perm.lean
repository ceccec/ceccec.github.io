import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem sortZ_perm (l : List Int) : (sortZ l).Perm l := List.mergeSort_perm l _

end Qpu.Federated
