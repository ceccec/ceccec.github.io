import Qpu.Processing.QuantumAlgorithm.balanced
import Qpu.Processing.QuantumAlgorithm.constant
import Qpu.Processing.QuantumAlgorithm.dj

namespace QuantumAlgorithm

/-- one query decides: a constant function leaves all weight on 00, a balanced one leaves none -/
theorem deutsch_jozsa : ∀ f, f < 16 →
    (constant f = true → (dj f 0).normSq = 16) ∧ (balanced f = true → dj f 0 = 0) := by decide +kernel

end QuantumAlgorithm
