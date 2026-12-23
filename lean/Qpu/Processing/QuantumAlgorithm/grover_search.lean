import Qpu.Processing.QuantumAlgorithm.grover

namespace QuantumAlgorithm

/-- one Grover iteration over four items leaves all weight on the marked item -/
theorem grover_search : ∀ m, m < 4 → ∀ r, r < 4 → (grover m r ≠ 0 ↔ r = m) := by decide +kernel

end QuantumAlgorithm
