import Qpu.Processing.Verify.Uuid.messageBits

namespace Qpu.Verify.Uuid

/-- The message band is 106 qubits. -/
theorem message_is_106 : messageBits = 106 := by decide

end Qpu.Verify.Uuid
