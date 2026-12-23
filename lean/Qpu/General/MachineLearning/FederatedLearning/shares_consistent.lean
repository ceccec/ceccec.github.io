import Qpu.General.MachineLearning.FederatedLearning.addV
import Qpu.General.MachineLearning.FederatedLearning.coord
import Qpu.General.MachineLearning.FederatedLearning.shares
import Qpu.General.MachineLearning.FederatedLearning.subV
import Qpu.General.MachineLearning.FederatedLearning.sumV
import Qpu.General.MachineLearning.FederatedLearning.sumZ_cons
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.Vec
import Qpu.Physics.HilbertSpace.i

namespace Qpu.Federated

/-- Hiding one mask: whatever the observed head share and the other masks, every alternative
secret `s'` admits a mask `m'` reproducing exactly those observed shares. Together with
`shares_tail_independent` this is: any `k − 1` of `k` shares are consistent with every secret. -/
theorem shares_consistent {d : Nat} (s s' m : Vec d) (ms : List (Vec d)) :
    ∃ m' : Vec d, (shares s' (m' :: ms)).head? = (shares s (m :: ms)).head? ∧
      (shares s' (m' :: ms)).tail.tail = (shares s (m :: ms)).tail.tail := by
  refine ⟨addV m (subV s' s), ?_, rfl⟩
  simp only [shares, List.head?]
  congr 1
  funext i
  simp only [subV, addV, sumV, coord, List.map_cons, sumZ_cons]
  omega

end Qpu.Federated
