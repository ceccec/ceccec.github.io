import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.MlDsa.omega
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem split_length (isSeen : Class → Bool) (cs : List Class) :
    (split isSeen cs).1.length + (split isSeen cs).2.length = cs.length := by
  induction cs with
  | nil => rfl
  | cons c cs ih =>
    simp only [split, List.filter_cons] at ih ⊢
    cases isSeen c <;> simp <;> omega

end Qpu.ZeroShot
