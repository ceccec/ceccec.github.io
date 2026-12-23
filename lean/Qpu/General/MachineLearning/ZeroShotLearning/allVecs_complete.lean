import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.allVecs
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem allVecs_complete (v : Attr) : v ∈ allVecs v.length := by
  induction v with
  | nil => simp [allVecs]
  | cons b bs ih =>
    simp only [List.length_cons, allVecs, List.mem_append, List.mem_map]
    cases b
    · exact Or.inr ⟨bs, ih, rfl⟩
    · exact Or.inl ⟨bs, ih, rfl⟩

end Qpu.ZeroShot
