import Qpu.General.MachineLearning.HarmonicClosure.Involute
import Qpu.General.MachineLearning.HarmonicClosure.L1
import Qpu.General.MachineLearning.HarmonicClosure.L2
import Qpu.General.MachineLearning.HarmonicClosure.L3
import Qpu.General.MachineLearning.HarmonicClosure.L4
import Qpu.General.MachineLearning.HarmonicClosure.L5
import Qpu.General.MachineLearning.HarmonicClosure.L6
import Qpu.General.MlDsa.omega

namespace Qpu.Harmonic

theorem involute_values (t : Nat) : Involute t = 100 ∨ Involute t = 0 := by
  unfold Involute L1 L2 L3 L4 L5 L6
  by_cases h : 600 ≤ ((t % 60 + 1) % 30 + 1) * 24
  · simp [h]
  · have h' : ((t % 60 + 1) % 30 + 1) * 24 ≠ 600 := by omega
    simp [h, h']

end Qpu.Harmonic
