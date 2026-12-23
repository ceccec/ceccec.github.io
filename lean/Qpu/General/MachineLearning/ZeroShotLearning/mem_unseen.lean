import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.split
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- The unseen candidates are exactly the pool members the predicate rejects. -/
theorem mem_unseen (isSeen : Class → Bool) (cs : List Class) (c : Class) :
    c ∈ (split isSeen cs).2 ↔ c ∈ cs ∧ isSeen c = false := by
  simp [split, List.mem_filter]

end Qpu.ZeroShot
