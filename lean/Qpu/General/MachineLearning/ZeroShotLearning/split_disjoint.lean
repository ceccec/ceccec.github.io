import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

theorem split_disjoint (isSeen : Class → Bool) (cs : List Class) {c : Class}
    (h : c ∈ (split isSeen cs).1) : c ∉ (split isSeen cs).2 := by
  simp only [split, List.mem_filter] at h ⊢
  simp [h.2]

end Qpu.ZeroShot
