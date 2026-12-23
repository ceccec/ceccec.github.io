import Qpu.General.MachineLearning.ExplainableAI.Linear
import Qpu.General.MachineLearning.ExplainableAI.hamming_set_le_one
import Qpu.General.MachineLearning.ExplainableAI.sensitivity_eq_weight
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumErrorCorrection.hamming

namespace Qpu.Xai

/-- **Counterfactual explanation**: any feature with nonzero weight yields an input at
Hamming distance at most one whose prediction differs. -/
theorem counterfactual_exists (m : Linear) (x : List Int) (i : Nat) (hi : i < x.length)
    (hw : m.weights.getD i 0 ≠ 0) :
    ∃ y : List Int, hamming x y ≤ 1 ∧ m.eval y ≠ m.eval x := by
  refine ⟨x.set i (x.getD i 0 + 1), hamming_set_le_one x i _, ?_⟩
  have h := sensitivity_eq_weight m x i 1 hi
  rw [Int.mul_one] at h
  omega

end Qpu.Xai
