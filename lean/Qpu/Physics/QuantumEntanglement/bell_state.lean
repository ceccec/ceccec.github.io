import Qpu.Physics.QuantumEntanglement.bell

namespace QuantumEntanglement

/-- the Bell state is supported on exactly 00 and 11, with equal weight -/
theorem bell_state : (∀ r, r < 4 → (bell r ≠ 0 ↔ r = 0 ∨ r = 3)) ∧ (bell 0).normSq = (bell 3).normSq := by decide

end QuantumEntanglement
