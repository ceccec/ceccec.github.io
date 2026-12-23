import Qpu.General.Lattice.hexbit
import Qpu.General.Lattice.n
import Qpu.General.MachineLearning.ExplainableAI.attention_weight_le_total
import Qpu.General.MachineLearning.ExplainableAI.uniform
import Qpu.General.Sha3.w

namespace Qpu.Xai

/-- Concrete instance: uniform attention over the `n = 3` lattice words with weight
`hexbit = 4` has total `n * hexbit`, and every weight is bounded by it. -/
theorem lattice_attention_bounded (w : Nat) (h : w ∈ (uniform n hexbit).weights) :
    w ≤ n * hexbit := attention_weight_le_total (uniform n hexbit) w h

end Qpu.Xai
