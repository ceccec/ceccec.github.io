import Qpu.General.HexbitChallenges.handles
import Qpu.General.HexbitChallenges.register

namespace HexbitChallenge

/-- Dual: one qubit past a handle takes a second handle. -/
theorem one_more_qubit : handles (register + 1) = 2 := by decide +kernel

end HexbitChallenge
