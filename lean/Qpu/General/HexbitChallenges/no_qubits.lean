import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.handles

namespace HexbitChallenge

/-- A challenge that asks for no qubits takes no handle. -/
theorem no_qubits : handles 0 = 0 ∧ covers 0 = true := by decide +kernel

end HexbitChallenge
