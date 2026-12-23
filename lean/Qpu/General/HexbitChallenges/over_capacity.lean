import Qpu.General.HexbitChallenges.covers
import Qpu.General.HexbitChallenges.register
import Qpu.General.Sha3.capacity

namespace HexbitChallenge

/-- Dual: a demand past the whole register is not covered. -/
theorem over_capacity : covers (capacity * register + 1) = false := by decide +kernel

end HexbitChallenge
