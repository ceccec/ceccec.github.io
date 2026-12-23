import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.code
import Qpu.General.MachineLearning.ZeroShotLearning.code_inj
import Qpu.General.MachineLearning.ZeroShotLearning.code_lt
import Qpu.General.MachineLearning.ZeroShotLearning.nodup_lt_length_le
import Qpu.General.Mint.mint
import Qpu.General.Octave.c
import Qpu.General.Sha3.b

namespace Qpu.ZeroShot

/-- The pigeonhole bound: pairwise distinct attribute vectors of length `dim` number at
most `mint dim = 2^dim`. -/
theorem distinct_le_mint {dim : Nat} {cs : List Class} (hu : Uniform dim cs) (hd : Distinct cs) :
    cs.length ≤ mint dim := by
  have hnd : (cs.map (fun c => code c.attr)).Nodup := by
    unfold List.Nodup
    refine List.Pairwise.map _ (fun a b (h : code a.attr ≠ code b.attr) => h) ?_
    exact hd.imp_of_mem (fun {a b} ha hb hne hc =>
      hne (code_inj a.attr b.attr ((hu a ha).trans (hu b hb).symm) hc))
  have hlt : ∀ x ∈ cs.map (fun c => code c.attr), x < mint dim := by
    intro x hx
    obtain ⟨c, hc, rfl⟩ := List.mem_map.mp hx
    have := code_lt c.attr
    rw [hu c hc] at this
    exact this
  have := nodup_lt_length_le (mint dim) _ hnd hlt
  rwa [List.length_map] at this

end Qpu.ZeroShot
