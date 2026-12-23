import Qpu.General.MlDsa.k
import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1

namespace Qpu.Verify.Stabilizer

theorem conjCnotSigned_agrees_with_ruleCNOT (k : Nat) (ct : P1 × P1) :
    CircuitBasedQuantumComputing.ruleCNOT ⟨k, ct.1.x, ct.1.z, ct.2.x, ct.2.z⟩ =
      ⟨(k + if (ct.1.x && ct.2.z && (ct.2.x == ct.1.z)) then 2 else 0) % 4, ct.1.x, ct.1.z ^^ ct.2.z, ct.1.x ^^ ct.2.x, ct.2.z⟩ := by
  rcases ct with ⟨⟨a, b⟩, ⟨c, d⟩⟩; cases a <;> cases b <;> cases c <;> cases d <;> rfl

end Qpu.Verify.Stabilizer
