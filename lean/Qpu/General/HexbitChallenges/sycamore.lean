import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.handles
import Qpu.Processing.QuantumProcessor.ReadoutResonator

namespace HexbitChallenge

/-- Sycamore's 54 qubits (textbook_sycamore_couplers) fit one handle. -/
theorem sycamore : handles 54 = 1 ∧ covers 54 = true := by decide +kernel

end HexbitChallenge
