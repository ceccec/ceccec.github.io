import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.applySignedH

namespace Qpu.Verify.Stabilizer

theorem test_signed_hadamard_all_cases (sign : Bool) (p : P1) : applySignedH (sign, p) = (sign ^^ (p.x && p.z), ⟨p.z, p.x⟩) := by
  rcases p with ⟨a, b⟩; cases sign <;> cases a <;> cases b <;> decide

end Qpu.Verify.Stabilizer
