import Qpu.General.MachineLearning.ExplainableAI.attr
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- **Attribution additivity / completeness** on the inner product: the attributions
sum to the change of the inner product, for any weights, when input and baseline
have the same length. Tactic: induction on the weights, `omega` on the arithmetic. -/
theorem attr_sum (w x b : List Int) (h : x.length = b.length) :
    (attr w x b).sum = dot w x - dot w b := by
  induction w generalizing x b with
  | nil => simp [attr, dot]
  | cons w ws ih =>
    cases x with
    | nil =>
      cases b with
      | nil => simp [attr, dot]
      | cons _ _ => simp at h
    | cons x xs =>
      cases b with
      | nil => simp at h
      | cons b bs =>
        simp only [List.length_cons, Nat.add_right_cancel_iff] at h
        simp only [attr, dot, List.sum_cons, ih xs bs h]
        rw [Int.mul_sub]
        omega

end Qpu.Xai
