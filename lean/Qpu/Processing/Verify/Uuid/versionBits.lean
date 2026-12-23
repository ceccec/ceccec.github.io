import Mathlib.Data.Fintype.BigOperators
import Qpu.General.Lattice.hexbit

namespace Qpu.Verify.Uuid

/-- The version field of ISO/IEC 9834-8: one hexadecimal digit of the address, so `hexbit` qubits wide. -/
def versionBits : Nat := hexbit

end Qpu.Verify.Uuid
