import Qpu.Processing.Stabilizer.Signed
import Qpu.Processing.Stabilizer.conjS
import Qpu.Processing.Stabilizer.liftSigned

namespace Qpu.Verify.Stabilizer

/-- Signed S conjugation. -/
def applySignedS : Signed → Signed := liftSigned conjS

end Qpu.Verify.Stabilizer
