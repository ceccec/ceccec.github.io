import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.Uuid

/-- Control: distinct programs never collide at the handle layer. -/
theorem distinct_slots_distinct_handles : encode 1 0 ≠ encode 2 0 := by decide

end Qpu.Verify.Uuid
