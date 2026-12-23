import Qpu.Communication.QuantumCommunication.superdense

namespace QuantumCommunication

/-- each of the four messages decodes to exactly its own basis state: one qubit carries two classical bits -/
theorem superdense_exact : ∀ m, m < 4 → ∀ r, r < 4 → (superdense m r ≠ 0 ↔ r = m) := by decide +kernel

end QuantumCommunication
