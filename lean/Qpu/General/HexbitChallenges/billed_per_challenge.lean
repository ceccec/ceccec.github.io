import Qpu.General.HexbitChallenges.ledger

namespace HexbitChallenge

/-- Each challenge is billed on its own line, so no two share one: the roadmap takes 8197 handles
    and the four with qubits of their own take one each. -/
theorem billed_per_challenge : ledger = [1, 1, 0, 1, 1, 0, 0, 0, 0, 8197, 0, 0, 0, 0] := by decide +kernel

end HexbitChallenge
