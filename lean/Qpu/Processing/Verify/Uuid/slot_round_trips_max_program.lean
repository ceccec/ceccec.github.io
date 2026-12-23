import Qpu.Processing.Verify.Uuid.decode
import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.Uuid

/-- The round trip also holds at the program band's upper edge. -/
theorem slot_round_trips_max_program : decode (encode 65535 42) = (65535, 42) := by decide

end Qpu.Verify.Uuid
