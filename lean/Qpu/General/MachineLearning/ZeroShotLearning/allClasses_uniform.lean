import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.allClasses
import Qpu.General.MachineLearning.ZeroShotLearning.allVecs_uniform
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem allClasses_uniform (d : Nat) : Uniform d (allClasses d) := by
  intro c hc
  obtain ⟨v, hv, rfl⟩ := List.mem_map.mp hc
  exact allVecs_uniform d v hv

end Qpu.ZeroShot
