import Qpu.General.MachineLearning.FederatedLearning.avgZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.trimmedMean
import Qpu.General.MachineLearning.FederatedLearning.trimmed_length
import Qpu.General.MachineLearning.FederatedLearning.trimmed_mem_bounded
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem trimmedMean_bounded (l : List Int) (lo hi : Int) (f : Nat)
    (hlo : l.countP (fun x => decide (x < lo)) ≤ f) (hhi : l.countP (fun x => decide (hi < x)) ≤ f)
    (hf : 2 * f < l.length) : lo ≤ trimmedMean f l ∧ trimmedMean f l ≤ hi :=
  avgZ_bounded lo hi _ (by rw [trimmed_length f l (by omega)]; omega)
    (trimmed_mem_bounded l lo hi f hlo hhi hf)

end Qpu.Federated
