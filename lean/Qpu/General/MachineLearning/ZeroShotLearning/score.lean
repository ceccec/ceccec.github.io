import Qpu.General.MachineLearning.ZeroShotLearning.Attr
import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.MachineLearning.ZeroShotLearning.agree
import Qpu.General.MlKem.q
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Compatibility of a query with a class. -/
def score (q : Attr) (c : Class) : Nat := agree q c.attr


end Qpu.ZeroShot
