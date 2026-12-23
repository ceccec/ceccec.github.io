import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.applySignedCz

namespace Qpu.Verify.Stabilizer

theorem test_signed_cz_all_cases (sign : Bool) (pc pt : P1) :
    applySignedCz (sign, pc, pt) = (sign ^^ (pc.x && pt.x), ⟨pc.x, pc.z ^^ pt.x⟩, ⟨pt.x, pt.z ^^ pc.x⟩) := by
  rcases pc with ⟨a, b⟩; rcases pt with ⟨c, d⟩; cases sign <;> cases a <;> cases b <;> cases c <;> cases d <;> decide

end Qpu.Verify.Stabilizer
