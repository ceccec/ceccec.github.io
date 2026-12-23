import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- In a list of pairwise distinct vectors, a shared vector means the same class. -/
theorem distinct_attr_inj {cs : List Class} (hd : Distinct cs) {c d : Class}
    (hc : c ∈ cs) (hdm : d ∈ cs) (h : c.attr = d.attr) : c = d := by
  induction cs with
  | nil => cases hc
  | cons e es ih =>
    have ⟨he, hes⟩ := List.pairwise_cons.mp hd
    rcases List.mem_cons.mp hc with rfl | hc'
    · rcases List.mem_cons.mp hdm with rfl | hd'
      · rfl
      · exact absurd h (he d hd')
    · rcases List.mem_cons.mp hdm with rfl | hd'
      · exact absurd h.symm (he c hc')
      · exact ih hes hc' hd'

end Qpu.ZeroShot
