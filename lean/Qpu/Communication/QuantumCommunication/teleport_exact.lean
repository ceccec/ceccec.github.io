import Qpu.Communication.QuantumCommunication.teleport
import Qpu.General.Sha3.b

namespace QuantumCommunication

/-- every outcome of qubits 0 and 1 leaves qubit 2 holding the input, with equal weight -/
theorem teleport_exact : ∀ b, b < 2 → ∀ r, r < 8 → teleport b r = if r % 2 = b then 1 else 0 := by decide +kernel

end QuantumCommunication
