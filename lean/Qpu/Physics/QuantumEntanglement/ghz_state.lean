import Qpu.Physics.QuantumEntanglement.ghz

namespace QuantumEntanglement

/-- the GHZ state is supported on exactly 000 and 111, with equal weight -/
theorem ghz_state : (∀ r, r < 8 → (ghz r ≠ 0 ↔ r = 0 ∨ r = 7)) ∧ (ghz 0).normSq = (ghz 7).normSq := by decide +kernel

end QuantumEntanglement
