import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.Processing.QuantumGate.S

namespace Qpu.Xai

/-- Propagate through all layers. -/
def propagateAll : List Nat → List (List (List Nat)) → List Nat
  | R, [] => R
  | _, S :: Ss => propagateAll (propagate S) Ss



end Qpu.Xai
