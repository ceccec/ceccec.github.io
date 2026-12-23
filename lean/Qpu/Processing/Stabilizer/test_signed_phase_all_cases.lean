import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.applySignedS

namespace Qpu.Verify.Stabilizer

theorem test_signed_phase_all_cases (sign : Bool) (p : P1) : applySignedS (sign, p) = (sign ^^ (p.x && p.z), ⟨p.x, p.x ^^ p.z⟩) := by
  rcases p with ⟨a, b⟩; cases sign <;> cases a <;> cases b <;> decide

end Qpu.Verify.Stabilizer
