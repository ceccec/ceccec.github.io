import Qpu.General.MachineLearning.FederatedLearning.median
import Qpu.General.MachineLearning.FederatedLearning.sortZ
import Qpu.General.MachineLearning.FederatedLearning.sortZ_length
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem median_eq_getElem (l : List Int) (hpos : 0 < l.length) :
    median l = (sortZ l)[l.length / 2]'(by rw [sortZ_length]; omega) := by
  have hk : l.length / 2 < (sortZ l).length := by rw [sortZ_length]; omega
  unfold median
  rw [List.getD_eq_getElem?_getD, List.getElem?_eq_getElem hk]
  rfl

end Qpu.Federated
