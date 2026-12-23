import Qpu.General.HexbitChallenges.register

namespace HexbitChallenge

/-- The ledger's lines sum to 8201 handles holding 1000522 qubits. -/
theorem billed_handles_and_qubits : ledger.sum = 8201 ∧ ledger.sum * register = 1000522 := by decide +kernel

end HexbitChallenge
