import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem sortZ_length (l : List Int) : (sortZ l).length = l.length := List.length_mergeSort l

end Qpu.Federated
