import Qpu.Processing.Stabilizer.Signed
import Qpu.Processing.Stabilizer.conjH
import Qpu.Processing.Stabilizer.liftSigned

namespace Qpu.Verify.Stabilizer

/-- Signed Hadamard conjugation. -/
def applySignedH : Signed → Signed := liftSigned conjH

end Qpu.Verify.Stabilizer
