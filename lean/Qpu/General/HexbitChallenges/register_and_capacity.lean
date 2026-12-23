import Qpu.General.HexbitChallenges.register
import Qpu.General.Sha3.capacity

namespace HexbitChallenge

/-- One handle holds 122 qubits and the register addresses 4294967296 handles. -/
theorem register_and_capacity : register = 122 ∧ capacity = 4294967296 := by decide +kernel

end HexbitChallenge
