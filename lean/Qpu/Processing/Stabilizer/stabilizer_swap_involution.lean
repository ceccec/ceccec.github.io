import Qpu.General.Octave.c
import Qpu.General.Sha3.b
import Qpu.Processing.Stabilizer.P1
import Qpu.Processing.Stabilizer.conjSwap

namespace Qpu.Verify.Stabilizer

/-- SWAP is an involution on every two-qubit Pauli pair. -/
theorem stabilizer_swap_involution (ct : P1 × P1) : conjSwap (conjSwap ct) = ct := by
  rcases ct with ⟨⟨a, b⟩, ⟨c, d⟩⟩
  cases a <;> cases b <;> cases c <;> cases d <;> decide

end Qpu.Verify.Stabilizer
