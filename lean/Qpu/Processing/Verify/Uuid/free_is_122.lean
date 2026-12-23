import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- A UUID is 128 bits: 6 are fixed by ISO/IEC 9834-8 (4 version, 2 variant), and the other 122 are its free qubits.
    The handle is the first 32 of the 128 bits, not the 122. -/
theorem free_is_122 : totalBits - fixedBits = 122 := by decide

end Qpu.Verify.Uuid
