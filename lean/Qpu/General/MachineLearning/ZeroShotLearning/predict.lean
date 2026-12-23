import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.score
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Argmax over a candidate list; on a tie the earlier class wins. -/
def predict (q : Attr) : List Class → Option Class
  | [] => none
  | c :: cs =>
    match predict q cs with
    | none => some c
    | some d => if score q c < score q d then some d else some c
















end Qpu.ZeroShot
