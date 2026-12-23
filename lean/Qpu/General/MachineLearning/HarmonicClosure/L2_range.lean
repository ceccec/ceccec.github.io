import Qpu.General.MachineLearning.HarmonicClosure.L2
import Qpu.General.MlDsa.omega

namespace Qpu.Harmonic

theorem L2_range (t : Nat) : 1 ≤ L2 t ∧ L2 t ≤ 30 := by unfold L2; omega

end Qpu.Harmonic
