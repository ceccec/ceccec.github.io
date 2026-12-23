import Qpu.General.Vocabulary.I
import Qpu.General.Vocabulary.P0
import Qpu.Processing.Stabilizer.P1

namespace Vocabulary

/-- 3.2.17 projective measurement: each projector applied twice is itself, the two exclude each other, and they sum to the identity. -/
theorem projectors : P0.mul P0 = P0 ∧ P1.mul P1 = P1 ∧ P0.mul P1 = ⟨0, 0, 0, 0⟩ ∧ P0.add P1 = I := by decide

end Vocabulary
