import Qpu.Processing.Verify.Uuid.fixedBits
import Qpu.Processing.Verify.Uuid.messageBits
import Qpu.Processing.Verify.Uuid.programBits
import Qpu.Processing.Verify.Uuid.totalBits

namespace Qpu.Verify.Uuid

/-- Cardinality decomposition of the 122-qubit free register into the 16-qubit program band and the 106-qubit message
band. Proved with Mathlib's `Fintype.card_fun`, `Fintype.card_bool`, `Fintype.card_fin` and `Nat.pow_add`. -/
theorem card_free_eq_bands :
    Fintype.card (Fin (totalBits - fixedBits) → Bool) =
      Fintype.card (Fin programBits → Bool) * Fintype.card (Fin messageBits → Bool) := by
  simp only [Fintype.card_fun, Fintype.card_bool, Fintype.card_fin]
  exact (Nat.pow_add 2 programBits messageBits).symm

end Qpu.Verify.Uuid
