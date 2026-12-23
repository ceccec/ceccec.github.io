import Mathlib.Data.Fintype.BigOperators
import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.programBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Message band width: the free qubits the program band leaves. -/
def messageBits : Nat := totalBits - fixedBits - programBits






end Qpu.Verify.Uuid
