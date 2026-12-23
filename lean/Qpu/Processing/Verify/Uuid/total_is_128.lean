import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- The thirty-two digits of `hexbit` qubits are the standard's 128 bits. -/
theorem total_is_128 : totalBits = 128 := by decide

end Qpu.Verify.Uuid
