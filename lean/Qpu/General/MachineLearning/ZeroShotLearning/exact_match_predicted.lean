import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Distinct
import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.distinct_attr_inj
import Qpu.General.MachineLearning.ZeroShotLearning.exact_match_predicted_attr
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_exists
import Qpu.General.MachineLearning.ZeroShotLearning.predict_mem
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Uniform length and distinct vectors: an exact match is *the* prediction. -/
theorem exact_match_predicted (q : Attr) {c : Class} {cs : List Class}
    (hu : Uniform q.length cs) (hd : Distinct cs) (hc : c ∈ cs) (h : c.attr = q) :
    predict q cs = some c := by
  obtain ⟨d, hpd⟩ := predict_exists q (List.ne_nil_of_mem hc)
  have hda := exact_match_predicted_attr q hu hc h hpd
  have : d = c := distinct_attr_inj hd (predict_mem q hpd) hc (hda.trans h.symm)
  rw [hpd, this]

end Qpu.ZeroShot
