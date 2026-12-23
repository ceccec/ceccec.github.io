import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.conjCnotSigned

namespace Qpu.Verify.Stabilizer

theorem conjCnotSigned_matches_ruleCNOT (k : Nat) (ct : P1 × P1) :
    CircuitBasedQuantumComputing.ruleCNOT ⟨k, ct.1.x, ct.1.z, ct.2.x, ct.2.z⟩ =
      ⟨(k + if (conjCnotSigned ct).1 then 2 else 0) % 4,
       (conjCnotSigned ct).2.1.x, (conjCnotSigned ct).2.1.z, (conjCnotSigned ct).2.2.x, (conjCnotSigned ct).2.2.z⟩ := by
  rcases ct with ⟨⟨a, b⟩, ⟨c, d⟩⟩; cases a <;> cases b <;> cases c <;> cases d <;> rfl

end Qpu.Verify.Stabilizer
