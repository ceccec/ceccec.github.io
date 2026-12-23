import Qpu.General.HexbitChallenges.covers

namespace HexbitChallenge

/-- All fourteen challenges are offered, and every one of them is covered. -/
theorem all_fourteen_covered : demands.length = 14 ∧ demands.all covers = true := by decide +kernel

end HexbitChallenge
