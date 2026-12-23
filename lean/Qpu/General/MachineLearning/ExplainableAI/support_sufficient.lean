import Qpu.General.MachineLearning.ExplainableAI.maskSupport
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- **Explanation sufficiency**: the support of the weights is a sufficient explanation,
since baselining every zero-weight feature leaves the inner product unchanged. -/
theorem support_sufficient (w x b : List Int) (h : x.length = b.length) :
    dot w (maskSupport w x b) = dot w x := by
  induction w generalizing x b with
  | nil => simp [dot]
  | cons a as ih =>
    cases x with
    | nil => cases b with
      | nil => simp [maskSupport, dot]
      | cons _ _ => simp at h
    | cons x xs => cases b with
      | nil => simp at h
      | cons b bs =>
        simp only [List.length_cons, Nat.add_right_cancel_iff] at h
        simp only [maskSupport, dot, ih xs bs h]
        split
        · rename_i ha; rw [ha]; simp
        · rfl

end Qpu.Xai
