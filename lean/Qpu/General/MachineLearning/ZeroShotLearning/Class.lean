import Qpu.General.MachineLearning.ExplainableAI.attr
import Qpu.General.MachineLearning.ZeroShotLearning.Attr

namespace Qpu.ZeroShot

/-- A class: an identifier and its attribute description. -/
structure Class where
  id : Nat
  attr : Attr
deriving Repr, DecidableEq


end Qpu.ZeroShot
