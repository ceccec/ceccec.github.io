import Qpu.Processing.Stabilizer.Signed
import Qpu.Processing.Stabilizer.applySignedS

namespace Qpu.Verify.Stabilizer

/-- Signed S† conjugation, implemented as three S conjugations. -/
def applySignedSdg (v : Signed) : Signed := applySignedS (applySignedS (applySignedS v))





end Qpu.Verify.Stabilizer
