import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem split_cover (isSeen : Class → Bool) {cs : List Class} {c : Class} (h : c ∈ cs) :
    c ∈ (split isSeen cs).1 ∨ c ∈ (split isSeen cs).2 := by
  simp only [split, List.mem_filter]
  cases hs : isSeen c <;> simp [h]

end Qpu.ZeroShot
