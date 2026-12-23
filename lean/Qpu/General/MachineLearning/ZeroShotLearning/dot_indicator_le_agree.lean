import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MachineLearning.ZeroShotLearning.indicator
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b
import Qpu.Processing.QuantumGate.dot

namespace Qpu.ZeroShot

/-- The dot product of indicator vectors counts shared `true` attributes, which are
in particular agreements. -/
theorem dot_indicator_le_agree (a b : Attr) : dot (indicator a) (indicator b) ≤ agree a b := by
  induction a generalizing b with
  | nil => simp [indicator, dot]
  | cons x xs ih =>
    cases b with
    | nil => simp [indicator, dot, agree]
    | cons y ys =>
      have := ih ys
      cases x <;> cases y <;> simp [indicator, dot, agree] at this ⊢ <;> omega

end Qpu.ZeroShot
