import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.handles

namespace HexbitChallenge

/-- The roadmap's million physical qubits take 8197 handles. -/
theorem roadmap : handles 1000000 = 8197 ∧ covers 1000000 = true := by decide +kernel

end HexbitChallenge
