import Qpu.General.MachineLearning.ProgramSynthesis.propagate
import Qpu.Processing.QuantumGate.S

namespace Qpu.Xai

/-- A chain of layers is conserving when each split sums to its upper neuron's relevance. -/
def Chain : List Nat → List (List (List Nat)) → Prop
  | _, [] => True
  | R, S :: Ss => S.map List.sum = R ∧ Chain (propagate S) Ss


end Qpu.Xai
