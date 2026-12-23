import Qpu.General.MachineLearning.ZeroShotLearning.allVecs
import Qpu.General.Sha3.w

namespace Qpu.ZeroShot

theorem allVecs_uniform (d : Nat) : ∀ v ∈ allVecs d, v.length = d := by
  induction d with
  | zero => intro v hv; simp [allVecs] at hv; rw [hv]; rfl
  | succ d ih =>
    intro v hv
    simp only [allVecs, List.mem_append, List.mem_map] at hv
    rcases hv with ⟨w, hw, rfl⟩ | ⟨w, hw, rfl⟩ <;> simp [ih w hw]

end Qpu.ZeroShot
