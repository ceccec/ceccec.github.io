import Qpu.Processing.Verify.Uuid.decode
import Qpu.Processing.Verify.Uuid.encode

namespace Qpu.Verify.Uuid

/-- A slot round-trips: decode ∘ encode is the identity on small inputs. -/
theorem slot_round_trips : decode (encode 3 7) = (3, 7) := by decide

end Qpu.Verify.Uuid
