import Mathlib.Data.Fintype.BigOperators
import Qpu.Processing.Verify.Uuid.messageBits

namespace Qpu.Verify.Uuid

/-- Slot encoding: program in the high free bits, message in the low. -/
def encode (program message : Nat) : Nat := program * 2 ^ messageBits + message


end Qpu.Verify.Uuid
