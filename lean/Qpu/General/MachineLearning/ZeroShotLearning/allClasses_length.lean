import Qpu.General.MachineLearning.ZeroShotLearning.allClasses
import Qpu.General.MachineLearning.ZeroShotLearning.allVecs_length
import Qpu.General.Mint.mint

namespace Qpu.ZeroShot

theorem allClasses_length (d : Nat) : (allClasses d).length = mint d := by
  rw [allClasses, List.length_map, allVecs_length]

end Qpu.ZeroShot
