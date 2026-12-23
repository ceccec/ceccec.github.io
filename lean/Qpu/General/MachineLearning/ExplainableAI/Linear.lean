import Qpu.General.Vocabulary.weights
import Qpu.Processing.QuantumGate.dot

namespace Qpu.Xai

/-- A finite additive model: one integer weight per feature and a bias. -/
structure Linear where
  weights : List Int
  bias : Int





/-- Model output. -/
def Linear.eval (m : Linear) (x : List Int) : Int := m.bias + dot m.weights x



end Qpu.Xai
