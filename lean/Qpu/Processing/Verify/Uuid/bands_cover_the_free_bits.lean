import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.messageBits
import Qpu.Processing.Verify.Uuid.programBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- The program and message bands exactly cover the 122 free qubits of the 128-bit UUID — no overlap,
    no slack. -/
theorem bands_cover_the_free_bits : programBits + messageBits = totalBits - fixedBits := by decide

end Qpu.Verify.Uuid
