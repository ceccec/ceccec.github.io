import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.handles

namespace HexbitChallenge

/-- The 103 qubits of random circuit sampling (textbook_xeb) fit one handle. -/
theorem rcs : handles 103 = 1 ∧ covers 103 = true := by decide +kernel

end HexbitChallenge
