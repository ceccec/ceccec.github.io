import Qpu.General.Lattice.faces
import Qpu.General.Lattice.hexbit
import Qpu.General.MachineLearning.FederatedLearning.byzantine_median
import Qpu.General.MachineLearning.FederatedLearning.lattice_instance
import Qpu.General.MachineLearning.FederatedLearning.median
import Qpu.General.MachineLearning.FederatedLearning.outside
import Qpu.General.Sha3.l

namespace Qpu.Federated

theorem byzantine_lattice (l : List Int) (lo hi : Int) (hlen : l.length = faces)
    (hbad : l.countP (outside lo hi) ≤ hexbit) : lo ≤ median l ∧ median l ≤ hi :=
  byzantine_median l lo hi hexbit (by rw [hlen]; decide) hbad (by rw [hlen]; exact lattice_instance)

end Qpu.Federated
