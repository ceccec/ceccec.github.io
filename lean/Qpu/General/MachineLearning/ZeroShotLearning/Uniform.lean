import Qpu.General.MachineLearning.ZeroShotLearning.Class
import Qpu.General.Octave.c

namespace Qpu.ZeroShot

/-- All attribute vectors in the list have length `dim`. -/
def Uniform (dim : Nat) (cs : List Class) : Prop := ∀ c ∈ cs, c.attr.length = dim

instance (dim : Nat) (cs : List Class) : Decidable (Uniform dim cs) :=
  inferInstanceAs (Decidable (∀ c ∈ cs, c.attr.length = dim))


end Qpu.ZeroShot
