import Qpu.General.MachineLearning.ExplainableAI.mask
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.General.Sha3.w
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumGate.S
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- **SHAP**: the marginal contribution of feature `i` to *any* coalition `S` is the
linear attribution `wᵢ (xᵢ − bᵢ)`. Since the Shapley value is a weighted average of
marginal contributions with weights summing to one, it equals this attribution. -/
theorem shap_marginal_constant (w : List Int) (S : List Bool) (x b : List Int) (i : Nat)
    (hi : i < S.length) (hx : S.length = x.length) (hb : x.length = b.length) :
    dot w (mask (S.set i true) x b) - dot w (mask (S.set i false) x b) =
      w.getD i 0 * (x.getD i 0 - b.getD i 0) := by
  induction i generalizing w S x b with
  | zero =>
    cases S with
    | nil => simp at hi
    | cons s ss =>
      cases x with
      | nil => simp at hx
      | cons x xs =>
        cases b with
        | nil => simp at hb
        | cons b bs =>
          cases w with
          | nil => simp [dot]
          | cons w ws =>
            simp only [List.set_cons_zero, mask, dot, List.getD_cons_zero, Bool.false_eq_true,
              ite_true, ite_false]
            rw [Int.mul_sub]
            omega
  | succ i ih =>
    cases S with
    | nil => simp at hi
    | cons s ss =>
      cases x with
      | nil => simp at hx
      | cons x xs =>
        cases b with
        | nil => simp at hb
        | cons b bs =>
          simp only [List.length_cons, Nat.add_lt_add_iff_right, Nat.add_right_cancel_iff] at hi hx hb
          cases w with
          | nil => simp [dot]
          | cons w ws =>
            simp only [List.set_cons_succ, mask, dot, List.getD_cons_succ]
            have := ih ws ss xs bs hi hx hb
            omega

end Qpu.Xai
