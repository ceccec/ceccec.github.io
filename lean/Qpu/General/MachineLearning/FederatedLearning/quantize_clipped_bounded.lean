import Qpu.General.MachineLearning.FederatedLearning.clipZ
import Qpu.General.MachineLearning.FederatedLearning.clipZ_bounded
import Qpu.General.MachineLearning.FederatedLearning.quantize
import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.Federated

/-- A clipped value quantises into the finite range `[(−c)/q, c/q]` (the compression levels). -/
theorem quantize_clipped_bounded (q c : Nat) (hq : 0 < q) (x : Int) :
    (-(c : Int)) / q ≤ quantize q (clipZ c x) ∧ quantize q (clipZ c x) ≤ (c : Int) / q := by
  have hb := clipZ_bounded c x
  have hq' : (0 : Int) < q := by omega
  exact ⟨Int.ediv_le_ediv hq' hb.1, Int.ediv_le_ediv hq' hb.2⟩

end Qpu.Federated
