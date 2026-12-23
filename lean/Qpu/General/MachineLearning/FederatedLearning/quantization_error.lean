import Qpu.General.MachineLearning.FederatedLearning.dequantize
import Qpu.General.MachineLearning.FederatedLearning.quantize
import Qpu.General.MlDsa.omega
import Qpu.General.MlKem.q
import Qpu.General.Sha3.b

namespace Qpu.Federated

/-- Quantisation error lies in `[0, q)`. -/
theorem quantization_error (q : Nat) (hq : 0 < q) (x : Int) :
    0 ≤ x - dequantize q (quantize q x) ∧ x - dequantize q (quantize q x) < q := by
  have h1 := Int.emod_nonneg x (b := (q : Int)) (by omega)
  have h2 := Int.emod_lt_of_pos x (b := (q : Int)) (by omega)
  have h3 := Int.emod_def x (q : Int)
  unfold dequantize quantize
  rw [Int.mul_comm] at h3
  omega

end Qpu.Federated
