import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- Pairwise distinct attribute vectors. -/
def Distinct (cs : List Class) : Prop := cs.Pairwise (fun c d => c.attr ≠ d.attr)

instance (cs : List Class) : Decidable (Distinct cs) :=
  inferInstanceAs (Decidable (cs.Pairwise (fun c d => c.attr ≠ d.attr)))







end Qpu.ZeroShot
