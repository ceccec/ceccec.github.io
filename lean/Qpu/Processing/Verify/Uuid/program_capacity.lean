import Qpu.Processing.Verify.Uuid.programBits

namespace Qpu.Verify.Uuid

/-- Program band capacity: 16 bits address 65 536 program slots. -/
theorem program_capacity : 2 ^ programBits = 65536 := by decide

end Qpu.Verify.Uuid
