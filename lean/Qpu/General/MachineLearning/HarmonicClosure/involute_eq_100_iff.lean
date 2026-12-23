import Qpu.General.MachineLearning.HarmonicClosure.Involute
import Qpu.General.MachineLearning.HarmonicClosure.L1
import Qpu.General.MachineLearning.HarmonicClosure.L2
import Qpu.General.MachineLearning.HarmonicClosure.L3
import Qpu.General.MachineLearning.HarmonicClosure.L4
import Qpu.General.MachineLearning.HarmonicClosure.L5
import Qpu.General.MachineLearning.HarmonicClosure.L6
import Qpu.General.MlDsa.omega

namespace Qpu.Harmonic

/-- The chain returns 100 exactly when the residue of `t` modulo 60 lies in `[23, 28]` or `[53, 58]`
(so that `L2 (L1 t) ≥ 25`, i.e. `L3 ≥ 600`); otherwise it returns 0. -/
theorem involute_eq_100_iff (t : Nat) :
    Involute t = 100 ↔ (23 ≤ t % 60 ∧ t % 60 ≤ 28) ∨ (53 ≤ t % 60 ∧ t % 60 ≤ 58) := by
  unfold Involute L1 L2 L3 L4 L5 L6
  by_cases h : 600 ≤ ((t % 60 + 1) % 30 + 1) * 24
  · simp only [h, ite_true]
    simp
    omega
  · have h' : ((t % 60 + 1) % 30 + 1) * 24 ≠ 600 := by omega
    simp only [h, ite_false, h']
    simp
    omega

end Qpu.Harmonic
