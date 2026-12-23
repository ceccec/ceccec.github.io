import Mathlib.Data.Fintype.BigOperators
import Qpu.Processing.Verify.Uuid.messageBits

namespace Qpu.Verify.Uuid

/-- Splitting an encoded slot back out. -/
def decode (slot : Nat) : Nat × Nat := (slot / 2 ^ messageBits, slot % 2 ^ messageBits)













end Qpu.Verify.Uuid
