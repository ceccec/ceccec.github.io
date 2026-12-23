import Qpu.Processing.Stabilizer.P1

namespace Qpu.Verify.Stabilizer

/-- Conjugation by CNOT (control first). -/
def conjCnot (ct : P1 × P1) : P1 × P1 :=
  (⟨ct.1.x, ct.1.z ^^ ct.2.z⟩, ⟨ct.1.x ^^ ct.2.x, ct.2.z⟩)


end Qpu.Verify.Stabilizer
