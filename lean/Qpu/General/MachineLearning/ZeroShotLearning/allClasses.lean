import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.allVecs
import Qpu.General.MachineLearning.ZeroShotLearning.code

namespace Qpu.ZeroShot

/-- The bound is sharp: `mint dim` pairwise distinct classes of length `dim` exist. -/
def allClasses (d : Nat) : List Class := (allVecs d).map (fun v => ⟨code v, v⟩)






end Qpu.ZeroShot
