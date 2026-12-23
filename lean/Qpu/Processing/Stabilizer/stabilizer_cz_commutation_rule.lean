import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.conjCz

namespace Qpu.Verify.Stabilizer

theorem stabilizer_cz_commutation_rule (ct : P1 × P1) : (conjCz ct = (false, ct.1, ct.2)) ↔ (ct.1.x = false ∧ ct.2.x = false) := by
  rcases ct with ⟨⟨a, b⟩, ⟨c, d⟩⟩; cases a <;> cases b <;> cases c <;> cases d <;> decide

end Qpu.Verify.Stabilizer
