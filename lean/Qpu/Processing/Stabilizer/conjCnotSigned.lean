import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.Signed2

namespace Qpu.Verify.Stabilizer

/-- Signed CNOT conjugation (control first). -/
def conjCnotSigned (ct : P1 × P1) : Signed2 :=
  (ct.1.x && ct.2.z && (ct.2.x == ct.1.z),
   ⟨ct.1.x, ct.1.z ^^ ct.2.z⟩,
   ⟨ct.1.x ^^ ct.2.x, ct.2.z⟩)


end Qpu.Verify.Stabilizer
