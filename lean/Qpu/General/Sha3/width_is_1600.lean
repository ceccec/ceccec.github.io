import Qpu.General.Sha3.b
import Qpu.General.Sha3.rounds
import Qpu.General.Sha3.w

namespace Sha3

/-- The width is 1600 bits and the sponge runs twenty-four rounds. -/
theorem width_is_1600 : b = 1600 ∧ rounds = 24 ∧ w = 64 := by decide

end Sha3
