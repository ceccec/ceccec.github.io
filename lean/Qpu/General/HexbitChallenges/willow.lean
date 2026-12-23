import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.handles
import Qpu.Processing.QuantumProcessor.Coupler.willow

namespace HexbitChallenge

/-- Willow's 105 qubits (textbook_willow_connectivity) fit one handle. -/
theorem willow : handles 105 = 1 ∧ covers 105 = true := by decide +kernel

end HexbitChallenge
