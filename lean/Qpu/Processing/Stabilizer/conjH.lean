import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.Signed

namespace Qpu.Verify.Stabilizer

/-- Conjugation by H: X↔Z, Y ↦ −Y. -/
def conjH (p : P1) : Signed := (p.x && p.z, ⟨p.z, p.x⟩)


end Qpu.Verify.Stabilizer
