import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.conjCz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_x_support_rule (ct : P1 × P1) : (conjCz ct).2.1.x = ct.1.x ∧ (conjCz ct).2.2.x = ct.2.x := by
  rcases ct with ⟨⟨a, b⟩, ⟨c, d⟩⟩; cases a <;> cases b <;> cases c <;> cases d <;> decide

end Qpu.Verify.Stabilizer
