import Qpu.Communication.QuantumCommunication.pauliEigen
import Qpu.Communication.QuantumCommunication.reduced2
import Qpu.Communication.QuantumCommunication.sentFrom

namespace QuantumCommunication

/-- no signalling: before the corrections, qubit 2 alone is in the same state for every Pauli eigenstate input, diagonal with equal weights -/
theorem teleport_no_signalling : ∀ s, s < 6 → reduced2 (sentFrom (pauliEigen s)) 0 1 = 0 ∧ reduced2 (sentFrom (pauliEigen s)) 1 0 = 0 ∧ reduced2 (sentFrom (pauliEigen s)) 0 0 = reduced2 (sentFrom (pauliEigen s)) 1 1 := by decide +kernel

end QuantumCommunication
