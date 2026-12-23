import Qpu.General.MachineLearning.ExplainableAI.hamming_self
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.Physics.HilbertSpace.i
import Qpu.Processing.QuantumErrorCorrection.hamming

namespace Qpu.Xai

theorem hamming_set_le_one (x : List Int) (i : Nat) (v : Int) : hamming x (x.set i v) ≤ 1 := by
  induction i generalizing x with
  | zero =>
    cases x with
    | nil => simp [hamming]
    | cons a as => simp only [List.set_cons_zero, hamming, hamming_self]; split <;> omega
  | succ i ih =>
    cases x with
    | nil => simp [hamming]
    | cons a as => simp only [List.set_cons_succ, hamming, ite_true]; have := ih as; omega

end Qpu.Xai
