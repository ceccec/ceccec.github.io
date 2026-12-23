import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.MachineLearning.ZeroShotLearning.allClasses
import Qpu.General.MachineLearning.ZeroShotLearning.allVecs_nodup

namespace Qpu.ZeroShot

theorem allClasses_distinct (d : Nat) : Distinct (allClasses d) := by
  unfold Distinct allClasses
  exact List.pairwise_map.mpr (allVecs_nodup d)

end Qpu.ZeroShot
