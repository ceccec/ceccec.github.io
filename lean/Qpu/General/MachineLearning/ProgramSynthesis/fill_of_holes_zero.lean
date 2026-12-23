import Qpu.General.MachineLearning.ProgramSynthesis.Sketch
import Qpu.General.MachineLearning.ProgramSynthesis.fill
import Qpu.General.MachineLearning.ProgramSynthesis.holes
import Qpu.General.MlDsa.omega
import Qpu.General.Sha3.b

namespace Qpu.ProgramSynthesis

/-- Sketch "hof_unification_exists", replaced by rigidity: a hole-free sketch denotes one program
whatever it is instantiated with. -/
theorem fill_of_holes_zero : ∀ (sk : Sketch), holes sk = 0 → ∀ e e', fill sk e = fill sk e'
  | .hole, h, _, _ => by simp [holes] at h
  | .lit _, _, _, _ => rfl
  | .var, _, _, _ => rfl
  | .add a b, h, e, e' => by
    simp only [holes] at h
    simp only [fill]
    rw [fill_of_holes_zero a (by omega) e e', fill_of_holes_zero b (by omega) e e']
  | .mul a b, h, e, e' => by
    simp only [holes] at h
    simp only [fill]
    rw [fill_of_holes_zero a (by omega) e e', fill_of_holes_zero b (by omega) e e']

end Qpu.ProgramSynthesis
