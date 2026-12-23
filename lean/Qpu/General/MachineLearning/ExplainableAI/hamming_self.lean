import Qpu.Processing.QuantumErrorCorrection.hamming

namespace Qpu.Xai

theorem hamming_self (x : List Int) : hamming x x = 0 := by
  induction x with
  | nil => rfl
  | cons a as ih => simp [hamming, ih]

end Qpu.Xai
