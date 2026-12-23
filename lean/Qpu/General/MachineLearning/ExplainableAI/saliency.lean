import Qpu.General.MachineLearning.ExplainableAI.Linear

namespace Qpu.Xai

/-- Gradient-based saliency of a linear model: `|wᵢ|`. -/
def saliency (m : Linear) : List Nat := m.weights.map Int.natAbs





end Qpu.Xai
