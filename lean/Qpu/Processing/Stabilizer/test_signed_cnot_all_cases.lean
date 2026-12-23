import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.applySignedCnot

namespace Qpu.Verify.Stabilizer

theorem test_signed_cnot_all_cases (sign : Bool) (pc pt : P1) :
    applySignedCnot (sign, pc, pt) = (sign ^^ (pc.x && pt.z && (pt.x == pc.z)), ⟨pc.x, pc.z ^^ pt.z⟩, ⟨pc.x ^^ pt.x, pt.z⟩) := by
  rcases pc with ⟨a, b⟩; rcases pt with ⟨c, d⟩; cases sign <;> cases a <;> cases b <;> cases c <;> cases d <;> decide

end Qpu.Verify.Stabilizer
