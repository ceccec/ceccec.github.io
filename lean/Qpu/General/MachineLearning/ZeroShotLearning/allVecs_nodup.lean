import Qpu.General.MachineLearning.ZeroShotLearning.allVecs
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

theorem allVecs_nodup (d : Nat) : (allVecs d).Nodup := by
  induction d with
  | zero => simp [allVecs]
  | succ d ih =>
    unfold List.Nodup at ih ⊢
    simp only [allVecs]
    refine List.pairwise_append.mpr ⟨?_, ?_, ?_⟩
    · exact List.pairwise_map.mpr (ih.imp (fun h hc => h (List.cons_eq_cons.mp hc).2))
    · exact List.pairwise_map.mpr (ih.imp (fun h hc => h (List.cons_eq_cons.mp hc).2))
    · intro a ha b hb
      obtain ⟨_, _, rfl⟩ := List.mem_map.mp ha
      obtain ⟨_, _, rfl⟩ := List.mem_map.mp hb
      simp

end Qpu.ZeroShot
