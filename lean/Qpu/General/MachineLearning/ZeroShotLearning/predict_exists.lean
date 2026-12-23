import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_none_iff
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem predict_exists (q : Attr) {cs : List Class} (h : cs ≠ []) : ∃ c, predict q cs = some c := by
  cases hp : predict q cs with
  | none => exact absurd ((predict_none_iff q cs).mp hp) h
  | some c => exact ⟨c, rfl⟩

end Qpu.ZeroShot
