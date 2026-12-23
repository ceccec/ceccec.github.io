import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.Signed

namespace Qpu.Verify.Stabilizer

/-- Conjugation by S: X ↦ Y, Y ↦ −X, Z ↦ Z. -/
def conjS (p : P1) : Signed := (p.x && p.z, ⟨p.x, p.x ^^ p.z⟩)


end Qpu.Verify.Stabilizer
