import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumErrorCorrection.hamming

namespace Qpu.Xai

theorem hamming_le_length (x y : List Int) : hamming x y ≤ x.length := by
  induction x generalizing y with
  | nil => simp [hamming]
  | cons a as ih =>
    cases y with
    | nil => simp [hamming]
    | cons b bs =>
      simp only [hamming, List.length_cons]
      have := ih bs
      split <;> omega

end Qpu.Xai
