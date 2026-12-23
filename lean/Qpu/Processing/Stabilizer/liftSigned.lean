import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.Signed

namespace Qpu.Verify.Stabilizer

/-- Lift an unsigned-input conjugation rule to signed Paulis. -/
def liftSigned (f : P1 → Signed) (v : Signed) : Signed :=
  let result := f v.2
  (v.1 ^^ result.1, result.2)


end Qpu.Verify.Stabilizer
