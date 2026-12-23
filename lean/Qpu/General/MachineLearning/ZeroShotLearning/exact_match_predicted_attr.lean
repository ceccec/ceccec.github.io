import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.Uniform
import Qpu.General.MachineLearning.ZeroShotLearning.agree_eq_length_iff
import Qpu.General.MachineLearning.ZeroShotLearning.exact_match_predicted_score
import Qpu.General.MachineLearning.ZeroShotLearning.predict
import Qpu.General.MachineLearning.ZeroShotLearning.predict_mem
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- With uniform attribute length, the predicted class carries the query's vector. -/
theorem exact_match_predicted_attr (q : Attr) {c d : Class} {cs : List Class}
    (hu : Uniform q.length cs) (hc : c ∈ cs) (h : c.attr = q) (hd : predict q cs = some d) :
    d.attr = q := by
  have hs := exact_match_predicted_score q hc h hd
  have hl : q.length = d.attr.length := (hu d (predict_mem q hd)).symm
  exact ((agree_eq_length_iff q d.attr hl).mp hs).symm

end Qpu.ZeroShot
