import Qpu.General.MachineLearning.HarmonicClosure.L1
import Qpu.General.MlDsa.omega

namespace Qpu.Harmonic

theorem L1_range (t : Nat) : 1 ≤ L1 t ∧ L1 t ≤ 60 := by unfold L1; omega

end Qpu.Harmonic
