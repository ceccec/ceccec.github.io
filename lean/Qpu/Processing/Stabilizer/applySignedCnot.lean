import Qpu.Processing.Stabilizer.Signed2
import Qpu.Processing.Stabilizer.conjCnotSigned

namespace Qpu.Verify.Stabilizer

/-- Signed CNOT conjugation lifted to signed inputs. -/
def applySignedCnot : Signed2 → Signed2 := fun v =>
  let result := conjCnotSigned (v.2.1, v.2.2)
  (v.1 ^^ result.1, result.2.1, result.2.2)


end Qpu.Verify.Stabilizer
